"""Thin multi-provider LLM wrapper (Claude, Gemini, OpenAI)."""
from dataclasses import dataclass

from .config import settings


@dataclass
class LLMResult:
    text: str
    input_tokens: int
    output_tokens: int


async def complete(model: str, system: str, prompt: str, max_tokens: int = 1024) -> LLMResult:
    if model.startswith("claude"):
        from anthropic import AsyncAnthropic

        client = AsyncAnthropic(api_key=settings.anthropic_api_key)
        msg = await client.messages.create(model=model, system=system, max_tokens=max_tokens, messages=[{"role": "user", "content": prompt}])
        text = "".join(b.text for b in msg.content if getattr(b, "type", "") == "text")
        return LLMResult(text, msg.usage.input_tokens, msg.usage.output_tokens)

    if model.startswith("gemini"):
        from google import genai

        client = genai.Client(api_key=settings.google_generative_ai_api_key)
        res = await client.aio.models.generate_content(model=model, contents=prompt, config={"system_instruction": system, "max_output_tokens": max_tokens})
        usage = res.usage_metadata
        return LLMResult(res.text or "", getattr(usage, "prompt_token_count", 0) or 0, getattr(usage, "candidates_token_count", 0) or 0)

    from openai import AsyncOpenAI

    client = AsyncOpenAI(api_key=settings.openai_api_key)
    res = await client.chat.completions.create(model=model, max_tokens=max_tokens, messages=[{"role": "system", "content": system}, {"role": "user", "content": prompt}])
    return LLMResult(res.choices[0].message.content or "", res.usage.prompt_tokens, res.usage.completion_tokens)
