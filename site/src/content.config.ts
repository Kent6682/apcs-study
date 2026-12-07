import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const level = z.enum(['A', 'B', 'C', 'D']);

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    level,
    order: z.number(),
    summary: z.string(),
    minutes: z.number(),
    /** Problem id of the graded exercise that closes the lesson. */
    exercise: z.string().optional(),
  }),
});

const problems = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/problems' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['past', 'exercise']),
    level,
    topics: z.array(z.string()),
    /** Past problems only: exam month (YYYY-MM), position in the paper, and where the original can be read. */
    exam: z.string().optional(),
    slot: z.number().optional(),
    zerojudge: z.string().optional(),
    /** AA 競程 problem id, for problems that are not on ZeroJudge. */
    aacpoj: z.string().optional(),
    timeLimit: z.number().default(1),
    subtasks: z.array(z.object({ points: z.number(), desc: z.string() })),
    samples: z.array(z.object({ input: z.string(), output: z.string(), note: z.string().optional() })),
    hints: z.array(z.string()).default([]),
    lessons: z.array(z.string()).default([]),
    starter: z.string().optional(),
  }),
});

const editorials = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/editorials' }),
  schema: z.object({}),
});

export const collections = { lessons, problems, editorials };
