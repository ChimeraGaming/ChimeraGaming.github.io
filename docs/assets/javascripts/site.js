(() => {
  const list = document.querySelector('#project-list');
  const query = document.querySelector('#query');
  const rows = list ? [...list.querySelectorAll('.project[data-name]')] : [];
  const root = new URL('/', location.href);
  let ranked = false;

  function filter() {
    const term = (query?.value || '').trim().toLowerCase();
    let visible = 0;
    for (const row of rows) {
      const match = row.dataset.archived !== 'true' &&
        (row.textContent.toLowerCase().includes(term) || row.dataset.name.toLowerCase().includes(term));
      row.hidden = !match || (!term && ranked && list.dataset.featured === 'true' && visible >= 6);
      if (match) visible++;
    }
    if (list) {
      const status = document.getElementById('project-status');
      if (status) status.textContent = visible === 0 ? 'No matching projects.' : '';
    }
  }
  if (list) {
    const status = document.createElement('p');
    status.id = 'project-status';
    status.setAttribute('role', 'status');
    list.after(status);
  }
  query?.addEventListener('input', filter);

  function stats(values) {
    for (const id of ['stars', 'repos', 'followers']) {
      const el = document.getElementById(id);
      if (el && Number.isFinite(values?.[id])) el.textContent = values[id].toLocaleString();
    }
  }
  function enrich(repos) {
    if (!Array.isArray(repos) || !repos.length) return;
    const realStars = repos.every(r => Number.isFinite(r.stargazers_count));
    stats({ stars: realStars ? repos.reduce((n, r) => n + r.stargazers_count, 0) : null, repos: repos.length });
    const byName = new Map(repos.map(r => [r.name, r]));
    for (const row of rows) {
      const repo = byName.get(row.dataset.name);
      if (!repo) continue;
      row.dataset.archived = String(repo.archived === true);
      if (Number.isFinite(repo.stargazers_count)) row.dataset.stars = repo.stargazers_count;
      const meta = row.querySelector('.meta');
      if (meta) {
        const license = repo.license?.spdx_id;
        meta.textContent = [
          license && license !== 'NOASSERTION' ? license : '',
          Number.isFinite(repo.stargazers_count) ? '★ ' + repo.stargazers_count.toLocaleString() : ''
        ].filter(Boolean).join(' · ');
      }
    }
    if (list && realStars) {
      rows.sort((a, b) => Number(b.dataset.stars || 0) - Number(a.dataset.stars || 0) ||
        a.dataset.name.localeCompare(b.dataset.name));
      rows.forEach(row => list.append(row));
      ranked = true;
    }
    filter();
  }
  async function get(url) {
    const response = await fetch(url);
    if (!response.ok) throw Error(response.status);
    return response.json();
  }
  // Scheduled build data is the primary source; use the public API only as a fallback.
  window.chimeraGithubData = get(new URL('assets/data/github.json', root)).catch(() => ({}));
  if (!rows.length && !document.querySelector('.stats')) return;
  (async () => {
    const data = await window.chimeraGithubData;
    stats(data.stats);
    enrich(data.repos);
    if (!Array.isArray(data.repos) || !data.repos.length) {
      try {
        let repos = [];
        for (let page = 1; page <= 20; page++) {
          const batch = await get('https://api.github.com/users/ChimeraGaming/repos?per_page=100&page=' + page);
          repos.push(...batch);
          if (batch.length < 100) break;
        }
        enrich(repos);
      } catch {}
    }
    if (!Number.isFinite(data.stats?.followers) && document.getElementById('followers')) {
      try {
        const profile = await get('https://api.github.com/users/ChimeraGaming');
        stats({ followers: profile.followers, repos: profile.public_repos });
      } catch {}
    }
    for (const id of ['stars', 'repos', 'followers']) {
      const el = document.getElementById(id);
      if (el?.textContent === '…') { el.textContent = 'N/A'; el.title = 'GitHub data unavailable'; }
    }
  })();
})();
