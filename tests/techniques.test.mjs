import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import vm from 'node:vm';

async function load() {
  const context = { window: {} };
  for (const file of ['projects.js', 'techniques.js']) vm.runInNewContext(await readFile(`dist/${file}`, 'utf8'), context);
  return context.window;
}

// Runs tech.js against a minimal document and returns what it draws.
async function page(search) {
  const window = await load();
  const nodes = { '#tech': {}, '#checked': {} };
  const document = { title: '', querySelector: selector => nodes[selector] };
  vm.runInNewContext(await readFile('dist/tech.js', 'utf8'), { window, document, location: { search }, URLSearchParams });
  return { html: nodes['#tech'].innerHTML, title: document.title };
}

test('every technique on a card has a page, and every page is used', async () => {
  const { projects, techniques } = await load();
  const used = new Set(projects.flatMap(p => p.stack)), described = new Set(techniques.map(t => t.name));
  assert.deepEqual([...used].filter(name => !described.has(name)), [], 'add these to dist/techniques.js');
  assert.deepEqual([...described].filter(name => !used.has(name)), [], 'no project uses these');
});

test('each technique is complete and has its own address', async () => {
  const { techniques, techniqueSlug } = await load();
  const slugs = techniques.map(t => techniqueSlug(t.name));
  assert.equal(new Set(slugs).size, slugs.length);
  for (const [i, t] of techniques.entries()) {
    assert.match(slugs[i], /^[a-z0-9-]+$/, t.name);
    assert.ok(t.group && t.what, t.name);
    assert.ok(t.pros.length >= 2 && t.cons.length >= 2 && t.alternatives.length >= 2, t.name);
    assert.equal(new URL(t.site).protocol, 'https:', t.name);
    for (const [name, when] of t.alternatives) {
      assert.ok(name && when, t.name);
      assert.notEqual(name, t.name, `${t.name} is not its own alternative`);
    }
  }
});

test('a technique page shows pros, cons, alternatives and links to the projects that use it', async () => {
  const { projects, techniques, techniqueSlug, projectSlug } = await load();
  const projectSlugs = new Set(projects.map(p => projectSlug(p.name))), slugs = new Set(techniques.map(t => techniqueSlug(t.name)));
  assert.equal(projectSlugs.size, projects.length);
  for (const t of techniques) {
    const { html, title } = await page(`?t=${techniqueSlug(t.name)}`);
    for (const heading of ['Pros', 'Cons', 'Alternatives', 'Used in']) assert.ok(html.includes(heading), `${t.name}: ${heading}`);
    assert.ok(title.startsWith(t.name), t.name);
    const used = [...html.matchAll(/#project-([^"]+)"/g)].map(m => m[1]);
    assert.ok(used.length > 0 && used.every(s => projectSlugs.has(s)), t.name);
    for (const [, s] of html.matchAll(/tech\.html\?t=([^"]+)"/g)) assert.ok(slugs.has(s), `${t.name}: ${s}`);
  }
});

test('without a technique, or with an unknown one, the page lists them all and escapes the address', async () => {
  const { techniques } = await load();
  const list = await page('');
  assert.equal([...list.html.matchAll(/tech\.html\?t=/g)].length, techniques.length);
  const unknown = await page('?t=%3Cimg%20src=x%3E');
  assert.ok(unknown.html.includes('There is no page for “&lt;img src=x&gt;”'));
});

test('cards link their tags to existing technique pages', async () => {
  const { projects, techniques, techniqueSlug } = await load();
  const slugs = new Set(techniques.map(t => techniqueSlug(t.name)));
  const grid = { addEventListener() {} }, controls = { value: '', addEventListener() {} };
  vm.runInNewContext(await readFile('dist/app.js', 'utf8'), {
    projects, location: { hash: '' },
    window: { AppPreferences: { current: { favorites: [] } }, addEventListener() {} },
    document: { documentElement: { dataset: {} }, querySelector: s => s === '#grid' ? grid : controls, querySelectorAll: () => [] }
  });
  const links = [...grid.innerHTML.matchAll(/href="tech\.html\?t=([^"]+)"/g)].map(m => m[1]);
  assert.ok(links.length > 50);
  for (const link of links) assert.ok(slugs.has(link), link);
});

test('tech.html references existing assets', async () => {
  const html = await readFile('dist/tech.html', 'utf8');
  for (const [, file] of html.matchAll(/(?:src|href)="([^"#?]+\.(?:js|css|svg|html))"/g)) await access(`dist/${file}`);
});
