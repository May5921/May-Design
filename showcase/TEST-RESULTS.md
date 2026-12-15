# Showcase smoke test — 2026-12-15

Actual execution: Python Playwright with system Chromium 144.0.7559.96 on Debian Linux. HTML Git blob `fdccdde505df50670d8b47662f1a610ed76999f9` matched the local input before rendering. Browser policy blocked file navigation; the test loaded the original HTML into a blank document, inlining only the logo URL. It does not exercise HTTP hosting.

Run from repository root after installing Playwright and Chromium:

```sh
CHROMIUM_PATH=/usr/bin/chromium python showcase/check.py
```

If using Playwright-managed Chromium, omit CHROMIUM_PATH. Optional CAPTURE_DIR points to an existing directory for screenshots.

Actual stdout:

```
360px: 6 panel flows passed, no horizontal overflow or page error
390px: 6 panel flows passed, no horizontal overflow or page error
430px: 6 panel flows passed, no horizontal overflow or page error
1280px: 6 panel flows passed, no horizontal overflow or page error
24/24 panel flows passed
```

Each flow exercises filtering, item count, disclosure, keyboard close and focus restoration. Both variants passed. No horizontal overflow or page errors were observed at these sizes. This is an interaction smoke test of original synthetic examples, not a proof of visual superiority, WCAG conformance, live server compatibility, real-device behavior or cross-model quality. Upstream before/after implementations and model A/B runs remain unexecuted.
