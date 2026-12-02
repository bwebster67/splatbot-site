import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdtemp, rm, readdir, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, relative, isAbsolute } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
const [owner, repo] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const rawBase = process.env.SITE_BASE ?? (repo && repo !== `${owner}.github.io` ? `/${repo}/` : '/');
const base = `/${rawBase.split('/').filter(Boolean).join('/')}${rawBase.split('/').filter(Boolean).length ? '/' : ''}`;
const read = (path) => readFile(resolve('dist', path), 'utf8');

test('every built HTML link and asset resolves beneath the configured base', async () => {
  async function* files(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) yield* files(path);
      else if (entry.name.endsWith('.html')) yield path;
    }
  }
  for await (const file of files(resolve('dist'))) {
    const html = await readFile(file, 'utf8');
    assert.ok(!html.includes('docs/authoring/'), `${file}: Internal authoring link must not be published`);
    assert.ok(!html.includes('Writing documentation'), `${file}: Internal authoring page must not appear in navigation`);
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (!url.startsWith('/') || url.startsWith('//')) continue;
      assert.ok(url.startsWith(base), `${file}: URL outside deployment base: ${url}`);
      const pathname = decodeURIComponent(url.split(/[?#]/)[0].slice(base.length));
      const target = resolve('dist', pathname);
      const info = await stat(target).catch(() => null);
      assert.ok(info, `${file}: Missing target ${url}`);
      if (info.isDirectory()) await stat(join(target, 'index.html'));
    }
  }
  const styles = (await readdir('dist/_astro')).filter(name => name.endsWith('.css'));
  const css = (await Promise.all(styles.map(name => read(`_astro/${name}`)))).join('\n');
  assert.ok(css.includes(`${base}fonts/DepartureMono-Regular.otf`), 'Font path respects the project base');
});

test('built site contains working documentation and base-prefixed media', async () => {
  const home = await read('index.html');
  assert.ok(home.includes(`${base}docs/`));
  assert.ok(home.includes('A new perspective.'));
  assert.ok((await read('docs/overview/index.html')).includes(`${base}media/pipeline.svg`));
  assert.ok((await read('docs/data-capture/index.html')).includes(`${base}downloads/capture-checklist.txt`));
  assert.ok((await read('docs/hardware/index.html')).includes('Raspberry Pi 5'));
  await assert.rejects(read('docs/authoring/index.html'), { code: 'ENOENT' });
  assert.ok((await read('docs/reconstruction/index.html')).includes('data-mermaid'));
  const proposal = await read('progress/2026-09-21-initial-project-proposal/index.html');
  assert.ok(proposal.includes('Historical proposal'));
  assert.ok(proposal.includes(`${base}downloads/2026-09-21-initial-project-proposal.pdf`));
  assert.ok((await read('404.html')).includes('File not found.'));
  // No accidental /docs or /media links without the repository prefix.
  if (base !== '/') {
    assert.ok(!home.includes('href="/docs/'));
    assert.ok(!(await read('docs/overview/index.html')).includes('src="/media/'));
  }
});

test('new Markdown is discovered; drafts are excluded; missing metadata fails clearly', { timeout: 180000 }, async () => {
  const key = `verification-${process.pid}-${Date.now()}`;
  const topic = resolve(`src/content/docs/${key}.md`);
  const update = resolve(`src/content/progress/${key}.md`);
  const draft = resolve(`src/content/docs/${key}-draft.md`);
  const output = await mkdtemp(join(tmpdir(), 'splatbot-build-'));
  const build = () => run(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', output], { maxBuffer: 4 * 1024 * 1024, env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' } });
  try {
    await writeFile(topic, '---\ntitle: Verification topic\ndescription: Auto discovery example\nsection: Verification\n---\n\n## Example heading\n\nContent.\n');
    await writeFile(update, '---\ntitle: Verification progress\ndescription: Auto discovery example\ndate: 2026-11-30\n---\n\nProgress.\n\n- [x] Completed step\n');
    await writeFile(draft, '---\ntitle: SECRET DRAFT FIXTURE\ndescription: Must be excluded\nsection: Verification\ndraft: true\n---\n\nHidden.\n');
    await build();
    const index = await readFile(join(output, 'docs/index.html'), 'utf8');
    assert.ok(index.includes(`docs/${key}/`));
    assert.ok(!index.includes('SECRET DRAFT FIXTURE'));
    assert.ok((await readFile(join(output, 'progress/index.html'), 'utf8')).includes(`progress/${key}/`));
    assert.ok((await readFile(join(output, `progress/${key}/index.html`), 'utf8')).includes('type="checkbox"'));
    assert.ok((await readFile(join(output, `docs/${key}/index.html`), 'utf8')).includes('Example heading'));
    await assert.rejects(readFile(join(output, `docs/${key}-draft/index.html`)), { code: 'ENOENT' });
    await writeFile(topic, '---\ntitle: Missing description\nsection: Verification\n---\nInvalid.\n');
    await assert.rejects(build(), error => /description/.test(`${error.stdout}\n${error.stderr}`));
  } finally {
    await Promise.all([topic, update, draft].map(path => rm(path, { force: true })));
    const outputRelative = relative(resolve(tmpdir()), resolve(output));
    assert.ok(outputRelative && !outputRelative.startsWith('..') && !isAbsolute(outputRelative), 'Temporary build directory must remain under the temp root');
    await rm(output, { recursive: true, force: true });
  }
});
