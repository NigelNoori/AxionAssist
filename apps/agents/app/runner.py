"""
Executes an agent graph (React Flow JSON saved by the web app's Agent Builder).

Node kinds: trigger · memory · model · tool · condition.
This runner walks the graph in topological order, carrying a shared `context`.
Swap in LangGraph here when flows need loops, parallel branches or human approval
checkpoints — the node/edge format maps 1:1 onto a LangGraph StateGraph.
"""
import json
import time
from collections import defaultdict, deque

import psycopg

from .config import settings
from .events import emit
from .models import complete
from .tools import TOOLS


def topo_order(nodes: list[dict], edges: list[dict]) -> list[dict]:
    by_id = {n["id"]: n for n in nodes}
    indeg = defaultdict(int)
    out = defaultdict(list)
    for e in edges:
        out[e["source"]].append(e["target"])
        indeg[e["target"]] += 1
    queue = deque([n["id"] for n in nodes if indeg[n["id"]] == 0])
    order = []
    while queue:
        nid = queue.popleft()
        order.append(by_id[nid])
        for t in out[nid]:
            indeg[t] -= 1
            if indeg[t] == 0:
                queue.append(t)
    return order


async def execute_run(run_id: str):
    async with await psycopg.AsyncConnection.connect(settings.database_url, autocommit=True) as conn:
        started = time.time()
        row = await (
            await conn.execute(
                """select r.input, a.model, a.system_prompt, v.graph, v.tools
                   from agent_runs r join agents a on a.id = r.agent_id
                   left join agent_versions v on v.id = r.agent_version_id
                   where r.id = %s""",
                (run_id,),
            )
        ).fetchone()
        if not row:
            return
        run_input, default_model, system_prompt, graph, _tools = row
        graph = graph or {"nodes": [], "edges": []}
        await conn.execute("update agent_runs set status='running', started_at=now() where id=%s", (run_id,))
        await emit(conn, run_id, "trigger", f"Run started with input {json.dumps(run_input)[:200]}", started=started)

        context: dict = {"input": run_input or {}, "outputs": {}}
        total_in = total_out = 0
        try:
            for i, node in enumerate(topo_order(graph["nodes"], graph["edges"])):
                if i >= settings.max_steps:
                    raise RuntimeError("Max steps exceeded")
                if time.time() - started > settings.run_timeout_seconds:
                    raise TimeoutError("Run timed out")
                data = node.get("data", {})
                kind, label = data.get("kind"), data.get("label", node["id"])

                if kind == "model":
                    model = default_model
                    prompt = f"Context so far:\n{json.dumps(context, default=str)[:12000]}\n\nTask: {label}. {data.get('detail', '')}"
                    res = await complete(model, system_prompt or "You are a helpful autonomous agent.", prompt)
                    total_in += res.input_tokens
                    total_out += res.output_tokens
                    context["outputs"][node["id"]] = res.text
                    await emit(conn, run_id, label, res.text[:500], started=started, data={"in": res.input_tokens, "out": res.output_tokens})
                elif kind == "tool":
                    tool = TOOLS.get(label.lower())
                    if tool is None:
                        await emit(conn, run_id, label, f"Tool '{label}' not installed — skipped", level="warn", started=started)
                        continue
                    result = await tool(context, data)
                    context["outputs"][node["id"]] = result
                    await emit(conn, run_id, label, str(result)[:500], started=started)
                else:
                    await emit(conn, run_id, label, f"{kind} step passed", level="debug", started=started)

            credits = max(1, (total_in * 3 + total_out * 15) // 1000)  # rough: see web/src/lib/ai/models.ts
            await conn.execute(
                "update agent_runs set status='succeeded', output=%s, credits_used=%s, finished_at=now() where id=%s",
                (json.dumps(context["outputs"], default=str), credits, run_id),
            )
            await emit(conn, run_id, "done", f"Run complete · {credits} credits", started=started)
        except Exception as exc:  # noqa: BLE001 — surface any failure in the run log
            await conn.execute("update agent_runs set status='failed', error=%s, finished_at=now() where id=%s", (str(exc), run_id))
            await emit(conn, run_id, "done", f"Run failed: {exc}", level="error", started=started)
