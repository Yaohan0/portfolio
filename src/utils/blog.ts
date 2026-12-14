import { getCollection, type CollectionEntry } from 'astro:content'

export const blogCategories = {
  revision: {
    label: 'Revision notes',
    description: 'Concepts in my own words, worked examples, and questions to test myself later.',
    empty: 'No revision notes published yet.',
    icon: 'book',
  },
  ctf: {
    label: 'CTF writeups',
    description: 'How I reasoned through a challenge, what I missed, and what I’ll try next time.',
    empty: 'No CTF writeups published yet.',
    icon: 'flag',
  },
} as const

export function isLocalDraft(entry: CollectionEntry<'blog'>) {
  return entry.id.startsWith('_drafts/') || entry.data.draft
}

export async function getBlogPosts() {
  const entries = await getCollection('blog', (entry) => import.meta.env.DEV || !isLocalDraft(entry))
  return entries.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.data.title.localeCompare(b.data.title))
}

const dateFormatter = new Intl.DateTimeFormat('en-SG', { dateStyle: 'medium', timeZone: 'UTC' })

export function formatBlogDate(date: string) {
  return dateFormatter.format(new Date(date))
}
