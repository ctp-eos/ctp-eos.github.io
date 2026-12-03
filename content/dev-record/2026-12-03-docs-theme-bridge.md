---
title: "CTP-EOS: The Digital Gateway to the CTPVerse"
date: 2026-12-03
summary: "Docs theme bridge live: the mdBook docs now follow the site's 65 themes. Migration guide, owner's manual, and more coming."
---

CTP-EOS Documentation just got a serious upgrade! I want to show you how we built it. We are writing the documentation for CTP-EOS, the #Disclosure Linux distribution. Unique to us. 100% exclusive to CTP!

**New to Linux**

Migration guide that takes you from Windows 10 to CTP-EOS in seven chapters. The owner's manual for living in it day to day. And a whole lot more coming, because a system like this needs a real book, not a 'help page'. It is still in development!

Here is the problem we just solved. The CTP-EOS site has 65 themes. Sixty-five.

Every visitor picks the one they like, and the whole site follows them. But the docs lived in their own world. They are built with mdBook, a tool made for writing books, and a book has its own five themes.

So no matter what theme you picked on the site, the docs sat there stuck on one look. That is not how a #CTPVerse site should work. So we built a 'bridge'.

Here is the trick. The site's themes are just color palettes, sets of variables that say what the background is, what the text is, what the links are. The book's look is also just variables.

So we taught the book to use the site's palettes instead of its own fixed colors.

We pulled all 65 theme palettes into the book, mapped the book's variables onto the site's, and added a small script that reads the theme you picked on the main site and applies it to the book. One mapping, all 65 themes.

Pick CTP Cynamic on the site, the docs go CTPCynamic. Pick 'News Light', the docs go light. Pick CTP Tokyo Night, the docs go CTP Tokyo Night. Change the theme on the site and the docs follow you.

Here is the best part. The book keeps everything that makes it a book. The search box that finds any word in the whole manual. The chapters in order.

The clean reading page with nothing in the way.

Nothing lost, everything gained. That is how we build here.

65 themes sounds like a lot, and it is. That is the point. We did not build one theme and call it done. We built a system where every reader gets the site in the colors they like, and now the docs are part of that system too. Small team, big standard. That is the CTPVerse way: everything connected, nothing left as an island.

And we are just getting started. Every new page will wear all 65 themes from the day it is written, because the bridge is already there. Write once, wear everywhere.

A manual should be a pleasure to read in whatever light you like to read in.

Now it is. Go try it.

Pick a theme on the site, then open the docs and watch them follow you.

Read the book: [ctp-eos.github.io/docs/](https://ctp-eos.github.io/docs/)

[ctp-eos.github.io/](https://ctp-eos.github.io/)

CTP-EOS is in development. That is what early looks like.

Books describe the system as designed and as built so far. They grow as the system grows. Phase 1 is the 'Nemyss installer' scripts that install CTP-EOS on top of your existing Linux. Phase 2 is the full live ISO with a graphical installer. More to come!

\- Reso

Founder

CTPVerse
