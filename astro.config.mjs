import { defineConfig } from 'astro/config';
import { visit } from 'unist-util-visit';
import { unified } from '@astrojs/markdown-remark';

// Resolve root-relative links written in Markdown against the Pages project path.
function markdownBaseLinks({ base }) {
  return (tree) => visit(tree, (node) => {
    if (['link', 'image', 'definition'].includes(node.type) && node.url?.startsWith('/') && !node.url.startsWith('//')) {
      node.url = `${base}${node.url.slice(1)}`;
    }
  });
}

// Keep Mermaid source out of the syntax highlighter; render only when needed.
function mermaidBlocks() {
  return (tree) => visit(tree, 'code', (node) => {
    if (node.lang === 'mermaid') {
      const source = node.value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
      node.type = 'html';
      node.value = `<pre data-mermaid><code class="language-mermaid">${source}</code></pre>`;
    }
  });
}

const repository = process.env.GITHUB_REPOSITORY;
const [owner, repo] = repository?.split('/') ?? [];
const inferredBase = repo && repo !== `${owner}.github.io` ? `/${repo}/` : '/';
const base = `/${(process.env.SITE_BASE ?? inferredBase).split('/').filter(Boolean).join('/')}${(process.env.SITE_BASE ?? inferredBase).split('/').filter(Boolean).length ? '/' : ''}`;

export default defineConfig({
  site: process.env.SITE_URL ?? (owner ? `https://${owner}.github.io` : 'https://bwebster67.github.io'),
  base,
  trailingSlash: 'always',
  output: 'static',
  markdown: {
    processor: unified({ remarkPlugins: [[markdownBaseLinks, { base }], mermaidBlocks] }),
    shikiConfig: { theme: 'github-dark' },
  },
});
