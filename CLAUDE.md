# Working in this repo

This repo is a static page (`index.html`) with its images, textures and fonts under `assets/`, and a clickable prototype of the same concept. It is a personal design concept, not an official Login.gov or GSA product. Keep the "Concept, sample data" mark on every screen image.

## The Expo prototype

- `expo/` is the app (Expo Router, routes in `expo/src/app/`). `prototype/` is its web build, committed so GitHub Pages serves it at `/gsa/prototype/`.
- After changing anything in `expo/`, run `npm run typecheck` and `npm run export:web` there, and commit the new `prototype/` with it. Then run `python3 scripts/check_web.py`: it taps through the web build as both sample people and fails on a console error or a failed request.
- The app keeps the "Concept, sample data" mark on every screen. Do not add fields that ask for real personal details such as a Social Security number, a password or a sign-in code.
- Use only sample names and records. The sample people, their cards and their records are in `expo/src/data.ts`.

### How the app is put together

- Every screen is a `Screen` (`expo/src/components/screen.tsx`). It draws the denim interior, the concept mark, the top bar and the pocket. It also handles short screens: under 800 points of usable height, an inner screen moves its title into the bar and its hint line into the scrolling content. Look at a new screen at 390 by 664, the size of a phone browser, as well as at 390 by 844.
- Anything you can press is a `Tap` or a `Button` (`motion.tsx`, `glass.tsx`), not a bare `Pressable`, so it gives under the finger and answers with a sound and a haptic.
- Springs, sounds and haptics come from `expo/src/feel/`. Use a `SPRING` preset and `feel(sound, haptic)` rather than new numbers. The Account screen has a switch for sound and one for haptics, and `feel` obeys them.
- Animate with Reanimated shared values. Leave out `entering` and `exiting` layout animations: they cannot be stepped with a fake clock, which is how the motion is filmed and checked.
- The sounds are synthesized by `expo/scripts/make_sfx.py` (`npm run sfx`). Change a recipe there instead of editing a WAV by hand.
- `asyncRoutes` is off in `app.json`. With it on, the web build fetches each screen's code on the first visit and shows a blank frame in the middle of the move.
- Textures go through `Texture` (`texture.tsx`, `texture.web.tsx`). On the web, an image background set to repeat draws its tile once and stops.

## Pull requests

Any PR that changes how a screen or the page looks puts before and after screenshots in the PR description itself, not only in the diff.

- Show each changed screen as a pair: before on the left, after on the right.
- Mark screens that did not exist before as new, and show them alone.
- Use images already in the repo, pinned to a commit so they never change:
  `https://raw.githubusercontent.com/sahil-lavingia/gsa/<full commit SHA>/assets/screens/<name>.webp`.
  Before uses the base commit, after uses a commit on the PR branch.
- Put them in an HTML table with `width="260"` on each image so two fit side by side.
- If a later push changes a screen again, update the after image in the description.
- Pictures made only for the PR, such as a crop of the page, go under `.github/pr/<PR number>/` and are pinned the same way.
- A still cannot show motion. A PR that changes how something moves also shows a short clip of that moment, as a GIF under `.github/pr/<PR number>/`.
