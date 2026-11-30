"""Run events: persisted to Postgres and fanned out over Redis pub/sub for live SSE."""
import json
from datetime import datetime, timezone

import psycopg
from redis.asyncio import Redis

from .config import settings

redis = Redis.from_url(settings.redis_url, decode_responses=True)


def channel(run_id: str) -> str:
    return f"run:{run_id}:events"


async def emit(conn: psycopg.AsyncConnection, run_id: str, step: str, message: str, level: str = "info", data: dict | None = None, started: float | None = None):
    now = datetime.now(timezone.utc)
    elapsed = "" if started is None else f"{(now.timestamp() - started):06.3f}"
    await conn.execute(
        "insert into agent_run_logs (run_id, level, step, message, data) values (%s, %s, %s, %s, %s)",
        (run_id, level, step, message, json.dumps(data) if data else None),
    )
    event = {"t": elapsed, "level": level, "step": step, "msg": message}
    await redis.publish(channel(run_id), json.dumps(event))
    # Keep a short replay buffer so late subscribers see earlier lines.
    await redis.rpush(f"run:{run_id}:buffer", json.dumps(event))
    await redis.expire(f"run:{run_id}:buffer", 3600)
