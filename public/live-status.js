// Fills the Current status page from the product's own public answer.
// Served as a file because the site's policy only runs scripts from itself.
(() => {
  const root = document.querySelector('[data-live-status]');
  if (!root) return;
  const lead = root.querySelector('[data-status-lead]');
  const list = root.querySelector('[data-status-list]');
  const foot = root.querySelector('[data-status-foot]');
  const NAMES = [
    ['zerdinals.inscribe', 'Inscribe a Zordinal'],
    ['zerdinals.batch', 'Inscribe a batch'],
    ['zerdinals.transfer', 'Send a Zordinal'],
    ['zrunes.etch', 'Etch a ZRune'],
    ['zrunes.mint', 'Mint a ZRune'],
    ['zrunes.transfer', 'Send ZRunes'],
    ['zkmap.mint', 'Mint a ZkMap block'],
    ['zkmap.batch', 'Mint many ZkMap blocks'],
    ['market.list', 'List on the market'],
    ['market.buy', 'Buy on the market'],
  ];

  function row(name, state, word) {
    const item = document.createElement('li');
    item.dataset.state = state;
    const label = document.createElement('span');
    label.textContent = name;
    const value = document.createElement('strong');
    value.textContent = word;
    item.append(label, value);
    return item;
  }

  async function load() {
    try {
      const response = await fetch('/api/readiness', { headers: { accept: 'application/json' } });
      if (!response.ok) throw new Error(String(response.status));
      const body = await response.json();
      const states = new Map((body.operations || []).map((entry) => [entry.operation, entry]));
      const rows = NAMES.filter(([key]) => states.has(key)).map(([key, name]) => {
        const entry = states.get(key);
        // One open way is enough: buying, for example, can be open to a
        // connected wallet while paying by invoice is not.
        const open =
          entry.newOrderAllowed === true ||
          Object.values(entry.modes || {}).some((mode) => mode && mode.newOrderAllowed === true);
        return { open, node: row(name, open ? 'open' : 'paused', open ? 'Open' : 'Paused') };
      });
      if (rows.length === 0) throw new Error('empty');
      const paused = rows.filter((entry) => !entry.open).length;
      root.dataset.state = paused === 0 ? 'open' : 'partly';
      lead.textContent =
        paused === 0 ? 'Everything is open' : `${rows.length - paused} of ${rows.length} actions are open`;
      list.replaceChildren(...rows.map((entry) => entry.node));
      const chain = body.chain || {};
      const at = new Date(body.verifiedAt || Date.now());
      const read =
        typeof chain.indexedHeight === 'number'
          ? `Chain read to block ${chain.indexedHeight.toLocaleString('en-US')}. `
          : '';
      foot.textContent = `${read}Checked ${at.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`;
    } catch {
      if (list.childElementCount > 0) return;
      root.dataset.state = 'unknown';
      lead.textContent = 'The live state could not be read just now. Reload to try again.';
    }
  }

  load();
  setInterval(() => {
    if (document.visibilityState === 'visible') load();
  }, 60_000);
})();
