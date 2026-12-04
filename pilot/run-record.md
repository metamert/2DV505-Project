# Completed run record

Both runs took place on 4 December 2026, after the baseline/preparation commit.
The [execution record](evidence/execution.json) records the dispatch and completion
observation timestamps in UTC. These are coordinator observations, not exact
worker start/finish times or student working hours.

| Setting / outcome | A | B |
| --- | --- | --- |
| Worker | `/root/pilot_revision_a` | `/root/pilot_revision_b` |
| Launch | Fresh worker, `fork_turns="none"` | Fresh worker, `fork_turns="none"` |
| Order | Dispatched first; execution overlapped B | Dispatched second; execution overlapped A |
| Model and reasoning effort | Inherited from parent; no override | Same inherited settings; no override |
| Exact deployment ID / temperature / seed | Not exposed | Not exposed |
| Research inputs | Own exact prompt and own baseline copy | Own exact prompt and own baseline copy |
| Baseline identity before and after | Matches frozen original | Matches frozen original |
| Generations / follow-up design requests | One / zero | One / zero |
| Outcome | Revision and worker report produced | Revision and worker report produced |
| Worker checks | Static content and markup checks | Static content and markup checks |
| Coordinator checks | Chrome screenshot, HTML/CSS, DOM content, hashes | Same checks |
| Content preservation | All required film and ticket details preserved | All required film and ticket details preserved |
| Viewport / scale / zoom / scroll | 1280 × 900 / 1 / 100% / top | Same |
| Full document height | 900px | About 962px |
| Browser page errors / external requests | None observed | None observed |
| Design intervention / retry | None | None |

Sources: [A input](runs/a/baseline.html), [A prompt](runs/a/prompt.md),
[A output](runs/a/revision.html), [A report](runs/a/report.md);
[B input](runs/b/baseline.html), [B prompt](runs/b/prompt.md),
[B output](runs/b/revision.html), [B report](runs/b/report.md).

Screenshots: [original](evidence/baseline-pilot-1280x900.png),
[A](evidence/revision-a-1280x900.png), [B](evidence/revision-b-1280x900.png).
[Browser metadata](evidence/render-inspection.json) and
[content checks](evidence/content-check.json) support the entries above.

Both prompts and baselines were separate worker inputs. The workers did not
inherit this conversation. Shared filesystem access was not technically blocked,
so this does not establish the stronger isolation promised by separate clean VMs.
No raw worker transcript export was available through the collaboration tool;
the exact task messages, worker reports, outputs and completion observations are
retained. Do not treat reports of static checks as browser observations.
