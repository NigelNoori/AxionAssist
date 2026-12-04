"""Oculon Studio agents service — receives runs from the web app, executes them, streams logs."""
import asyncio
import json

from fastapi import BackgroundTasks, Depends, FastAPI, Header, HTTPException
from pydantic import BaseModel
from sse_starlette.sse import EventSourceResponse

from .config import settings
from .events import channel, redis
from .runner import execute_run

app = FastAPI(title="Oculon Agents", version="0.1.0")


def require_token(authorization: str = Header(default="")):
    if not settings.agents_service_token or authorization != f"Bearer {settings.agents_service_token}":
        raise HTTPException(status_code=401, detail="Unauthorized")


class RunRequest(BaseModel):
    run_id: str
    agent_id: str
    workspace_id: str
    input: dict = {}


@app.get("/health")
async def health():
    await redis.ping()
    return {"status": "ok"}


@app.post("/runs", status_code=202, dependencies=[Depends(require_token)])
async def start_run(req: RunRequest, background: BackgroundTasks):
    # For heavy load, push to a Redis queue and run `python -m app.worker` replicas instead.
    background.add_task(execute_run, req.run_id)
    return {"run_id": req.run_id, "status": "queued"}


@app.get("/runs/{run_id}/events", dependencies=[Depends(require_token)])
async def run_events(run_id: str):
    async def stream():
        # Replay what already happened, then follow live.
        for raw in await redis.lrange(f"run:{run_id}:buffer", 0, -1):
            yield {"data": raw}
            if json.loads(raw).get("step") == "done":
                yield {"event": "done", "data": "{}"}
                return
        pubsub = redis.pubsub()
        await pubsub.subscribe(channel(run_id))
        try:
            while True:
                msg = await pubsub.get_message(ignore_subscribe_messages=True, timeout=15)
                if msg is None:
                    yield {"event": "ping", "data": "{}"}
                    continue
                yield {"data": msg["data"]}
                if json.loads(msg["data"]).get("step") == "done":
                    yield {"event": "done", "data": "{}"}
                    break
                await asyncio.sleep(0)
        finally:
            await pubsub.unsubscribe(channel(run_id))

    return EventSourceResponse(stream())
