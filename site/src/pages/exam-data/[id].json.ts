// One past problem as JSON for the mock exam: the statement (without hints or
// editorial), samples, subtasks and where its tests are.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { url } from '../../lib/url.ts';

export async function getStaticPaths() {
  return (await getCollection('problems'))
    .filter((p) => p.data.kind === 'past')
    .map((p) => ({ params: { id: p.id }, props: { p } }));
}

export const GET: APIRoute = ({ props }) => {
  const { p } = props as { p: CollectionEntry<'problems'> };
  const d = p.data;
  const body = {
    id: p.id,
    title: d.title,
    level: d.level,
    timeLimit: d.timeLimit,
    html: p.rendered?.html ?? '',
    samples: d.samples.map((s) => ({ input: s.input, output: s.output })),
    subtasks: d.subtasks,
    starter: d.starter,
    testsUrl: url(`tests/${p.id}.json`),
  };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
