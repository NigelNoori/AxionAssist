# Oculon agents service (Python / FastAPI)

Executes agent runs created by the web app and streams logs back.

```
web (Next.js) ── POST /runs ──▶ agents (FastAPI) ──▶ LLMs + tools
      ▲                                │
      └── SSE /runs/{id}/events ◀── Redis pub/sub ◀┘   (logs also saved to Postgres)
```

## Run locally

```bash
cd apps/agents
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
AGENTS_SERVICE_TOKEN=dev DATABASE_URL=postgresql://axion:axion@localhost:5432/axion \
REDIS_URL=redis://localhost:6379/0 uvicorn app.main:app --reload
```

## Next steps
- Replace the simple topological runner in `app/runner.py` with LangGraph for loops/approvals.
- Implement real GitHub/Slack/email/MCP tools in `app/tools.py`.
- Run generated code in locked-down Docker sandboxes (no network to Postgres, CPU/memory/time limits).
