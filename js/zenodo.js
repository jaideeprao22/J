// All citations are static links. Only the optional local filters need JS.
(() => {
  const archive = document.querySelector('#zenodo');
  const input = archive.querySelector('input');
  const buttons = [...archive.querySelectorAll('[data-group]')];
  const status = archive.querySelector('.zen-result');
  const groups = [...archive.querySelectorAll('.zen-group')];
  const entries = [...archive.querySelectorAll('li')].map(row => ({
    row,
    group: row.closest('.zen-group').id,
    text: row.textContent.toLowerCase()
  }));
  let group = 'all';

  function filter() {
    const terms = input.value.toLowerCase().trim().split(/[\s-]+/).filter(Boolean);
    const visible = new Set();
    let count = 0;
    for (const entry of entries) {
      const matches = group === 'all' || group === entry.group;
      entry.row.hidden = !matches || !terms.every(word => entry.text.includes(word));
      if (!entry.row.hidden) {
        visible.add(entry.group);
        count++;
      }
    }
    buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.group === group));
    groups.forEach(block => { block.hidden = !visible.has(block.id); });
    status.hidden = !terms.length && group === 'all';
    status.querySelector('span').textContent = count ? count + ' of ' + entries.length + ' records' : 'No matching records.';
  }

  function clear() {
    group = 'all';
    input.value = '';
    filter();
  }

  input.addEventListener('input', filter);
  buttons.forEach(button => button.addEventListener('click', () => {
    group = button.dataset.group;
    filter();
  }));
  status.querySelector('button').addEventListener('click', () => {
    clear();
    input.focus({ preventScroll: true });
  });
  // Preserve incoming links to the two pre-existing research sections.
  window.addEventListener('hashchange', () => {
    const target = groups.find(block => '#' + block.id === location.hash);
    if (target?.hidden) {
      clear();
      target.scrollIntoView();
    }
  });
  archive.querySelector('.zen-controls').hidden = false;
  filter();
})();
