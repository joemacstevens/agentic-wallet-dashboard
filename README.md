# Agentic Wallet Dashboard

Public static dashboard for Joey's AI-managed DeFi wallet on Base.

## Local run

Open `index.html` in a browser, or serve statically:

```bash
cd agentic-wallet-dashboard
python3 -m http.server 8080
```

## Data source

Dashboard reads `data.json` at runtime. Update that file via cron/automation to refresh stats and trades.
