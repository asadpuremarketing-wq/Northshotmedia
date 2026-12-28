import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { cities } from './data/cities';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        category: z.string(),
        type: z.enum(['video', 'photo', 'testimonial']),
        order: z.number().default(100),
        /** File name in public/media without the extension, as produced by `npm run media`. */
        video: z.string().optional(),
        /** The photo itself, or the still frame for a video. */
        image: image().optional(),
        /** Describes the picture for people who can't see it. */
        alt: z.string().optional(),
        /** City page to show it on, e.g. "st-catharines". Only for work filmed there. */
        city: z.enum(cities.map((c) => c.slug) as [string, ...string[]]).optional(),
        /** YYYY-MM-DD. With a description, makes the video eligible for Google video results. */
        published: z.iso.date().optional(),
        description: z.string().optional(),
        /** Length of the video. */
        seconds: z.number().optional(),
      })
      .refine((p) => !p.image || p.alt, 'Add "alt" text describing the image')
      .refine((p) => p.type === 'photo' || !p.video === !p.image, 'A video needs both "video" and "image"'),
});

export const collections = { projects };
