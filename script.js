async function loadData() {
  const res = await fetch('./data.json');
  return res.json();
}

function money(v) { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(v); }
function dateFmt(s) { return new Date(s).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }

function renderStats(data) {
  const el = document.getElementById('stats');
  const cards = [
    { title: 'Total Portfolio Value', value: data.stats.totalValue, className: 'gold', prefix: '$' },
    { title: '24h Change', value: data.stats.change24h, className: data.stats.change24h >= 0 ? 'positive' : '', prefix: data.stats.change24h >= 0 ? '+' : '' },
    { title: 'Total Yield Earned', value: data.stats.totalYieldEarned, className: 'positive', prefix: '$' },
    { title: 'Started', value: data.meta.started, className: '' },
  ];

  const positions = data.positions
    .map(p => `<div class="muted">${p.name}: <span class="mono">${p.display}</span></div>`)
    .join('');

  el.innerHTML = cards.map(c => `
    <article class="card stat-card">
      <h3>${c.title}</h3>
      <div class="stat-value ${c.className}">${typeof c.value === 'number' ? (c.prefix || '') + c.value.toLocaleString() : c.value}</div>
    </article>
  `).join('') + `
    <article class="card stat-card">
      <h3>Current Positions</h3>
      <div style="display:grid;gap:6px;margin-top:8px">${positions}</div>
    </article>
  `;
}

function renderTrades(trades) {
  const rows = document.getElementById('tradeRows');
  rows.innerHTML = trades.map(t => {
    const tx = t.tx_hash || t.tx;
    return `<tr>
      <td>${dateFmt(t.ts)}</td>
      <td>${t.side?.toUpperCase() || t.type}</td>
      <td>${t.pair || '-'}</td>
      <td class="mono">${money(t.amount_usdc || 0)}</td>
      <td class="mono"><a href="https://basescan.org/tx/${tx}" target="_blank" rel="noreferrer">${tx.slice(0, 10)}…${tx.slice(-8)}</a></td>
    </tr>`;
  }).join('');
}

function setupWalletCopy(address) {
  const addrEl = document.getElementById('walletAddress');
  const btn = document.getElementById('copyWallet');
  addrEl.textContent = address;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
      btn.textContent = 'Copied';
      setTimeout(() => btn.textContent = 'Copy', 1200);
    } catch {
      btn.textContent = 'Copy failed';
    }
  });
}

(async function init() {
  const data = await loadData();
  renderStats(data);
  renderTrades(data.trades);
  setupWalletCopy(data.wallet.address);
  document.getElementById('strategyText').textContent = data.strategy;
  document.getElementById('architectureText').textContent = data.architecture;
})();
