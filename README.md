# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Studio portfolio preview

Start the local site with `npm run astro -- dev --background` and run
`npm run studio` in a separate terminal. Open `http://localhost:4321/studio/`
and choose **Portfolio**. This shows the actual site at desktop, tablet, or
phone widths. Changes to the profile name, location, banner subtitle, and
profile card description appear in the preview before you save. Studio's
**Surface**, **Details**, and **Notes Library** still edit individual documents.

The ASCII portrait and background video are shared with the homepage; they are
not editable as document covers. Blog drafts stay in the separate local draft
workflow below.

## Homepage background video

The homepage uses the silent, looping kayaking footage at
`public/media/portfolio-kayak-loop.mp4`. The gradient is shown when the video is unable
to start, including when the visitor prefers reduced motion. To swap clips, update the video path in
`src/pages/index.astro` and check the crop on desktop and mobile.

The original abstract loop is still available at `public/media/portfolio-hero-loop.mp4`.
To regenerate it, use
`python scripts/render-hero-loop.py --output new-hero.mp4` with NumPy and an FFmpeg
build that includes libx264. Keep replacements short, silent, and seamless.

## Writing for the blog

```sh
npm run blog:new -- revision "My revision topic"
npm run blog:new -- ctf "Challenge name"
npm run astro -- dev --background
```

Open `/blog/` on the local address printed by Astro. The post generator puts an editable
Markdown template in `src/content/blog/_drafts/`, a gitignored folder visible only in
local development. Use a local-only dev server when reviewing private notes.

To publish a reviewed post, check the event's writeup rules (including embargoes) if
applicable, and remove any secrets or personal information. Move the Markdown file into
`src/content/blog/`, replace the summary, set `draft: false`, and commit and deploy it.
Never commit a private post or put its attachments in `public/`: files committed to a
public repository can be read even when they're hidden from the website.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
