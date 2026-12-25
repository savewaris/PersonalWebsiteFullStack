# Task (small fix): one style page for the whole app

- Status: blocked (waiting for the owner's yes)
- Agent / CLI: Claude Code
- Date: 2026-12-25
- Branch: docs/style-page

## Before starting

- Goal (one sentence): write today's look down once so the factory can build matching screens without asking about each one.
- Acceptance criteria: `docs/design/DESIGN.md` follows the factory template with the old approval log unchanged; `docs/design/style-page.html` shows it in plain words.
- How it will be proven (a real check): open the page in Chrome at 1280 and 390 wide and use every demo.

## After finishing

- Done / not done: guide and page written. No app code changed. Style approval still says NOT APPROVED.
- Verified by (command and its real result): Chrome at 1280 and 390 (the 390 run with reduced motion on): no sideways scroll, no page errors, every demo worked, no button or field under 44px.
- Next agent starts here: get the owner's yes to the style page, copy their exact words and the date into the "Style approval" line and a new approval log row, then file issues for the items marked (new) and the known hits.
