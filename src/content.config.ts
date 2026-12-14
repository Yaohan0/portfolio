import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'
import { homepageProfileDefaults } from './utils/homepage-profile.mjs'

const fileSchema = z.object({
  name: z.string(),
  type: z.string(),
  url: z.string(),
  folder: z.string().default('Notes'),
})

const linkSchema = z.object({
  name: z.string(),
  url: z.string(),
})

const blog = defineCollection({
  loader: glob({
    pattern: import.meta.env.DEV ? ['*.md', '_drafts/*.md'] : '*.md',
    base: './src/content/blog',
  }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().default(''),
    category: z.enum(['revision', 'ctf']),
    date: z.iso.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
  }),
})

const labs = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/labs',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    status: z.string(),
    type: z.string(),
    description: z.string(),
    tools: z.array(z.string()).default([]),
    topics: z.array(z.string()).default([]),
    files: z.array(fileSchema).default([]),
    cover: z.string().optional(),
  }),
})

const writeups = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/writeups',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),

    // New organization fields
    track: z.string().default('Writeups'),
    platform: z.string().default('General'),
    series: z.string().default('General'),
    level: z.number().optional(),
    tags: z.array(z.string()).default([]),
    pinned: z.boolean().default(false),
    featured: z.boolean().default(false),

    // Existing fields
    category: z.string(),
    difficulty: z.string(),
    status: z.string(),
    date: z.string(),
    summary: z.string(),
    tools: z.array(z.string()).default([]),
    concepts: z.array(z.string()).default([]),
    lesson: z.string(),
    files: z.array(fileSchema).default([]),
    externalLink: z.string().default(''),
    cover: z.string().optional(),
  }),
})

const journal = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/journal',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    date: z.string(),
    mood: z.string(),
    category: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    lesson: z.string(),
    linkedinUrl: z.string().default(''),
    cover: z.string().optional(),

    // New fields
    pinned: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
})

const archive = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/archive',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    type: z.string(),
    status: z.string(),
    date: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    files: z.array(fileSchema).default([]),
    links: z.array(linkSchema).default([]),
    cover: z.string().optional(),
  }),
})

const achievements = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/achievements',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    type: z.string(),
    status: z.string(),
    date: z.string(),
    description: z.string(),
    evidence: z.array(z.string()).default([]),
    link: z.string().default(''),
    cover: z.string().optional(),
  }),
})

const skills = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/skills',
  }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    order: z.number(),
    category: z.string(),
    level: z.string(),
    status: z.string(),
    description: z.string(),
    evidence: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    notes: z.string(),
    cover: z.string().optional(),
  }),
})

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/projects',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    status: z.string(),
    date: z.string(),
    summary: z.string(),
    category: z.string().default('Project'),
    stack: z.array(z.string()).default([]),
    highlights: z.array(z.string()).default([]),
    links: z.array(linkSchema).default([]),
    files: z.array(fileSchema).default([]),
    cover: z.string().optional(),
    featured: z.boolean().default(false),
  }),
})

const notes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/notes',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    subject: z.enum(['ECOMM', 'ENNK', 'EHIP', 'FDS', 'SADS']),
    date: z.string(),
    summary: z.string(),
    status: z.string().default('Active'),
    folder: z.string().default('Notes'),
    tags: z.array(z.string()).default([]),
    files: z.array(fileSchema).default([]),
    cover: z.string().optional(),
  }),
})

const hobbies = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/hobbies',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    category: z.string(),
    status: z.string(),
    summary: z.string(),
    context: z.string(),
    highlights: z.array(z.string()).default([]),
    accent: z.string().default('#ed4b91'),
    cover: z.string().optional(),
  }),
})

const profile = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/profile',
  }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    order: z.number(),
    role: z.string(),
    cardRole: z.string().default(homepageProfileDefaults.cardRole),
    location: z.string(),
    timezone: z.string(),
    latitude: z.number(),
    longitude: z.number(),
    temperatureUnit: z.enum(['celsius', 'fahrenheit']).default('celsius'),
    status: z.enum(['Online', 'Offline', 'DND']).default('Online'),
    statusMessage: z.string().default(''),
    cover: z.string().optional(),
  }),
})

export const collections = {
  blog,
  labs,
  projects,
  writeups,
  journal,
  archive,
  achievements,
  skills,
  notes,
  hobbies,
  profile,
}
