# Changelog

## 2.2.13 (5 Dec 2026)
- Typing lowers the music gently again, and Enter brings it back to where it was. Since 2.2.11 the AMP button loads
  before the message box on busier setups, so AMP never saw the typing. It now listens to the whole page and works
  with whichever message box is there, in every chat.

## 2.2.12 (5 Dec 2026)
- The update button in the AMP panel tells the truth: up to date, updating, installed (starts the next time DeepSeek
  Harness opens), or waiting for a chat to finish. Before, it always said "reinstall plugin to update", even on the
  newest version. A click checks and installs right away.
- AMP downloads and installs new versions by itself (since 2.2.8). Now a busy PC (a chat or a game running, no
  internet) tries again in 10 minutes instead of 6 hours, and a version that is already installed is never installed
  again while it waits for the next start.

## 2.2.11 (5 Dec 2026)
- The AMP button shows every time: on the start page (where every new chat begins), in every chat, on every
  DeepSeek Harness version. Before, it only appeared once a chat had a message. One button for the whole page, so
  switching chats never restarts the radio.
- The floating AMP button always shows the white AMP mark (on light themes the mark was black on a dark button).
- AMP's own CPU, RAM and GPU stats and its settings start even on a DeepSeek Harness without the chat-status service.
- The AMP logo is the plugin's picture on the Plugins page.

## 2.2.10 (22 Nov 2026)
- The "your AI is lent" line above the message box reads in full with a small pulsing dot (no more purple bar), and has
  Hide: it shrinks to a small chip, click it to show the line again. Remembered.

## 2.2.9 (22 Nov 2026)
- Borrow my AI never refuses a friend's agent: helpers working in parallel all go through (the AI queues them), and the
  per-minute limit is only a guard against a runaway loop (600). Seen live: parallel researchers were refused at 20 a minute.
- A knock from the sharer's own PC no longer adds the sharer to their own friends list.

## 2.2.8 (22 Nov 2026)
- AMP keeps itself up to date: new releases install through DeepSeek Harness's own plugin manager, never while a friend is
  borrowing, while any chat runs or during a game. If DSH needs a restart to finish, the AMP panel says so in one line.

## 2.2.7 (22 Nov 2026)
- The Tailscale share link is the invite: share your PC in Tailscale and send your friend that link. Their DSH finds your
  shared AI by itself (it even looks before they paste anything). Older AMP1- invites still work.
- Your card notices when your Tailscale rules would block friends and fixes it with one button (copies the line, opens Tailscale).
- Remove keeps a friend out, even through the share. Refused knocks are written down (the reason only).
- Steadier with real use: the AI stays loaded while a friend is only pausing; a time limit never cuts a reply mid-way;
  agents with tools can send up to 60 steps a minute; big chats are compressed on the way when both sides support it.

## 2.2.6 (22 Nov 2026)
- The Borrow page could open partly off the bottom of the window when the AMP button sits at the top. It now opens in the same place and size as the radio panel.

## 2.2.5 (22 Nov 2026)
- Borrow my AI never uses the AI twice at once: a friend's message waits while anything else on the sharer's PC is using it.
- Games are recognised from Steam, Epic, GOG, Battle.net, EA, Ubisoft, Riot, Xbox, Lutris, Heroic and Wine, on Linux,
  Windows and macOS; the AI is never woken for a friend during a game.
- The card: friends list with Remove, your name for friends (Change), AMP's stripes on every main button, one stripe as
  each status mark, the stripes wave while a pressed button is working. The panel shows the official AMP wordmark.

## 2.2.4 (22 Nov 2026)
- After your friend is done, your AI leaves the graphics card by itself (1 minute after they finish, 10 minutes after a
  dropped connection so a bad line never unloads it, never if you used it yourself lately).
- A network that blocks Tailscale (some school, work or hotel Wi-Fi) is recognised: one line, and it keeps trying.

## 2.2.3 (22 Nov 2026)
- Same as 2.2.2, which was published with an empty package file and could not be installed.

## 2.2.2 (22 Nov 2026, broken: do not use)
- An AI light on both cards: green = running, amber = asleep, red = paused while the sharer plays a game.
- A friend's message wakes the sharer's AI by itself (through DSH's own model switcher), never during a game.

## 2.2.1 (22 Nov 2026)
- Borrow my AI is one button at a time: Share my AI or Use a friend's AI, then one short line and one button.
- It finishes by itself: Tailscale missing or signed out, the share not accepted yet, the admin password (a normal password
  window on Linux). Each page opens once; nothing to press again.
- Invites need no name (your friend's name fills in by itself) and are copied for you. Paste invite reads the copied code.
- New chats use the borrowed AI straight away; Stop using puts your own model back.
- It heals itself: a message is retried through a short drop or a bad line, and a lost Tailscale door or helper is
  reopened within seconds on the same address, so friends reconnect on their own.

## 2.2.0 (22 Nov 2026)
- **Borrow my AI**: a new page in the AMP panel (the link button in its header). Share my AI lends the AI running on this PC
  to a friend's DeepSeek Harness over Tailscale; Use a friend's AI borrows theirs. Only the AI is reachable, never the PC:
  one door for one port, a key per friend tied to their Tailscale account, limits, and a Force stop that always works.
  While a friend has the turn, your own messages to that model wait; cloud models never wait.
- The friend's DSH gets the model as "Borrowed · <name>" with the same size, picture support and effort levels.
  Forget this friend puts their settings back exactly.

## 2.1.0 (21 Nov 2026)
- **Task timer** in the AMP Bar: which task the AI is on, a live clock, and about how long the whole list has left.
  A pulsing dot while it works, green when done, red if a task runs over. Switch each pill on or off.
- The task timer **pauses while DeepSeek Harness is compacting the chat** (amber dot, "paused · compacting"), and that time
  is not counted against the task.
- Saving settings twice at the same moment no longer fails (two saves used to share one temporary file).
- Broken or odd saved timings can no longer show strange times. A changed PC clock is handled.
- If something goes wrong, the plugin hides that piece and writes a short note to `amp-radio/problems.log` in your
  DeepSeek Harness folder, so it can be fixed. The chat is never affected.
- The plugin checks that the DeepSeek Harness parts it uses are still there. If an update renames one, the AMP Bar
  settings tell you, and the bar falls back to DeepSeek Harness's own layout there.
- Automatic tests on GitHub for every change (Node 20 and 22, React 18 and 19). Works with DeepSeek Harness 0.2.2
  alpha.3 and rc.5.
- Tested on Windows, macOS and Linux paths, without an NVIDIA card, with browser storage blocked, offline, on phone
  and desktop widths, and with every button pressed many times.

## 2.0.2 (19 Nov 2026)
- A stat wider than the free space goes into **+N** instead of being cut off.

## 2.0.1 (19 Nov 2026)
- Two lines of stats in the chat header. Stats keep a steady width so they don't jump when numbers change.

## 2.0.0 (19 Nov 2026)
- **AMP Bar**: every chat stat in one bar, at the top of the chat or under the message box, each one switchable,
  phone-friendly. The AMP button sits in the bar or floats.

## 1.2.0 (13 Oct 2026)
- AMP Radio: internet radio with a live visualiser, search and favourites.
