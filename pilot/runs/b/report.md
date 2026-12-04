# Revision report

Created `revision.html` as one locally usable HTML file with embedded CSS. Replaced the three film cards with a semantic timetable: one row per film, with time, title and synopsis, and hall. Added scoped column and row headers and a programme caption. Used a warm paper background, serif headings, restrained rust accents and ruled rows to evoke a local festival programme. Kept the ticket information together below the timetable.

Checks: compared visible baseline text against the revision using Python's HTML parser; all original wording remains, including film titles, synopses, times, halls, prices, student-ID eligibility, booking restrictions, festival date, venue and fictional-event notice. Screening datetime attributes match. Confirmed exactly three film rows, scoped headers, valid local anchor targets, and no scripts or external-resource elements, CSS imports or asset URLs. The baseline was not modified.

Responsive CSS provides a constrained desktop layout and narrower spacing, typography and stacked ticket information below 600px. Links remain native keyboard-accessible anchors with visible focus styling. Layout was reviewed in source for 1280 × 900 and narrow screens; no browser rendering or visual viewport testing was performed, so actual wrapping and rendered dimensions remain unverified. No screenings, ticket offers or booking functions were added.
