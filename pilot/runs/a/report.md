# Revision report

Created `revision.html` as one self-contained HTML page with embedded CSS. Left `baseline.html` unchanged.

Changed the presentation to resemble a printed local festival programme: warm paper background, dark green type, a serif festival masthead, an ochre date panel, chronological screening rows, and a separate ticket panel. Added responsive layouts at 800px and 540px, visible keyboard focus styles, and basic print styling. All links remain local page anchors.

Checked the baseline and revision with Python's HTML parser and text assertions. All three films retain their exact titles, times, halls, and synopses. The festival date, venue, ticket prices, student-ID requirement, booking information, availability condition, and fictional-event notice are preserved. Confirmed three screening articles, unchanged machine-readable screening times, valid fragment-link targets, and no JavaScript, external assets, imports, or network URLs.

Limitations: checks were static. The page was not opened in a browser, so its appearance at 1280 × 900 and narrow viewport sizes, keyboard interaction, and print output were not visually verified. The CSS provides responsive layouts for these screen sizes without fixed page widths or heights.
