# post-x-the-agent-builds-a-game-from-20261201-0800 — STATE

## Status: PREP-ONLY (30/11 ~20:00 +07). NO BUILD YET — by rule, not by delay.
**Hard rule (kit RULES.txt + starter README): "Start your agent's session at or after the
opening shown on this page and make the video in it: a session that began before the
opening cannot be entered."** Opening is 15:00 +07 01/12/2026. Any builder session started
tonight (30/11) would begin before the opening and could not be entered, so the build
was deliberately NOT started tonight. The parent task's "ready by 14:00 01/12" target
conflicts with this rule; the rule wins (V6 priority 1: bounty conditions). New plan:
builder spawns at ~15:05 01/12, video ready ~17:00 01/12, Tan posts by hand, submit
after the post URL exists, well before the 15:00 02/12 deadline (≥1h before).

## Bounty (CONFIRMED via API 30/11)
- Slug: post-x-the-agent-builds-a-game-from-20261201-0800 — "The agent builds a game from one prompt"
- Link: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
- Pot $100, top 50 (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6–14 $2, 15–50 $1). FREE (entryFeeUsd null, entryFeesUsd "0.00"). 0 submissions.
- OPENS 15:00 +07 01/12/2026 (2026-12-01T08:00:00Z). DEADLINE 15:00 +07 02/12/2026 (2026-12-02T08:00:00Z).
- Quota checked 19:40 30/11: entries_made 0, day cap 6/6 left, hard_limit 40 left, "Some entries are left" — re-check at opening before any submit. can_submit showed false, almost certainly because not open yet.
- Scoring: views + 10×(likes+reposts+quotes+replies); views capped at 100 + 100 per like/reply. Post must stay up + public until results out. No bought/botted engagement.

## Codes (parent-verified 30/11; builder re-verifies in-session)
- Play code (n=0): makefun-bread-emerald-nomad
- Referral code: ymskz1v2 — ref link https://make.fun/r/ymskz1v2

## Prep done tonight (30/11, coordinator session — NOT an entered build session)
- Kit tarball downloaded to file (/home/hatch/tmp/post-x-agent-builds-game-kit.tar.gz, 16,952,897 B)
  and extracted to /home/hatch/workspace/makefun/post-x-agent-builds-game-20261201-kit/
  (RULES.txt, starter/, cli/makefun.mjs, competition.yaml, harness/).
- Press assets downloaded to /home/hatch/tmp/press-staging/ and sha256-VERIFIED vs manifest.json:
  - makefun-card-16x9-transparent.webm — 84bca17df5ea3d8d96a28e354587bb72079b813e41a5268bb325b6c9ee307e29 ✓
  - makefun-badge-16x9.png — 07d96ee58a31fb1b1faf9fbeddb456b6af43dbdb044e4d7dcd997caef1b33e65 ✓
  - makefun-card-16x9.mp4 (fallback) — dfe0994b3d9d5570ef9b0907ed172495357bb34203872fcf2a6c6b54d50ada9e ✓
  - JetBrainsMono-Bold.ttf (for the code field) — downloaded from JetBrains GitHub, valid TTF.
  NOTE: these staged copies are REFERENCE ONLY. The builder must fetch fresh copies from the
  manifest in its own session (rules: "fetched from the manifest when your agent makes the video").
- Tooling verified: ffmpeg 8.1.2 with drawtext + gblur + libvpx-vp9 decoder; PIL ok; Xvfb present;
  Chrome /opt/meta-chromium/chrome (v157); Playwright chromium cache (chromium-1187); `gh` logged
  in as Chiricato; git identity neutral (Tan / levantan.vn.it@gmail.com).
- End-card recipe (16:9, from press llms.txt): W=1920 H=1080 LEN=2.5 REST=1.433 CX=432 CY=694
  CW=5 CH=77 MID=733 SIZE=62, badge overlay from frame 0 until card, code ymskz1v2 in ink #191419.
- Draft post text written: DRAFT-POST.txt (260 chars raw / 207 X-weighted, fits 280).
- Builder brief written: /home/hatch/workspace/makefun/post-x-agent-builds-game-20261201-BRIEF.md
  (self-contained spawn message: anchor/init, absolute paths, the ONE PROMPT, game "Star Catcher",
  video plan, end-card recipe, main.ts rewrite across ≥2 messages, 5 build rounds + self-critique,
  QA checklist, GitHub via gh, report-back requirements, DO NOT submit/post).

## Game (ONE PROMPT — builder builds from this, shows it verbatim in the video)
"Build a tiny browser game in a single HTML file: a cute ghost slides left and right along the
bottom of the screen catching falling stars with the arrow keys (or A and D). Each star caught
is +10 points. Missing a star costs one life; you have 3 lives. The stars fall faster as the
score grows. Game over screen shows the final score, and Space restarts. Include an auto-play
demo mode that moves the ghost by itself so the game can be filmed without input."

## Video plan (16:9, ~40s, ffmpeg, free tools only)
0–5s hook (ONE PROMPT + prompt typing) → 5–16s agent working (terminal) → 16–34s real game
footage (Star Catcher auto-playing, score climbing) → 34–37.5s CTA "come build on make.fun" →
last 2.5s referral end card + ymskz1v2. Brand badge frame 0 → card. Builder adopts or improves.

## Repo (to be created by the builder AFTER opening)
- Dir: /home/hatch/workspace/makefun/post-x-agent-builds-game-20261201/
- Files: LICENSE (MIT, starter), main.ts (rewritten in builder's own words), POST.json
  (placeholder until Tan posts — DO NOT invent a URL), game.html, README.md, STATE.md, DRAFT-POST.txt.
- Public GitHub repo via `gh` (Chiricato). Verify .makefun/freshness.json committed.

## Timeline
- 30/11 ~20:00: prep done, reported to parent. Builder NOT spawned (rule).
- 01/12 ~15:05: spawn builder with BRIEF.md (parent/main agent action).
- 01/12 ~17:00 (est.): video + repo ready; builder reports video path/duration, game, repo/commit.
- 01/12 evening: Tan posts video BY HAND from @chicato_rica (DRAFT-POST.txt), sends post URL back.
- Then: fill POST.json, bundle ( --system-prompt ~/workspace/system/system_prompt.md +
  --parent-session coordinator + fd51573d, nearest first, --no-family, TMPDIR=/home/hatch/tmp,
  verify prompt inside trim first), check, submit ≥1h before 15:00 02/12 deadline.
- DO NOT submit before the post exists. Score check 1h after submit, then hourly.

## Build rounds log (builder fills in)
- **v1** (`clips/star-catcher-v1.mp4`, 40.0s, 1920x1080, 60fps, H.264, 1.806.010 B): hook 10s + terminal 10s + game 20s, end card via press recipe, code ymskz1v2. QA frames viewed: first (badge ✓, title not yet typed), terminal (lines legible), game (score climbing), card-mid (card building, badge gone), last (card complete, ymskz1v2 readable, no badge).
  - **Self-critique v1 (harsh judge):**
    - FIX_NOW: badge covers the "O" of "ONE PROMPT." (title y=130, x=180 overlaps badge box x96–426/y96–224; frame reads "NE PROMPT.").
    - FIX_NOW: badge overlaps the terminal window's title bar (window top y=190 < badge bottom 224 + 24px clear) — traffic lights + "agent — make.fun" hidden.
    - FIX_NOW: first ~1s nearly empty (title types in over 1s; frame 0 is dark + badge only).
    - FIX_IF_FEASIBLE: game footage runs at half speed (Playwright recording throttles rAF; game time 11.7s over 22s wall) — score still climbs 0→60 over the 20s section, honest real footage, kept.
    - ACCEPTED_LIMITATION: prompt wraps "auto- / play" across lines (textwrap); text is still verbatim.
    - Works: end card perfect; card-mid correct; game HUD clear of badge; terminal lines legible; all glyphs (✓ ▸ →) render.
- **v2** (`clips/star-catcher-v2.mp4`, rendering): hook layout moved below the badge (title y=280, full from frame 0; prompt y=470, types 0.5–8.5s; arrow y=940); terminal window moved to y0=280, y1=920. Game clip reused from v1. QA pending on render.
  - **Self-critique v2 (QA frames viewed):** all 3 FIX_NOW items fixed — first frame shows badge + full "ONE PROMPT." clear of it; hook end shows the full prompt verbatim + magenta "→ one game."; terminal title bar (traffic lights + "agent — make.fun") fully clear of the badge; last frame identical to v1 (card complete, ymskz1v2 readable, no badge). New nit found in the v1/v2 game clip: the "IT WORKS" caption at y=60 overlaps the badge's top edge by ~8px (its first letters are clipped by the badge). Also the game section's score climbs slowly (0→60 over 20s) because the Playwright-recorded footage runs at half speed (rAF throttled by CDP screencast).
- **v3** (`clips/star-catcher-v3.mp4`, 40.0s, 1920x1080, 60fps, 2.237.938 B): game footage re-recorded full-speed under Xvfb (headed Chromium 1255 + x11grab 30fps, cursor warped to the corner with a ctypes XWarpPointer helper): SCORE 20 at 5s, 80 at 10s, 160 at 21s — vs 0→60 in v1/v2. Chrome-for-Testing infobar cropped out (game area measured: black strip y0–9, infobar y10–66, canvas x59–1860/y67–1080; crop 1790:1000:65:73, aspect 1.79 vs 1.7778, 0.7% stretch, invisible). Caption moved to y=980 (below the badge, above "AUTO-PLAY DEMO") to fix the v2 clipping nit. Hook + terminal clips reused from v2.
  - **Self-critique v3 (QA frames viewed):** game section now lively (score 0→80 by 10s in, 160 at card time); no cursor, no infobar, badge clear of all HUD; card-mid + last frame correct (code readable, no badge).
    - FIX_NOW: caption + CTA at y=980 collide with the ghost — the text is drawn over the ghost's face for the 3s the caption shows and the last 3.5s the CTA shows (readable thanks to the black border, but sloppy).
    - FIX_IF_FEASIBLE: hook prompt text DIM (150,160,190) is slightly low-contrast on phones — brighten.
    - ACCEPTED_LIMITATION: "auto- / play" wrap; 0.7% crop stretch invisible.
- **v4** (`clips/star-catcher-v4.mp4`, 40.0s, 1920x1080, 60fps, 2.233.777 B): caption + CTA moved to y=250 (below the badge's bottom 224 + 26px, above the playfield where the ghost never goes); prompt text brightened DIM (150,160,190) → (178,188,212); hook/term re-rendered, game re-encoded from the same xvfb2 footage.
  - **Self-critique v4 (QA frames viewed):** caption at y=250 is clear of badge AND ghost (ghost fully visible at the bottom); hook prompt visibly brighter and more legible; CTA ghosts through the card fade at t=38s but resolves by the final frame (inherent to the recipe's blur fade, not a defect); last frame perfect (code readable, no badge).
    - FIX_NOW: game section opens on SCORE 0 for its first ~4s (first catch lands at ~4.5s game time) — a viewer could read it as "the game isn't working" before the score moves.
    - ACCEPTED_LIMITATION: "auto- / play" wrap; 0.7% crop stretch invisible; terminal window has breathing room at the bottom.
- **v5** (`clips/star-catcher-v5.mp4`, 40.0s, 1920x1080, 60fps, 2.208.834 B — DELIVERY CANDIDATE): game clip re-windowed from the same xvfb2 footage — capture t=2–22 instead of t=0–20, so the section opens mid-action (SCORE 10 at 1s in, ghost about to catch a star) and climbs 10 → 90 (10s in) → ~170. Hook + terminal clips reused from v4.
  - **Self-critique v5 (QA frames viewed — first, caption, game, card-mid, last):** first frame badge + full "ONE PROMPT."; caption at y=250 clear of badge and ghost; game lively (score climbing, ghost catching stars, hearts full, no cursor, no infobar); card-mid correct; last frame card complete, ymskz1v2 readable, no badge. **No FIX_NOW items remain.** 5 render rounds done (v1–v5), Rule 54 satisfied.
  - ACCEPTED_LIMITATION (final): "auto- / play" wrap in the hook; 0.7% crop stretch invisible; terminal window breathing room at the bottom; silent (X autoplays muted).

## Status
- Video **star-catcher-v5.mp4** (40,0s, 1920×1080, 60fps, H.264, 2.208.834 B) is the delivery candidate — QA pass on all 5 checkpoints.
- `main.ts` tested locally twice (byte-identical POST.json copy, no warning with `package.json` `{"type":"module"}`).
- Repo committed + pushed: https://github.com/Chiricato/post-x-agent-builds-game-20261201, branch master, HEAD `5e798b2c78206aa3852c9420f6f78f512bcdc94a`. Root commit `d919fed` contains `.makefun/freshness.json` (drand round 34437536) — repo_created_after_open OK. Repo anchor: `makefun anchor d919fed44c96412c1edcaa067eb129b53ff37dbe round 34437536` (session anchor 6da991fa round 34436524 was the kit-dir init; the repo anchor is the one that counts for bundling).
- **NOTE (uncommitted):** this STATE.md's v5 log was written after the push; the committed STATE.md covers v1–v4. The v5 log also lives in the builder's final report.
- **Kit level gap:** kit copy is level 77, site is at level 85 — the coordinator must download a fresh kit (tarball to a file, never `curl | tar`) before bundling/submitting.
- **NOT submitted, NOT posted on X.** Next steps for the parent/Tan: (1) Tan posts the video by hand with DRAFT-POST.txt (play code `makefun-bread-emerald-nomad`, ref ymskz1v2); (2) Tan sends back the post URL; (3) update POST.json with the real URL, commit + push; (4) coordinator bundles (fresh kit, prompt = Tan's 15:15 message) and submits before the 15:00 02/12 deadline.
- **main.ts:** message 1 (header/imports/consts/validatePostJson) + message 2 (copy logic, readFileSync/writeFileSync, no copyFileSync). Local test passed twice: `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts` → "POST.json copied to out/POST.json", `cmp` byte-identical. Added `package.json` (`{"type":"module"}`) to silence Node's MODULE_TYPELESS warning and `.gitignore` (`out/`); `out/` removed before commit. POST.json placeholder `{"url":"https://x.com/<handle>/status/<id>"}` — must be replaced with the real post URL after Tan posts. README.md written.
