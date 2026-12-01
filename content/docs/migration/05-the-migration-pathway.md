---
title: "5. The Migration Pathway"
date: 2026-11-30
weight: 5
---

# 5. The Migration Pathway

This is the whole journey, step by step. Read it all the way through before you do anything. Nothing here is hard. The hardest part is the second step, and it is just copying files.

Remember the status: CTP-EOS is in development. The installer scripts and the live ISO are being built. The pathway below is the pathway as designed. When a phase lands, this chapter is updated to match it.

## Step 1 — Decide: full switch, or try it alongside Windows first

There are two ways to move. The first is a full switch: CTP-EOS replaces Windows on the machine. The second is to try it alongside Windows first: keep Windows, add CTP-EOS, and choose which one to start each time you turn the machine on. Trying it alongside is the calmer way to move, and it is the one this book recommends for a first migration. You can always remove Windows later, when you are sure.

If you already run Linux, there is a third way: the Phase 1 installer layers CTP-EOS on top of the Linux you already have.

## Step 2 — Back up your files

Before anything changes on the machine, copy your files somewhere else. Your documents, your photos, your music, your browser bookmarks — all of it, onto an external drive or into a cloud account you trust. Then check the backup: open a few files from it and make sure they are really there. A backup you have not checked is a hope, not a backup. This step is the one that protects everything else. Do not skip it.

## Step 3 — Check your machine

You do not need to buy anything. The machine you have is the machine CTP-EOS is designed for — the ordinary Windows 10-era machine that Windows 11 refuses. What you do need to know is: how much free space is on the drive, so you know how much room there is for a second system if you are trying it alongside Windows; and what you rely on, so you can check it in step 8 — your printer, any unusual hardware, anything you cannot work without. Exact requirements come with the release. The design goal is simple: if it ran Windows 10, it runs CTP-EOS.

## Step 4 — Choose your path

There are two paths, one for each phase of the build:

- **Phase 1 — install on top of your existing Linux.** You run the Nemyss installer script. It is one distro-detecting script, with Arch and Debian branches: it works out which Linux you are running and installs the CTP-EOS layer on top of it. This path is for people who already run Linux.
- **Phase 2 — the live ISO.** You put the CTP-EOS live system on a USB stick, boot from it, try the whole system without installing anything, and when you are ready, install it from the desktop with the Calamares graphical installer. This is the path for someone coming straight from Windows 10.

Both paths are in development. Neither is downloadable yet. When they land, the release notes will say so, and this chapter will carry the exact commands and screens.

## Step 5 — First boot

The first time CTP-EOS starts, you see the desktop: the CTP theme, the applications menu, the taskbar, the clock. It will look unfamiliar for about an hour, and then it will look normal. Everything is where a desktop computer keeps things: the menu opens your programs, the file manager opens your files, the browser opens the internet. If you have used any computer before, you already know how to use this one. The names moved. The ideas did not.

## Step 6 — Your files

Your files live in your home folder. That is the Linux equivalent of your user folder on Windows. Copy them in from the backup you made in step 2: documents into Documents, photos into Pictures, music into Music. They are the same files. A photo is a photo and a document is a document — the operating system does not change what is inside them. Open a few after copying, to make sure they came across.

## Step 7 — Your apps, and their Linux equivalents

You do not need your Windows programs. You need what they did. Linux has equivalents for all of it, and they are free:

| On Windows | On CTP-EOS (Linux) |
| --- | --- |
| Edge / Chrome | Firefox or Chromium — the same web, the same sites |
| Microsoft Office | LibreOffice — Writer for documents, Calc for spreadsheets, Impress for presentations; it reads and writes Office files |
| Outlook / Mail | Thunderbird — email, calendars, contacts |
| Photos | Shotwell or gThumb — your photos, organized |
| Media Player | VLC — plays just about any audio or video file |
| File Explorer | The file manager — your files and folders |
| Notepad | The text editor — plain notes |
| Windows Store | The software store — install programs with a click, no hunting for installers |

Your browser is the biggest one: your bookmarks, your passwords, and your extensions come with you if you sign into the browser the way you did on Windows. The browser is the same program on Linux as it is on Windows.

## Step 8 — Printers and drivers

Most printers work on Linux without you doing anything: the system includes the printing service, and the printer is found when you plug it in or join the same Wi-Fi. If you rely on a particular printer, check it before you switch — look it up, or try it from the live system in Phase 2, where you can test the printer before installing anything. Drivers on Linux mostly come with the system. There are no driver discs to hunt for and no manufacturer websites to dig through. The unusual case is hardware that only ever had a Windows driver. If that is something you cannot work without, sort it out before the switch, not after.

## Step 9 — Getting help

If you get stuck, the Support page of this site is where help gathers: the FAQ, the community, and the bug reports. The community is growing, and the docs grow with it. Getting stuck is normal in the first week. It is not a sign you made the wrong move. It is a sign you are learning a new room in a house you already know.
