# Working in this repo

This repo is a single static page (`index.html`) with its images, textures and fonts under `assets/`. It is a personal design concept, not an official Login.gov or GSA product. Keep the "Concept, sample data" mark on every screen image.

## Pull requests

Any PR that changes how a screen or the page looks puts before and after screenshots in the PR description itself, not only in the diff.

- Show each changed screen as a pair: before on the left, after on the right.
- Mark screens that did not exist before as new, and show them alone.
- Use images already in the repo, pinned to a commit so they never change:
  `https://raw.githubusercontent.com/sahil-lavingia/gsa/<full commit SHA>/assets/screens/<name>.webp`.
  Before uses the base commit, after uses a commit on the PR branch.
- Put them in an HTML table with `width="260"` on each image so two fit side by side.
- If a later push changes a screen again, update the after image in the description.
