---
title: Writing documentation
description: Add pages, progress updates, images, and diagrams using ordinary Markdown.
section: Start here
order: 2
draft: true
---

## Add a reference page

Copy `templates/reference.md` into `src/content/docs/your-topic.md`. Fill in its metadata, write the content, and remove `draft: true` when ready. No layout or navigation edits are needed.

```yaml
---
title: Camera setup
description: Camera settings and mounting notes.
section: The system
order: 50
---
```

The filename determines the URL: `camera-setup.md` becomes `/docs/camera-setup/`. Keep published filenames stable so old links continue to work. Subfolders are supported.

Pages are grouped by `section` and sorted by `order` (default 100), then title. Add a new section name to create another sidebar group.

## Add a progress update

Copy `templates/progress.md` into `src/content/progress/YYYY-MM-DD-short-title.md`. Set the date and remove `draft: true` to publish.

```yaml
---
title: First capture experiment
description: What was tested and what needs attention next.
date: 2026-11-30
---
```

Use `YYYY-MM-DD` dates. Entries appear newest first; dates display consistently regardless of the reader's time zone. The filename determines the permanent URL. A future date does not schedule publication: use `draft: true` to keep unfinished entries private to the source repository.

## Images and diagrams

Put media in `public/media/`. Reference those files using root-relative Markdown paths; the build adds the GitHub Pages repository prefix automatically.

```markdown
![Describe what the photograph shows.](/media/robot-photo.jpg)
[Download a checklist](/downloads/capture-checklist.txt)
[Read the hardware notes](/docs/hardware/)
```

Use the same method for PNG, JPEG, WebP, and SVG diagrams. Give meaningful images descriptive alt text. Store downloadable files in `public/downloads/`. Large raw datasets and videos should live outside this repository.

For text-based diagrams, use a fenced code block labeled `mermaid`:

````markdown
```mermaid
flowchart LR
  A[Capture images] --> B[Process images]
  B --> C[Reconstruct scene]
```
````

Diagrams render locally in the browser. Their source remains available, including when JavaScript is disabled or rendering fails. Use Mermaid accessibility titles and descriptions (`accTitle` and `accDescr`) for complex diagrams.

## Tables, code, and checklists

Use ordinary Markdown tables for the hardware list, fenced code blocks with a language name for highlighted code, and task-list syntax for progress:

```markdown
- [x] Completed step
- [ ] Next step
```

Example code block:

```python
from pathlib import Path

images = sorted(Path("capture").glob("*.jpg"))
print(f"Found {len(images)} images")
```

This is an authoring example, not a robot control command. Wide tables and code blocks scroll within the article.

## Update the hardware list

Edit `src/content/docs/hardware.md`. Add table rows for actual components and replace placeholders with verified model numbers, quantities, interfaces, and links. Add photographs and wiring notes below the table. There is no separate inventory database to maintain.

## Drafts and validation

Set `draft: true` in either collection to exclude an entry from the built site, navigation, and homepage. Drafts are excluded from local preview too; remove the flag while reviewing locally and restore it before committing if unfinished. Draft files remain visible to anyone with repository access.

Required metadata is validated during checks and builds. Reference pages require `title`, `description`, and `section`; progress entries require `title`, `description`, and a valid `date`.

## Preview and publish

Use Node.js 22.23.4 or newer. From the project directory:

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Before publishing:

```sh
npm run check
npm run build
npm test
npm run preview
```

Commit and push to the repository's default branch to trigger the GitHub Pages workflow. Pull requests are checked without deploying. See the repository README for the initial GitHub Pages setup and repository-subpath preview commands.
