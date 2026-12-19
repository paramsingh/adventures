'use strict';
(async () => {
  const form = document.getElementById('archive-search');
  const query = document.getElementById('query');
  const select = document.getElementById('opening');
  const count = document.getElementById('count');
  const scene = document.getElementById('scene');
  const title = document.getElementById('scene-title');
  const text = document.getElementById('scene-text');
  const source = document.getElementById('source');
  try {
    const response = await fetch('/openings.json');
    if (!response.ok) throw new Error('Archive could not load.');
    const entries = await response.json();
    if (!Array.isArray(entries) || entries.length !== 532) throw new Error('Incomplete archive.');
    const byId = new Map(entries.map(entry => [entry.id, entry]));
    function render() {
      const entry = byId.get(select.value);
      scene.hidden = !entry;
      if (!entry) return;
      title.textContent = entry.label;
      text.textContent = entry.prompt;
      source.href = 'https://github.com/paramsingh/adventures/commit/' + entry.commit;
    }
    function update(preferred) {
      const q = query.value.trim().toLowerCase();
      const matching = q ? entries.filter(e => (e.label + ' ' + e.prompt).toLowerCase().includes(q)) : entries;
      select.replaceChildren(...matching.map(e => new Option(e.label, e.id)));
      if (matching.some(e => e.id === preferred)) select.value = preferred;
      select.disabled = !matching.length;
      count.textContent = matching.length ? matching.length + ' of ' + entries.length + ' openings' : 'No matching openings.';
      render();
    }
    select.addEventListener('change', () => { render(); history.replaceState(null, '', '#' + select.value); });
    query.addEventListener('input', () => update(select.value));
    form.addEventListener('submit', event => event.preventDefault());
    form.hidden = false;
    update(location.hash.slice(1));
  } catch (err) {
    const note = document.createElement('p');
    note.textContent = 'The full index could not load. The opening below is still available.';
    form.before(note);
  }
})();
