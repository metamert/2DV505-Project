# Method actually used

The earlier manual VM plan was superseded by the user's request to complete the
pilot with independent workers where available. Its original text is retained
in preparation commit `138e086520e55bbae381630bc92059db80dcad85`.

1. Reused the existing baseline and brief from the research worktree. Confirmed
   three film cards and recorded the unchanged SHA-256. Committed the preparation
   before launching either worker.
2. Copied the baseline byte-for-byte into `runs/a/` and `runs/b/`. Saved the exact
   task messages in [A](prompts/a.md) and [B](prompts/b.md), with a copy beside each
   worker's baseline. The B wording is the wording in the user's latest request.
3. Launched two Codex workers with `fork_turns="none"`. Both inherited the same
   parent model and reasoning effort; neither call supplied an override. The
   workers received no parent conversation. Each task message identified only its
   own baseline and instructed it to read no other research or agent material.
4. Each worker produced one `revision.html` and a `report.md`. No coordinator
   design follow-up, alternative generation or retry was sent. The coordinator
   left both returned HTML files unchanged.
5. After both workers finished, the coordinator opened all three pages in Chrome
   using [the capture script](capture.mjs). Each used a fresh context, 1280 × 900,
   scale 1, default zoom 100%, light scheme and scroll position (0, 0). The script
   saved viewport screenshots and computed text/style/geometry records. The
   coordinator then opened and inspected all three screenshots.
6. Checked all film associations, synopses and ticket clauses in the rendered
   DOM and inspected the HTML/CSS. Filled the comparison and diary from those
   observations. Rechecked baseline identity and local evidence links.

## Control and limits

The messages have the same coding constraints and deliverables. Differences are
only the feedback paragraph and the working-directory path (`a` versus `b`). Both
workers started with the same baseline. The input ZIPs contain only that baseline
and the exact condition prompt; they are an evidence package, not the mechanism
used to launch the workers.

This was context isolation, not two virtual machines. The workers shared the host
filesystem and were instructed to stay within their own input/output paths. The
coordinator saw both conditions but did not generate or edit their designs.
Unexposed sampling parameters were not invented. The tool guarantees inherited
model/effort settings; its response does not provide an exact deployment ID.

The task directories and instructions are preserved verbatim for audit. Absolute
paths will need remapping on another machine; record such a change in a repeat.
Do not overwrite these runs or their screenshots when repeating the pilot.

## Reproducing the browser inspection

The [inspection record](evidence/render-inspection.json) records the actual Chrome
and Playwright versions. The capture script accepts the location of a temporary
runtime containing `node_modules/playwright-core`; it does not depend on the AIDA
server. The command used was:

```bash
node pilot/capture.mjs /tmp/2dv505-browser-runtime.N5lDKY
```

The temporary runtime is machine-local. The script refuses to overwrite the
three saved screenshots. Preserve them and use new output names for another
capture. See [the run record](run-record.md) for the actual inputs and outcomes.
