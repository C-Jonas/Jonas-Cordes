import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each project is one folder in src/content/projects/ with an index.md file
// and its pictures next to it. The fields below are what index.md can contain.
const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Where the project appears on the home page.
      category: z.enum(['current', 'personal', 'university']),
      // Lower numbers are shown first within a section.
      order: z.number().default(10),
      year: z.string().optional(),
      // Optional facts shown under the title on the project page.
      client: z.string().optional(),
      team: z.string().optional(),
      status: z.string().optional(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      // 'contain' shows the whole picture (good for renders on white); 'cover' fills the frame.
      coverFit: z.enum(['cover', 'contain']).default('cover'),
      brief: z.string(),
      tasks: z.string(),
      result: z.string(),
      gallery: z
        .array(z.object({ image: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      // Videos shown in a player below the slideshow. 'file' and 'poster' are
      // names of files in public/media/<project folder name>/.
      videos: z
        .array(z.object({ file: z.string(), title: z.string(), poster: z.string().optional() }))
        .default([]),
      // Files visitors can download (PDF, PowerPoint...), also in public/media/<project folder name>/.
      downloads: z.array(z.object({ file: z.string(), label: z.string() })).default([]),
      // true = show this project's cover in the photo collage at the top of the home page.
      featured: z.boolean().default(false),
      // true = show a small "draft text" note on the page until the real text is in.
      placeholder: z.boolean().default(false),
      // true = hide the project from the site entirely.
      hidden: z.boolean().default(false),
    }),
});

// German text for a project: src/content/projects/<folder>/de.md, next to index.md.
// Any field left out falls back to the English one. The text below the --- is the German page text.
// captions, videoTitles and downloadLabels are lists in the same order as gallery, videos and downloads in index.md.
const projectsDe = defineCollection({
  loader: glob({
    pattern: '*/de.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    title: z.string().optional(),
    client: z.string().optional(),
    team: z.string().optional(),
    status: z.string().optional(),
    summary: z.string().optional(),
    coverAlt: z.string().optional(),
    brief: z.string().optional(),
    tasks: z.string().optional(),
    result: z.string().optional(),
    captions: z.array(z.string()).default([]),
    videoTitles: z.array(z.string()).default([]),
    downloadLabels: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, projectsDe };
