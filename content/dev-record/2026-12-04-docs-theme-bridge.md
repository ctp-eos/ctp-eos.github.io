---
title: "Docs theme bridge and mdBook chrome"
date: 2026-12-04
summary: "mdBook docs follow the site's 65 themes; full-width masthead, top nav and right column wrap the docs; music player fallback live."
---

- The mdBook docs now follow the site's 65 themes through a bridge: docs/themes.css generated from the site stylesheet, docs/ctpverse.css mapping mdBook variables onto site variables, and docs/ctpverse-theme.js reading the site's saved theme. mdBook's own theme picker is hidden and its theme is pinned to coal. The docs still read as a book; only the colours follow.
- The docs are wrapped in the site's full-width masthead and top nav, with a right column at 360px carrying the CTP Music player, System Status, CTPVerse Dashboard promotion and Support CTP. Docs is the only new top-nav item.
- The flagship book is the complete Windows 10 to CTP-EOS migration and onboarding guide, in seven chapters, framed for enterprise use.
- The CTP Music player fallback is live: if laut.fm is unreachable, the player shows the station name and a link to listen on laut.fm instead of a blank void.
