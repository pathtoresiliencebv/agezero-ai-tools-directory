"""Quick screenshot script for the running app on http://localhost:4173"""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

BASE = "http://localhost:4173"
OUT = Path("/workspace/ai-tools-directory/screenshots")
OUT.mkdir(parents=True, exist_ok=True)

SHOTS = [
    ("home", "/", 1440, 1100, True),
    ("home_full", "/", 1440, 1100, False),
    ("tools", "/tools", 1440, 1100, True),
    ("tools_full", "/tools", 1440, 1100, False),
    ("detail", "/tools/ollama", 1440, 1100, True),
    ("category", "/categories/llms-inference", 1440, 1100, True),
    ("categories", "/categories", 1440, 1100, True),
]


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for name, path, w, h, viewport_only in SHOTS:
            ctx = await browser.new_context(viewport={"width": w, "height": h})
            page = await ctx.new_page()
            await page.goto(BASE + path, wait_until="networkidle")
            await page.wait_for_timeout(400)
            file_path = OUT / f"{name}.png"
            await page.screenshot(path=str(file_path), full_page=not viewport_only)
            print(f"saved {file_path}")
            await ctx.close()
        await browser.close()


asyncio.run(main())
