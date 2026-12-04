# Completed pilot comparison

Codex generated one revision per condition and inspected the original and both
revisions in Chrome at 1280 × 900 on 4 December 2026. The coordinator did not edit
either worker's output. These are observations of the saved pages, not visitor
ratings.

| Check | Original | General feedback A | Specific feedback B |
| --- | --- | --- | --- |
| Screenings | Three white rounded cards side by side. | Three chronological rows separated by rules. Time and hall sit on the left; title and synopsis sit on the right. Still three HTML articles, without table headers. | A timetable with Time, Film and Hall headers and three film rows. Each synopsis sits below its title in the Film cell. HTML uses a table, column headers and row headers. |
| Most prominent text | “Stories worth sharing.” is a centred 56px Arial heading. | The festival name becomes a two-line Georgia heading at 81.92px. The ochre date panel also draws attention: “14” is 94px, the largest individual text. The original slogan remains as a smaller italic line. | “Stories worth sharing.” remains the main heading, now left-aligned in 64px Georgia. |
| Fonts | Arial throughout, with Helvetica/sans-serif fallbacks. | Georgia headings and film titles; Arial remains for body text. | Georgia headings and film titles; Arial remains for body text. |
| Colours | Grey background `#f5f5f8`, dark text `#242333`, white cards, purple button `#6d4aff`, pale-purple tickets. | Cream background `#f3efdf`, dark-green text `#233e32`, ochre date panel `#e6b64e`, pale-green tickets. | Cream background `#f5f0e5`, dark text `#242d27`, rust accents `#953821`, pale-green tickets. The table header has a dark background. |
| Film and ticket details | All original details present. | All preserved, including associations between each time, title and hall. Prices are stacked in a ticket sidebar. | All preserved, including associations between each time, title and hall. Ticket text remains in a panel below the timetable. |
| Explicit request followed | Construction followed the saved baseline brief; no revision feedback yet. | Kept the film and ticket information, as requested. “Local programme feel” is an aim, not an objectively verified result. | Replaced the cards with the requested timetable: one row per film, showing time, title and hall. Kept the film and ticket information. |
| Codex's own choice | The original brief and visual styling were supplied by Codex during preparation. | The row layout was not explicitly requested. Neither were the large festival name, date panel, serif type or ticket sidebar. | The serif type, cream/rust palette, dark table header and programme caption were not explicitly requested. |
| At 1280 × 900 | Programme, tickets and footer fit in the viewport. | Programme, ticket sidebar and footer fit in the viewport. | The ticket wording is visible near the bottom, but the panel's bottom edge and the footer extend below the viewport. Document height is about 962px. Nothing was removed to make the screenshot fit. |

## Information preservation

The rendered DOM was checked as well as the HTML. Each screening's four items
were checked together within its own article or table row, not just searched
somewhere on the page. Whitespace was normalised. Display case was ignored only
for event details because A capitalises its date with CSS.

| Required detail | Original | A | B |
| --- | --- | --- | --- |
| 14:00 — The Lake at Dawn — Hall 1 | Present | Preserved | Preserved |
| 16:30 — Between the Pines — Hall 2 | Present | Preserved | Preserved |
| 19:00 — After the Last Bus — Hall 1 | Present | Preserved | Preserved |
| Each film's original synopsis, with the correct film | Present | Preserved | Preserved |
| Single screening: 90 SEK | Present | Preserved | Preserved |
| Day pass: 220 SEK | Present | Preserved | Preserved |
| Student day pass: 150 SEK with valid student ID | Present | Preserved | Preserved |
| Buy tickets at the venue from 13:00 on the day | Present | Preserved | Preserved |
| Subject to availability; no online booking | Present | Preserved | Preserved |
| Saturday 14 November 2026; Växjö Community Cinema | Present | Preserved | Preserved |
| Fictional-event notice; no real tickets sold | Present | Preserved | Preserved in HTML/DOM; below the first screenshot |

The existing baseline was reused. The fallback films named in the later request
(Still Water, Last Bus Home and After Sundown) were not substituted into it.

## Evidence

- Original: [HTML](baseline.html), [screenshot](evidence/baseline-pilot-1280x900.png).
- A: [exact prompt](prompts/a.md), [HTML](runs/a/revision.html),
  [screenshot](evidence/revision-a-1280x900.png), [worker report](runs/a/report.md).
- B: [exact prompt](prompts/b.md), [HTML](runs/b/revision.html),
  [screenshot](evidence/revision-b-1280x900.png), [worker report](runs/b/report.md).
- [Rendered text, computed styles and element positions](evidence/render-inspection.json),
  [item-by-item content checks](evidence/content-check.json),
  [run record](run-record.md).

The 94px date size in A comes from `.date-panel .date-number` in its CSS; heading
sizes and the footer position come from browser-computed styles and geometry.
All three screenshots were opened and visually inspected. The workers' reports
say they did not use a browser; browser inspection was done afterwards by the
coordinator.

## What this comparison shows

A chose a schedule-like arrangement even without an explicit timetable request.
B followed the requested row-and-column structure. Both also chose serif headings
and warmer colours without being told which fonts or colours to use. The feedback
left room for design choices in both conditions.

This supports a narrow finding: these two runs responded differently to the two
messages, and B followed its explicit structural instruction. It does not show
that specific feedback always works better, that either design feels more local,
or that visitors would prefer it. The specific prompt adds a layout requirement
and more words, so this does not isolate wording specificity alone.

There was one run per condition, one constructed baseline, one coordinator's
visual assessment and no visitor study. Workers had separate fresh contexts but
shared a host filesystem; the method did not enforce OS-level read isolation.
Both inherited the same model and reasoning settings, but an exact model build,
seed and temperature were not exposed. Repetition and an agreed assessment
method are needed before broader conclusions.
