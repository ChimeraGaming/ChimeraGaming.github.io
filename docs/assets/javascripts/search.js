(async () => {
  const input = document.querySelector('#site-query');
  const output = document.querySelector('#site-results');
  const status = document.querySelector('#search-status');
  if (!input || !output || !status) return;
  try {
    const response = await fetch('/search/search_index.json');
    if (!response.ok) throw Error(response.status);
    const index = (await response.json()).docs;
    function render() {
      output.replaceChildren();
      const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const matches = terms.length ? index.filter(item => terms.every(term =>
        (item.title + ' ' + item.text).toLowerCase().includes(term))) : [];
      status.textContent = terms.length ? matches.length + ' results' : '';
      for (const item of matches) {
        const entry = document.createElement('li');
        const link = document.createElement('a');
        link.href = new URL(item.location, location.origin + '/').href;
        link.textContent = item.title;
        entry.append(link);
        output.append(entry);
      }
    }
    input.addEventListener('input', render);
    render();
  } catch {
    status.textContent = 'Search index unavailable. Try the search box in the header.';
  }
})();
