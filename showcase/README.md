# Before / after

Three workflow studies inspired by real open-source products: [HAPI](https://github.com/tiann/hapi) (remote coding sessions), [FileBrowser Quantum](https://github.com/gtsteffaniak/filebrowser) (file browsing), and [Miniflux](https://miniflux.app/docs/api.html) (feed reading). References checked 2026-12-15.

Open [index.html](index.html) locally after cloning, or serve the directory using `python -m http.server 8000` from the repository root and visit /showcase/. All data is fictional. Both versions are authored for this comparison, not screenshots or forks of the upstream products. They share the same task content; the baseline is an intentionally over-contained candidate, not a claim about the upstream design. No live backend is connected.

| Study | Task | May decision |
| --- | --- | --- |
| Sessions | Find running work and inspect a session | status in text, list grouping, details on demand |
| Files | Find a file and inspect its metadata | shared list surface, primary navigation separate from actions |
| Reading | Find unread articles and read one | continuous rows, metadata hierarchy, full-width content |

Do not report these prototypes as cross-model evidence. For a real upstream redesign, pin a commit, obtain a lawful baseline screenshot, preserve functional contracts, run both variants on identical data and publish actual tests. The three upstream integrations and real before/after screenshots remain pending.

## Verification

[Actual browser smoke test results](TEST-RESULTS.md) · [Reproduction script](check.py). 24/24 fixture flows passed; this does not establish design superiority or upstream compatibility.
