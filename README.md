# Playwright MCP — E-commerce Tests

End-to-end Playwright tests for the
[Valentino's Magic Beans](https://valentinos-magic-beans.click)
demo e-commerce site.

**Every test in this repo was authored by Claude Code driving the
[Playwright MCP server](https://github.com/microsoft/playwright-mcp)** —
no hand-written selectors, no DevTools inspection. Locators and
interactions were discovered by having the model navigate the live site
through the MCP browser tools, then translated into a Playwright spec.

## How it works

The Playwright MCP server is registered in [`.mcp.json`](.mcp.json):

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

## What's covered

- [`tests/e2e-checkout.spec.ts`](tests/e2e-checkout.spec.ts) — guest
  checkout happy path: add to cart → checkout → place order → track order.
- [`tests/invalid-order-tracking.spec.ts`](tests/invalid-order-tracking.spec.ts) —
  negative path: invalid order ID + email shows "Order Not Found" error
  and Dismiss clears it.

## Stack

- [Playwright Test](https://playwright.dev) `^1.59` running against
  Chromium, Firefox, and WebKit (see [`playwright.config.ts`](playwright.config.ts)).
- [`@playwright/mcp`](https://github.com/microsoft/playwright-mcp) as the
  MCP server (no separate install — it runs via `npx`).
- Claude Code as the MCP client / test author.

## Run the tests

```bash
npm install
npx playwright install     # browsers, first time only
npx playwright test        # all specs, all browsers
npx playwright show-report # open the HTML report
```

## Note on MCP config portability

`.mcp.json` is Claude Code's project-scoped MCP config. Other AI hosts
read different files (VS Code: `.vscode/mcp.json`, Cursor:
`.cursor/mcp.json`, etc.). The server entry itself is portable — copy
the `playwright` block into the equivalent file for your host.
