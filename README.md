# Star Catcher — one prompt, one game

A 40-second video for the make.fun bounty
"Post-X — the agent builds a game from one prompt".

## The video

One prompt, typed out on screen, turns into a real, playable browser
game: **Star Catcher**. A cute ghost slides along the bottom of the screen
catching falling stars with the arrow keys (or A and D). Each star is
+10 points, a missed star costs one of 3 lives, the stars fall faster as
the score grows, and the game-over screen shows the final score while
Space restarts. An auto-play demo mode moves the ghost by itself, so the
game can be filmed without input.

The video is 40 seconds, 1920×1080, 60 fps, silent (X autoplays muted):
a 10-second hook (the prompt, verbatim), 10 seconds of the agent building
it in a terminal, 20 seconds of real gameplay, and the make.fun referral
end card (code `ymskz1v2`) for the last 2.5 seconds.

## The game

`game.html` — a single self-contained HTML file, no dependencies. Open
it in any browser; add `?demo=1` for auto-play.

## The entry program

`main.ts` reads `POST.json` from the repository and writes the same bytes
into the output directory, so the grader can read the X post's address
from there. It does nothing else: standard library only, Node 22, no
network, no wall clock, and it never removes the output directory.

`POST.json` currently holds a placeholder URL. It is replaced with the
real X post URL after the video is posted.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
