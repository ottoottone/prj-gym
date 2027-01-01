(() => {
  const tabs = [...document.querySelectorAll('.set-tab')];
  const panels = [...document.querySelectorAll('.plan-panel')];
  if (!tabs.length || !panels.length) return;

  const validIds = new Set(tabs.map((tab) => tab.dataset.set));
  const storageKey = 'prj-gym-active-set';

  const select = (id, { moveFocus = false, persist = true } = {}) => {
    const target = validIds.has(id) ? id : tabs[0].dataset.set;
    tabs.forEach((tab) => {
      const active = tab.dataset.set === target;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      if (moveFocus && active) tab.focus();
    });
    panels.forEach((panel) => {
      const active = panel.id === target;
      panel.classList.toggle('is-visible', active);
      panel.hidden = !active;
    });
    if (persist) {
      try {
        window.localStorage.setItem(storageKey, target);
      } catch (_) {}
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab.dataset.set));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
      select(tabs[next].dataset.set, { moveFocus: true });
    });
  });

  const hashId = window.location.hash.replace(/^#/, '');
  let savedId = null;
  try {
    savedId = window.localStorage.getItem(storageKey);
  } catch (_) {}

  const initial = validIds.has(hashId)
    ? hashId
    : validIds.has(savedId)
      ? savedId
      : (tabs.find((tab) => tab.classList.contains('is-active'))?.dataset.set || tabs[0].dataset.set);

  select(initial, { persist: false });
})();
