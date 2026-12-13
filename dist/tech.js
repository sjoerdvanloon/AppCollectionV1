// tech.html?t=<slug> shows one technique; without ?t= it lists them all.
(() => {
  const { projects, techniques, techniqueSlug: slug, projectSlug } = window;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const page = document.querySelector('#tech');
  const bySlug = new Map(techniques.map(t => [slug(t.name), t]));
  const usedIn = t => projects.filter(p => p.stack.includes(t.name));
  const techLink = t => `tech.html?t=${slug(t.name)}`;
  const count = n => `${n} ${n === 1 ? 'project' : 'projects'}`;
  const points = items => `<ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;

  function detail(t) {
    const uses = usedIn(t);
    // A building block of my own also has a card on the project page.
    const own = projects.find(p => p.name === t.name);
    const alternatives = t.alternatives.map(([name, when]) => {
      const known = bySlug.get(slug(name));
      return `<li><strong>${known ? `<a href="${techLink(known)}">${esc(name)}</a>` : esc(name)}</strong> <span>${esc(when)}</span></li>`;
    }).join('');
    return `<article>
      <p class="eyebrow"><a href="tech.html">Techniques</a> / ${esc(t.group)}</p>
      <h1>${esc(t.name)}</h1>
      <p class="tech-what">${esc(t.what)}</p>
      <div class="tech-columns">
        <section class="tech-pros" aria-labelledby="pros"><h2 id="pros">Pros</h2>${points(t.pros)}</section>
        <section class="tech-cons" aria-labelledby="cons"><h2 id="cons">Cons</h2>${points(t.cons)}</section>
      </div>
      <section class="tech-alternatives" aria-labelledby="alternatives"><h2 id="alternatives">Alternatives, and when to choose them</h2><ul>${alternatives}</ul></section>
      <section aria-labelledby="used"><h2 id="used">Used in ${count(uses.length)}</h2><p class="tech-chips">${uses.map(p => `<a href="./#project-${projectSlug(p.name)}">${esc(p.name)}</a>`).join('')}</p></section>
      <p class="tech-more">${own ? `<a href="./#project-${projectSlug(own.name)}">About ${esc(t.name)}</a>` : `<a href="${esc(t.site)}" target="_blank" rel="noopener noreferrer">Official site of ${esc(t.name)} ↗</a>`}</p>
    </article>`;
  }

  function overview(unknown) {
    const groups = [...new Set(techniques.map(t => t.group))];
    return `${unknown ? `<p class="tech-unknown" role="status">There is no page for “${esc(unknown)}”. These are all the techniques.</p>` : ''}
      <h1>Techniques</h1>
      <p class="tech-what">${techniques.length} techniques behind my projects. Pick one for its pros, cons and alternatives.</p>
      ${groups.map(group => `<section class="tech-group"><h2>${esc(group)}</h2><ul>${techniques.filter(t => t.group === group).map(t => `<li><a href="${techLink(t)}"><strong>${esc(t.name)}</strong><span>${esc(t.what)}</span><small>${count(usedIn(t).length)}</small></a></li>`).join('')}</ul></section>`).join('')}`;
  }

  const wanted = new URLSearchParams(location.search).get('t');
  const technique = wanted ? bySlug.get(wanted.toLowerCase()) : null;
  page.innerHTML = technique ? detail(technique) : overview(wanted);
  if (technique) document.title = `${technique.name}: pros, cons and alternatives — Sjoerds projecten`;
  document.querySelector('#checked').textContent = window.techniquesChecked;
})();
