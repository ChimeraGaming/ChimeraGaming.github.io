(() => {
  const el = id => document.getElementById(id);
  if (el('language-stats')) window.chimeraGithubData = fetch('/assets/data/github.json')
    .then(r => r.json()).catch(() => ({}));
  const side = el('context'), host = side.parentElement;
  const mobile = matchMedia('(max-width: 59.984375em)');
  const target = el('mobile-featured') || el('mobile-context');
  function position() {
    if (!target) return;
    if (!mobile.matches) {host.append(side); target.replaceChildren(); return;}
    if (!side.children.length) return;
    if (el('category') || el('mobile-featured')) target.append(side);
    else {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Page navigation';
      details.append(summary, side);
      target.replaceChildren(details);
    }
  }
  position();
  mobile.addEventListener('change',position);
  document.querySelectorAll('.shots img').forEach(img=>{
    const hide = () => img.parentElement.hidden = true;
    img.addEventListener('error',hide);
    if(img.complete && !img.naturalWidth) hide();
  });
  const list = el('project-list');
  if (!list) return;
  const rows = [...list.children];
  function filter() {
    const terms = el('query').value.toLowerCase().trim().split(/\s+/);
    const category = el('category')?.value, order = el('sort')?.value;
    let n = 0;
    rows.sort((a,b) => {
      const x = a.dataset, y = b.dataset;
      return (order === 'updated' ? y.updated.localeCompare(x.updated) :
        order === 'name' ? 0 : Number(y.stars)-Number(x.stars)) || x.name.localeCompare(y.name);
    });
    for (const row of rows) {
      const text = (row.textContent+' '+row.dataset.key).toLowerCase();
      row.hidden = (category && row.dataset.category !== category) || !terms.every(t=>text.includes(t));
      if (!row.hidden) n++;
      list.append(row);
    }
    el('result').textContent = n ? n + (n===1 ? ' project' : ' projects') : 'No matching projects.';
  }
  for (const id of ['query','category','sort']) el(id)?.addEventListener('input',filter);
  filter();
})();
