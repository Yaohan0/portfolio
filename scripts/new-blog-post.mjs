import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const templates = {
  revision: [
    ['Explain it in my own words', 'What is it, and why does it matter?'],
    ['Worked example', 'Use a small example that I can reason through without my notes.'],
    ['Common mistake', 'What did I mix up, and how can I spot that mistake again?'],
    ['Recall questions', '- What should I be able to explain next time without looking?'],
    ['References', 'Add links to the material I used.'],
  ],
  ctf: [
    ['Challenge context', 'Record the event, challenge name, category, and goal.'],
    ['First observations', 'What was given? Which clues mattered?'],
    ['My reasoning', 'What did I try, what didn’t work, and what insight changed my approach?'],
    ['What I learned', 'Which concept solved the puzzle, and how did I check that my answer made sense?'],
    ['Next time', 'What would I do differently on a similar challenge?'],
  ],
}

const [category, ...words] = process.argv.slice(2)
const title = words.join(' ').replace(/\s+/g, ' ').trim()

async function main() {
  if (!Object.hasOwn(templates, category) || !title) {
    console.error('Usage: npm run blog:new -- <revision|ctf> "Post title"')
    process.exitCode = 1
    return
  }

  const dateParts = Object.fromEntries(new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Singapore', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts().map(({ type, value }) => [type, value]))
  const date = `${dateParts.year}-${dateParts.month}-${dateParts.day}`
  const slug = title.normalize('NFKD').toLowerCase().replace(/\p{Mark}/gu, '')
    .replace(/[^a-z0-9]+/g, '-').slice(0, 80).replace(/^-+|-+$/g, '') || 'post'
  const folder = new URL('../src/content/blog/_drafts/', import.meta.url)
  const file = new URL(`${date}-${category}-${slug}.md`, folder)
  const body = templates[category].map(([heading, prompt]) => `## ${heading}\n\n${prompt}`).join('\n\n')
  const content = [
    '---', `title: ${JSON.stringify(title)}`, 'summary: ""', `category: ${category}`,
    `date: "${date}"`, 'tags: []', 'draft: true', '---', '', body, '',
  ].join('\n')

  await mkdir(folder, { recursive: true })
  try {
    await writeFile(file, content, { flag: 'wx' })
    console.log(`Private draft created: ${fileURLToPath(file)}`)
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
    console.error(`A draft with that name already exists: ${fileURLToPath(file)}`)
    process.exitCode = 1
  }
}

await main()
