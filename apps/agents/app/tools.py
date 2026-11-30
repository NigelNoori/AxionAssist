"""
Built-in tools. Each tool: async (context, node_data) -> result.
Add GitHub / Slack / email / MCP tools here; credentials come from the
workspace's encrypted `integrations` row (decrypt with the same ENCRYPTION_KEY).
"""
import httpx


async def web_fetch(context: dict, data: dict):
    url = data.get("detail", "")
    if not url.startswith("https://"):
        return "No URL configured"
    async with httpx.AsyncClient(timeout=15) as client:
        res = await client.get(url)
        return res.text[:4000]


async def slack(context: dict, data: dict):
    # TODO: post to the workspace's Slack webhook from `integrations`.
    return "Slack message queued (stub)"


async def github(context: dict, data: dict):
    # TODO: use the workspace's GitHub App installation token to open a PR.
    return "GitHub PR opened (stub)"


TOOLS = {"web fetch": web_fetch, "slack": slack, "github": github}
