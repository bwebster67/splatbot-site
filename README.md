# SplatBot website

A static Astro website for the SplatBot capstone project. Reference documentation and dated field notes are written in Markdown. Styling follows Ben Webster's personal portfolio; the original portfolio is not modified.

## Local development

Use Node.js **22.23.4 or newer** and npm. Dependencies are pinned by `package-lock.json`.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Astro. `npm run check` validates Astro/TypeScript, `npm run build` generates `dist/`, `npm test` checks the built site, and `npm run preview` serves that production output.

If startup reports **Cannot find native binding**, run `npm install --include=optional` and retry `npm run dev`. Astro's compiler and Rolldown need platform-specific optional packages; npm can omit them during installation. Keep the lockfile rather than deleting it as a first troubleshooting step.

## Writing

- Copy `templates/reference.md` to `src/content/docs/<topic>.md`.
- Copy `templates/progress.md` to `src/content/progress/YYYY-MM-DD-<topic>.md` and update its date.
- Fill in metadata and remove `draft: true` when ready. New files appear automatically in the sidebar or progress index.
- Edit `src/content/docs/hardware.md` for the complete hardware inventory.
- Put images and SVGs in `public/media/`, attachments in `public/downloads/`.
- Use root-relative Markdown links such as `![Robot](/media/robot.jpg)` or `[Hardware](/docs/hardware/)`. The build prefixes these with the repository path. Avoid raw HTML links with root-relative URLs, since those bypass the Markdown link transform.
- Use fenced `mermaid` blocks for diagrams. Mermaid is bundled locally and imported only on pages with diagrams. Source remains readable without JavaScript.

See [Writing documentation](src/content/docs/authoring.md) in the repository for examples and details. This maintainer guide stays marked `draft: true` so it is excluded from public routes and navigation. Keep other website-maintenance instructions in repository documentation or mark them as drafts too. Draft entries are excluded even in development, but their source remains accessible in the repository. Dates do not schedule publication. Renaming a published Markdown file changes its URL.

## GitHub Pages setup

This folder initially had no Git repository or remote. Create or connect a GitHub repository, commit these files (including the lockfile), and push to its default branch. Do not commit `node_modules/` or `dist/`.

In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**. The included workflow checks all pushes and pull requests, and deploys successful default-branch builds. Enable Actions if your repository requires it.

At build time `GITHUB_REPOSITORY` determines the hostname and repository subpath automatically. For example, `bwebster67/splatbot-site` deploys to `https://bwebster67.github.io/splatbot-site/`; a repository named `bwebster67.github.io` uses `/`. The actual repository name may differ.

To simulate a project deployment in PowerShell:

```powershell
$env:GITHUB_REPOSITORY = 'bwebster67/splatbot-site'
npm run build
npm test
npm run preview
# Visit the printed URL with /splatbot-site/ appended if needed.
Remove-Item Env:GITHUB_REPOSITORY
```

Optional build-time overrides: `SITE_URL` (origin, such as `https://example.com`) and `SITE_BASE` (path, such as `/` or `/splatbot-site/`). For a custom domain set these in the workflow and configure that domain in GitHub Pages. Root-relative CSS font references are rewritten by Vite for the configured base.

## Extending the landing page

The homepage composes a project brief, reusable `Section` components, and an automatically populated `ProgressList`. Add photographs, demos, architecture, and results as future sections without changing existing documentation routes. Initial subsystem pages intentionally contain prompts rather than unverified specifications or claims.

## Verification

`npm test` inspects generated pages, Markdown links and media, route discovery, draft exclusion, and required-metadata failures. It creates temporary content fixtures and removes them in a `finally` block. Run it after building; it uses the same deployment environment as the build. Browser QA should cover desktop and mobile navigation, focus visibility, diagrams, article overflow, and direct nested URLs.
