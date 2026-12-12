# A wallet for Login.gov

A design concept for holding verified credentials, relationships and statuses in Login.gov, and proving them to anyone you choose.

This is a personal concept by Sahil Lavingia. It is not an official Login.gov or GSA product, website or plan. Every name, record and code shown is a sample, and the codes do not scan.

- The write-up: https://sahil-lavingia.github.io/gsa/
- The clickable prototype: https://sahil-lavingia.github.io/gsa/prototype/

## What is here

- `index.html` and `assets/` are the write-up. Public Sans is used under the SIL Open Font License (`assets/fonts/LICENSE.txt`).
- `expo/` is the prototype, an Expo Router app with motion, sound and haptics.
- `prototype/` is the prototype's web build, committed so GitHub Pages can serve it.

## Running the prototype

```
cd expo
npm install
npx expo start
```

Press `w` for the browser, or open it in Expo Go or a simulator. So far it has only been run in a browser: the iOS and Android builds are untested. The round button at the top right of the wallet switches between two sample people and turns sound and haptics off.

On a short screen, such as a phone browser with its bars showing, inner screens move their title into the top bar so the fullest ones still fit.

After changing the app, run `npm run typecheck` and `npm run export:web` in `expo/` and commit the new `prototype/` with your change. `python3 scripts/check_web.py` taps through the web build and reports errors.

The sounds are synthesized by `expo/scripts/make_sfx.py`. Edit a recipe there and run `npm run sfx` to regenerate them.

## A three-minute demo

1. Open the prototype. The verified card drops in, the seal lands, and the cards rise out of the pocket. To see it again, press the round button and choose "Replay the opening".
2. Press the Verified person card. It shows a current address apart from the one on the ID.
3. Back in the wallet, press Family. One card holds both children. Press Claim on Mia's Trump Account and approve: each agency answers in turn, the seal lands, and the account turns Active.
4. Press Veteran, then "Show a code". The code renews itself; press it to renew it by hand.
5. Press "Add a credential or relationship", then "Let someone act for you". Choose what Alex may do and for how long, and send. End the access from the list, then undo it.
6. Open Activity: everything you just did is logged.
7. Press the round button and switch to Casey Morgan. Press the Common Access Card, show it at a checkpoint, then share the traveler number with an airline.
