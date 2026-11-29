// Builds public/tests/<id>.json for every problem in judge-data/.
//
// There is no local compiler, so the reference solution is run on the same
// online services the site uses. Each sample in the problem's front matter is
// checked first: if the reference solution disagrees with a published sample,
// the script stops.
//
//   node scripts/gen-tests.mjs            all problems
//   node scripts/gen-tests.mjs 2025-06-3  only the named ones

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import matter from 'gray-matter';
import { runCpp, BackendError } from '../src/lib/runner/index.ts';
import { sameOutput, normalizeOutput } from '../src/lib/judge.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'judge-data');
const outDir = path.join(root, 'public', 'tests');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Compiler Explorer cuts output off at about 32 KB. A test whose answer is
// longer than this cannot be judged, so it is rejected here.
const MAX_OUTPUT = 32500;

async function run(req) {
  for (let attempt = 1; ; attempt++) {
    try {
      await sleep(300);
      return await runCpp(req);
    } catch (e) {
      if (!(e instanceof BackendError) || attempt >= 4) throw e;
      console.log(`    service error (${e.message}), retrying…`);
      await sleep(3000 * attempt);
    }
  }
}

async function build(id) {
  const dir = path.join(dataDir, id);
  const code = await fs.readFile(path.join(dir, 'solution.cpp'), 'utf8');
  const spec = (await import(pathToFileURL(path.join(dir, 'gen.mjs')).href)).default;
  const genCode = spec.genFile ? await fs.readFile(path.join(dir, spec.genFile), 'utf8') : undefined;
  const md = matter(await fs.readFile(path.join(root, 'src', 'content', 'problems', `${id}.md`), 'utf8'));
  const timeLimit = md.data.timeLimit ?? 1;

  if (md.data.subtasks.length !== spec.subtasks.length) {
    throw new Error(`${id}: front matter has ${md.data.subtasks.length} subtasks, gen.mjs has ${spec.subtasks.length}`);
  }
  spec.subtasks.forEach((s, i) => {
    if (s.points !== md.data.subtasks[i].points) throw new Error(`${id}: subtask ${i + 1} points differ`);
  });

  for (const [i, sample] of (md.data.samples ?? []).entries()) {
    const r = await run({ code, stdin: sample.input, timeLimit });
    if (r.verdict !== 'OK' || !sameOutput(r.stdout, sample.output)) {
      throw new Error(
        `${id}: sample ${i + 1} mismatch (${r.verdict})\n  expected: ${JSON.stringify(sample.output)}\n  got:      ${JSON.stringify(r.stdout)}\n${r.compileOutput}`,
      );
    }
  }
  console.log(`  samples ok (${(md.data.samples ?? []).length})`);

  const subtasks = [];
  for (const [si, sub] of spec.subtasks.entries()) {
    const tests = [];
    for (const [ti, t] of sub.tests.entries()) {
      const gen = t.params ? { code: genCode, params: t.params } : undefined;
      if (t.params && !genCode) throw new Error(`${id}: test uses params but there is no genFile`);
      const r = await run({ code, stdin: t.input, gen, timeLimit, digest: t.digest === true });
      if (r.verdict !== 'OK') {
        throw new Error(`${id}: reference solution got ${r.verdict} on subtask ${si + 1} test ${ti + 1}\n${r.compileOutput}\n${r.stderr}`);
      }
      if (r.truncated || r.stdout.length > MAX_OUTPUT) {
        throw new Error(`${id}: the answer to subtask ${si + 1} test ${ti + 1} is too long (${r.stdout.length} characters) and was cut off; make the test smaller`);
      }
      const output = normalizeOutput(r.stdout) + '\n';
      const stored = t.params ? { params: t.params, label: t.label } : { input: t.input };
      if (t.digest) stored.digest = true;
      tests.push({ ...stored, output });
      console.log(`  subtask ${si + 1} test ${ti + 1}: ${JSON.stringify(output.trim()).slice(0, 60)} [${r.backend}]`);
    }
    subtasks.push({ points: sub.points, tests });
  }

  await fs.mkdir(outDir, { recursive: true });
  const file = path.join(outDir, `${id}.json`);
  await fs.writeFile(file, JSON.stringify({ genCode, subtasks }));
  const kb = ((await fs.stat(file)).size / 1024).toFixed(1);
  console.log(`  wrote public/tests/${id}.json (${kb} KB)`);
}

const wanted = process.argv.slice(2);
const all = (await fs.readdir(dataDir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);
const ids = wanted.length > 0 ? wanted : all;
let failed = 0;
for (const id of ids) {
  console.log(id);
  try {
    await build(id);
  } catch (e) {
    failed++;
    console.error(`  FAILED: ${e.message}`);
  }
}
process.exit(failed > 0 ? 1 : 0);
