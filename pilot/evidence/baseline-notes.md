# Baseline inspection

Codex opened the actual [baseline page](../baseline.html) in headless Google Chrome
and visually inspected the saved [screenshot](baseline-1280x900.png) on
4 December 2026. Image and viewport: 1280 × 900, scale 1, default 100% zoom, top
of page. See [capture metadata](capture.json) for browser version and hashes.
The student has not yet confirmed these observations.

1. The large, bold “Stories worth sharing.” heading sits in the centre above the
   programme. It is visibly larger than the film titles and section headings.
2. The programme has exactly three white, rounded cards in one row. Each shows
   a time and hall above a bold film title, with a short description below it.
3. The page uses a light-grey background and purple accents. A wide pale-purple
   ticket panel below the cards shows the prices and buying conditions. All three
   films and the full ticket information are visible in this screenshot.

HTML cross-check: three `article.film-card` elements, with the three required
time/title/hall associations. Navigation points to existing programme and ticket
sections. The screenshot agrees with the content checklist in the
[comparison table](../comparison.md).

These are descriptions of this constructed page, not evidence that AI-generated
pages in general look this way. The baseline was deliberately built from the
saved brief, including its card layout and colours; it is not an independently
sampled example of Codex's default design behaviour.

The baseline is frozen with SHA-256:

```text
b51427fb84443ddd2cd22c7c0ec68c8212b13cd3a5b11403e3dd96ca27b2bd0a
```

No revision was made after capture. If a replacement baseline is needed, retain
this evidence and use a new version, not an overwrite.

## Capture procedure

Chrome used a fresh temporary profile, `--headless=new`,
`--disable-background-networking`, `--disable-extensions`,
`--force-device-scale-factor=1`, `--window-size=1280,900` and `--hide-scrollbars`,
with a `file://` URL for the HTML. The image is a viewport screenshot, not a
full-page screenshot. Chrome emitted display-link warnings in headless mode but
exited successfully and wrote the image, whose dimensions were checked.

For later revisions, use the same Chrome version and flags. In a macOS terminal,
from a folder containing `revision.html`, this saves a new image (do not run it
until a revision exists):

```bash
capture_profile=$(mktemp -d /tmp/2dv505-revision-chrome.XXXXXX)
test ! -e revision-1280x900.png && \
'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' \
  --headless=new --disable-gpu --no-first-run --no-default-browser-check \
  --disable-background-networking --disable-extensions \
  --user-data-dir="$capture_profile" --force-device-scale-factor=1 \
  --window-size=1280,900 --hide-scrollbars \
  --screenshot="$PWD/revision-1280x900.png" "file://$PWD/revision.html"
```

Inspect the saved image and record its actual dimensions. Also scroll through the
complete revision and inspect its HTML: a screenshot alone cannot prove that all
content was preserved. If the browser version changes, record that deviation and
capture an additional, separately named baseline reference with the same version.
