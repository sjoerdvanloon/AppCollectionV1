import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access, stat } from 'node:fs/promises';
import vm from 'node:vm';
import { isMergedRelease } from '../scripts/release-policy.mjs';

test('catalogue has unique projects, valid categories and HTTPS links', async () => {
  const context = { window: {} };
  vm.runInNewContext(await readFile('dist/projects.js', 'utf8'), context);
  const projects = context.window.projects;
  assert.ok(projects.length > 0);
  assert.equal(new Set(projects.map(p => p.name)).size, projects.length);
  for (const p of projects) {
    assert.ok(p.name && p.description && p.usage, p.name);
    assert.ok(['Spellen','Creatief','Muziek','AI','Tools','Experimenten','Bouwstenen'].includes(p.category), p.name);
    assert.equal(p.category === 'Bouwstenen', Boolean(p.kind), `${p.name}: Bouwstenen holds exactly the modules and services`);
    assert.ok(Array.isArray(p.stack), p.name);
    for (const url of [p.url, p.example, p.lesson, p.source, p.docs].filter(Boolean)) assert.equal(new URL(url).protocol, 'https:', p.name);
  }
});

test('building blocks and local-only tools are marked consistently', async () => {
  const context = { window: {} };
  vm.runInNewContext(await readFile('dist/projects.js', 'utf8'), context);
  const projects = context.window.projects;
  for (const p of projects) {
    assert.ok([undefined, 'library', 'service'].includes(p.kind), p.name);
    if (p.kind) assert.ok(p.source, `${p.name}: a building block links its source`);
    if (p.kind === 'library') assert.equal(p.url, null, `${p.name}: a module has no app of its own`);
    if (p.example) assert.equal(p.kind, 'library', `${p.name}: only a module links an example, an app has its url`);
    if (p.kind === 'service') assert.ok(p.url, `${p.name}: a shared service has a hosted address`);
    if (p.local) assert.ok(!p.url && !p.kind, `${p.name}: a local-only tool has no live link`);
    if (p.home) assert.ok(p.url && !p.local && !p.kind, `${p.name}: a home-network app has an address that works at home`);
  }
  assert.ok(projects.some(p => p.kind) && projects.some(p => !p.kind), 'there are apps and building blocks');
});

test('the Uitleg filter shows every project with a lesson, each with its link', async () => {
  const context = { window: {} };
  vm.runInNewContext(await readFile('dist/projects.js', 'utf8'), context);
  const projects = context.window.projects;
  const lessons = projects.filter(p => p.lesson);
  assert.deepEqual(Array.from(lessons, p => p.name).sort(), ['CapyBooty','ClusterLab','Delivery','Render Lab','Sneeuwbaard','Tegelvania','Voxel Siege']);
  const grid = { addEventListener() {} };
  const controls = { value: '', addEventListener() {} };
  new vm.Script(await readFile('dist/app.js', 'utf8')).runInNewContext({
    projects,
    location: { hash: '#uitleg' },
    window: { AppPreferences: { current: { favorites: [] } }, addEventListener() {} },
    document: { documentElement: { dataset: {} }, querySelector: selector => selector === '#grid' ? grid : controls, querySelectorAll: () => [] },
  });
  assert.equal(grid.innerHTML.split('<article').length - 1, lessons.length);
  assert.equal(grid.innerHTML.split('Zo werkt het').length - 1, lessons.length);
  for (const p of lessons) assert.ok(grid.innerHTML.includes(`href="${p.lesson}"`), p.name);
});

test('HTML references existing local assets and valid JavaScript', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  for (const [, file] of html.matchAll(/(?:src|href)="([^"#]+\.(?:js|css|svg))"/g)) await access(`dist/${file}`);
  for (const file of ['app.js','projects.js','preferences.js']) new vm.Script(await readFile(`dist/${file}`, 'utf8'));
  const css = await readFile('dist/style.css', 'utf8');
  for (const [, file] of css.matchAll(/url\('([^']+)'\)/g)) {
    if (!/^(https?:|data:)/.test(file)) await access(`dist/${file}`);
  }
});

test('each project renders a unique atlas tile or a WebP under 200 KB', async () => {
  const context = { window: {} };
  vm.runInNewContext(await readFile('dist/projects.js', 'utf8'), context);
  const projects = context.window.projects;
  const app = new vm.Script(await readFile('dist/app.js', 'utf8'));
  const images = new Set();

  for (const hash of ['', '#bouwstenen']) {
    const grid = { addEventListener() {} };
    const controls = { value: '', addEventListener() {} };
    app.runInNewContext({
      projects,
      location: { hash },
      window: { AppPreferences: { current: { favorites: [] } }, addEventListener() {} },
      document: {
        documentElement: { dataset: {} },
        querySelector: selector => selector === '#grid' ? grid : controls,
        querySelectorAll: () => [],
      },
    });
    const thumbnails = [...grid.innerHTML.matchAll(/<span class="thumbnail[^"]*" style="([^"]+)"/g)];
    const shelf = projects.filter(p => Boolean(p.kind) === Boolean(hash));
    assert.equal(thumbnails.length, shelf.length);

    for (const [index, [, style]] of thumbnails.entries()) {
      const name = shelf[index].name;
      const file = style.match(/--illustration:url\('(assets\/illustrations\/[a-z0-9-]+\.webp)'\)/)?.[1];
      if (file) {
        const image = await stat(`dist/${file}`);
        assert.ok(image.isFile() && image.size < 200_000, `${name}: ${file} must be a file under 200 KB`);
      } else {
        assert.match(style, /^--art-x:[\d.]+%;--art-y:[\d.]+%$/, name);
        assert.notEqual(style, `--art-x:${100 / 3}%;--art-y:100%`, `${name}: uses the compass fallback`);
      }
      assert.ok(!images.has(file ?? style), `${name}: duplicate illustration`);
      images.add(file ?? style);
    }
  }
});

test('preferences survive reloads and recover from invalid or unavailable storage', async () => {
  const script = await readFile('dist/preferences.js', 'utf8');
  let stored = null;
  function load(unavailable = false) {
    const context = { window:{}, document:{documentElement:{dataset:{}}}, localStorage:{getItem(){if(unavailable)throw Error('blocked');return stored;},setItem(key,value){if(unavailable)throw Error('blocked');stored=value;}} };
    vm.runInNewContext(script, context);
    return context;
  }
  let page = load();
  assert.equal(page.document.documentElement.dataset.layout, 'compact');
  page.window.AppPreferences.save({layout:'posters',showStack:false,favorites:['ArtAtlas','ArtAtlas']});
  page = load();
  assert.equal(page.document.documentElement.dataset.layout, 'posters');
  assert.equal(page.document.documentElement.dataset.stack, 'false');
  assert.equal(page.window.AppPreferences.current.favorites.length, 1);
  stored = '{bad json';
  assert.equal(load().window.AppPreferences.current.layout, 'compact');
  stored = JSON.stringify({layout:'invalid',favorites:[null,4,'MiniPaint']});
  page = load();
  assert.equal(page.window.AppPreferences.current.layout, 'compact');
  assert.equal(page.window.AppPreferences.current.favorites.length, 1);
  page = load(true);
  assert.equal(page.window.AppPreferences.current.layout, 'compact');
  assert.doesNotThrow(() => page.window.AppPreferences.save({layout:'posters'}));
});

test('release policy accepts only the merged commit of a PR into this repository main', () => {
  const sha = 'a'.repeat(40);
  const pr = { state:'closed', merged_at:'2026-10-25T00:00:00Z', merge_commit_sha:sha, base:{ref:'main',repo:{full_name:'sjoerdvanloon/AppCollectionV1'}} };
  assert.equal(isMergedRelease([pr],sha),true);
  assert.equal(isMergedRelease([],sha),false);
  assert.equal(isMergedRelease([{...pr,merged_at:null}],sha),false);
  assert.equal(isMergedRelease([{...pr,state:'open'}],sha),false);
  assert.equal(isMergedRelease([{...pr,merge_commit_sha:'b'.repeat(40)}],sha),false);
  assert.equal(isMergedRelease([{...pr,base:{...pr.base,ref:'staging'}}],sha),false);
  assert.equal(isMergedRelease([{...pr,base:{ref:'main',repo:{full_name:'other/repository'}}}],sha),false);
});
