"""Taps through the web build of the prototype as both sample people and reports anything that went wrong.

It serves ../prototype under /gsa/prototype/ (the address GitHub Pages uses), opens it in a headless browser at
phone size, drags the cards about, walks every flow, and prints the sounds each step started. It exits with an
error if the page logged a console error, a request failed, or a card did not end up where it should.

    npm run export:web
    pip install playwright && playwright install chromium
    python3 scripts/check_web.py [--shots DIR]

Pass --shots to keep a picture of each screen.
"""
import argparse
import os
import subprocess
import sys
import tempfile
import time

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
BUILD = os.path.normpath(os.path.join(HERE, "..", "..", "prototype"))
PORT = 8766
URL = f"http://127.0.0.1:{PORT}/gsa/prototype/"

# Names each decoded sound after the file it came from, and logs every time one is started.
SOUND_SPY = r"""
(() => {
  const from = new WeakMap();
  const ab = Response.prototype.arrayBuffer;
  Response.prototype.arrayBuffer = function () { const url = this.url; return ab.call(this).then((b) => { from.set(b, url); return b; }); };
  const proto = window.OfflineAudioContext && OfflineAudioContext.prototype;
  if (proto) {
    const decode = proto.decodeAudioData;
    proto.decodeAudioData = function (data, ...rest) {
      const url = from.get(data) || '';
      return decode.call(this, data, ...rest).then((buf) => { buf.__name = (url.split('/').pop() || '').split('.')[0]; return buf; });
    };
  }
  window.__sfx = [];
  const start = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (...a) { window.__sfx.push((this.buffer && this.buffer.__name) || '?'); return start.apply(this, a); };
})();
"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--shots", help="folder to save a picture of each screen in")
    args = parser.parse_args()
    if not os.path.exists(os.path.join(BUILD, "index.html")):
        sys.exit(f"No web build at {BUILD}. Run `npm run export:web` first.")
    if args.shots:
        os.makedirs(args.shots, exist_ok=True)

    root = tempfile.mkdtemp(prefix="wallet-")
    os.makedirs(os.path.join(root, "gsa"))
    os.symlink(BUILD, os.path.join(root, "gsa", "prototype"))
    server = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1", "--directory", root], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    errors, failed = [], []
    try:
        with sync_playwright() as pw:
            # Chromium will not start sandboxed as root, which is how most containers run.
            browser = pw.chromium.launch(args=["--no-sandbox"] if os.geteuid() == 0 else [])
            page = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2).new_page()
            page.on("console", lambda m: m.type == "error" and errors.append(m.text[:240]))
            page.on("pageerror", lambda e: errors.append("uncaught: " + str(e)[:240]))
            page.on("response", lambda r: r.status >= 400 and failed.append((r.status, r.url)))
            page.add_init_script(SOUND_SPY)
            count = [0]

            def visible(locator):
                return locator.locator("visible=true").last

            def tap(text, wait=700):
                visible(page.get_by_text(text, exact=True)).click()
                page.wait_for_timeout(wait)

            def tap_label(label, wait=700, card=False, exact=False):
                # A tucked card is mostly hidden behind the cards in front, so tap the strip that shows.
                visible(page.get_by_label(label, exact=exact)).click(position={"x": 90, "y": 18} if card else None)
                page.wait_for_timeout(wait)

            def see(text):
                visible(page.get_by_text(text, exact=False)).wait_for(timeout=8000)

            def step(name, settle=0):
                if settle:
                    page.wait_for_timeout(settle)
                sounds = page.evaluate("window.__sfx.splice(0)")
                print(f"{name:34s} {', '.join(sounds) or '-'}")
                if args.shots:
                    count[0] += 1
                    page.screenshot(path=os.path.join(args.shots, f"{count[0]:02d}-{name.replace(' ', '-')}.png"))

            CARDS = {
                "passport": "U.S. Passport, Department of State",
                "license": "Driver’s license, State DMV",
                "family": "Family, 2 children",
                "veteran": "Veteran, Department of Veterans Affairs",
                "employee": "Federal employee, Internal Revenue Service",
            }

            def box(label):
                return visible(page.get_by_label(label, exact=False)).bounding_box()

            def order():
                tops = {name: box(label)["y"] for name, label in CARDS.items()}
                return [name for name, _ in sorted(tops.items(), key=lambda item: item[1])]

            def drag(label, dx, dy, steps=14):
                # Press on the strip that shows, move the way a finger would, then let go and wait for it to settle.
                b = box(label)
                x, y = b["x"] + 90, b["y"] + 16
                page.mouse.move(x, y)
                page.mouse.down()
                page.wait_for_timeout(120)
                for i in range(1, steps + 1):
                    page.mouse.move(x + dx * i / steps, y + dy * i / steps)
                    page.wait_for_timeout(30)
                page.wait_for_timeout(250)
                page.mouse.up()
                page.wait_for_timeout(1000)

            def expect(what, got, want):
                if got != want:
                    errors.append(f"{what}: expected {want}, got {got}")

            page.goto(URL)
            see("Verified person"); step("wallet opens", 2200)

            # The cards can be picked up and moved.
            start = order()
            drag(CARDS["family"], 12, 100); step("Family carried down")
            expect("after carrying Family down", order(), ["passport", "license", "veteran", "family", "employee"])
            drag(CARDS["family"], -8, -60); step("Family carried back")
            expect("after carrying Family back", order(), start)
            drag(CARDS["license"], 6, -150); step("a card with no screen carried up")
            expect("after carrying the license up", order(), ["license", "passport", "family", "veteran", "employee"])
            expect("the license has no screen to open", page.url.rstrip("/").endswith("/prototype"), True)
            drag(CARDS["license"], 0, 60); step("and put back")
            expect("after putting the license back", order(), start)
            drag(CARDS["veteran"], 16, -330, steps=20); see("They will see"); step("Veteran carried out of the pocket", 600)
            tap_label("Back"); step("back, and it goes home", 700)
            expect("after carrying Veteran out and coming back", order(), start)

            # The big card leans under a finger. Leaning it is not a press.
            c = box("Verified person. Open the details")
            page.mouse.move(c["x"] + c["width"] * 0.8, c["y"] + c["height"] * 0.3)
            page.mouse.down()
            for i in range(1, 9):
                page.mouse.move(c["x"] + c["width"] * (0.8 - 0.07 * i), c["y"] + c["height"] * (0.3 + 0.05 * i))
                page.wait_for_timeout(30)
            page.mouse.up()
            page.wait_for_timeout(600)
            expect("leaning the big card does not open it", page.url.rstrip("/").endswith("/prototype"), True)
            step("big card leaned")
            tap_label("Verified person. Open the details"); see("matches Social Security"); step("verified person", 900)
            tap_label("Back")
            tap_label("Family, 2 children", card=True); see("One card for all your children"); step("family", 900)
            tap("Claim"); see("Treasury asks who you are"); step("claim request", 600)
            tap_label("Share Your identity"); tap("Approve and claim"); step("approve while blocked")
            tap_label("Share Your identity"); tap("Approve and claim", wait=3200); see("Add a child"); step("claim approved", 900)
            tap_label("Back")
            tap_label("Veteran, Department of Veterans Affairs", card=True); see("They will see"); step("veteran", 900)
            tap("Show a code"); see("Any phone camera"); tap_label("Sample code"); step("code, renewed by hand", 500)
            tap("Done"); tap_label("Back")
            tap_label("Federal employee, Internal Revenue Service", card=True); see("Checked with your agency"); step("federal employee", 900)
            tap_label("Back")
            tap("Add a credential or relationship"); see("Who acts for you"); step("delegates, empty", 600)
            tap("Let someone act for you"); see("For how long"); tap("Morgan Lee"); tap("Alex Rivera"); tap("90 days"); step("delegate form")
            tap("Ask Alex to accept"); see("What happens next"); step("delegate sent", 1600)
            tap("Done"); see("Who acts for you"); step("delegates, one", 500)
            tap("End"); see("Access ended for Alex"); step("access ended", 300)
            tap("Undo"); see("Alex Rivera"); step("undone", 500)
            tap_label("Back")
            tap("Share"); step("share tab", 500)
            tap("Activity"); step("activity tab", 500)
            tap("Wallet")
            tap_label("Account and settings"); see("Viewing as"); tap("Casey Morgan"); step("account, Casey chosen", 400)
            tap_label("Close"); see("Verified person"); step("Casey's wallet", 2200)
            tap_label("Common Access Card, Department of Defense", card=True); see("At a checkpoint they will see"); step("CAC", 900)
            tap("Show at a checkpoint"); see("Any phone camera"); step("CAC code", 500)
            tap("Done")
            tap("Share your traveler number"); see("Known Traveler Number"); step("airline request", 600)
            tap("Approve and share", wait=3200); see("Traveler number shared"); step("airline approved", 600)
            browser.close()
    finally:
        server.terminate()
        server.wait(timeout=5)

    print("\nerrors:", errors or "none")
    print("failed requests:", failed or "none")
    if errors or failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
