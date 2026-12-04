# Completed pilot verification

Checked by Codex on 4 December 2026 after both workers completed. These checks
support the observations; they do not measure aesthetic quality.

| Check | Result |
| --- | --- |
| Diary and research Markdown links | PASS: 68 local links resolve across 15 Markdown files. |
| Original baseline and brief | PASS: byte-identical to preparation commit 138e0865. |
| Worker baseline copies | PASS: both match the original SHA-256. |
| Prompts | PASS: exact current user feedback; common text identical except working-directory paths. |
| Input ZIPs | PASS: two files each, baseline.html and the corresponding prompt.md only. |
| Worker output integrity | PASS: current HTML hashes match the completion record; coordinator did not edit either design. |
| Screenshots | PASS: all three current comparison screenshots exist and are exactly 1280 × 900. |
| Visual inspection | Completed: coordinator opened all three saved Chrome screenshots. |
| Film content | PASS: all times, titles, halls and synopses preserved in their correct screening containers. |
| Tickets and event details | PASS: every recorded ticket clause, date, venue and fictional-event notice preserved. |
| Below-viewport content | B's footer is below the first 900px; preserved in HTML and rendered DOM. B document height is about 962px. |
| Browser errors / external requests | None observed for any page. |
| Independent workers | Separate fresh contexts with inherited equal settings; shared filesystem, not OS-isolated VMs. |
| Model metadata | Exact deployment ID, temperature and seed not exposed; no model or reasoning override on either launch. |
| Repetition and interventions | One run per condition; no design follow-up or post-generation edits. |
| Source verification | Original Anthropic and MDPI pages, ACL record and Design2Code PDF opened and checked. Student reading not claimed. |
| Repository type-check | PASS after frozen-lockfile dependency installation; successful output saved in type-check.txt. |
| Git publication | Baseline committed before workers; completed evidence prepared as a separate local commit. Not pushed: no course remote/branch configured. |

Baseline SHA-256:

```text
b51427fb84443ddd2cd22c7c0ec68c8212b13cd3a5b11403e3dd96ca27b2bd0a
```

The first type-check attempt reused dependencies from an older checkout and failed
on missing modules. Installing this worktree's locked dependencies resolved that;
`pnpm type-check` then exited successfully. No application source changes were
made. No full application test suite, narrow-screen visual test, keyboard audit
or visitor study is claimed.

Checksums cover the diary, source notes, prompts, inputs, outputs, screenshots,
metadata and method documents. This report and the checksum manifest itself are
excluded to avoid circular hashes. Recheck after future edits.
