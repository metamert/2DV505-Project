# Completed pilot: evidence and Git status

The diary is [iteration-01.md](../iteration-01.md). The pilot has finished:
[comparison](comparison.md), [sources investigated](../reading-list.md),
[exact prompt A](prompts/a.md), [exact prompt B](prompts/b.md), and
[run record](run-record.md). Only the student's actual hours, meetings and personal
reading record remain open in the diary.

## Files and checks

The [baseline](baseline.html) is unchanged. The two revised pages and each
worker's report are in [A](runs/a/revision.html) and [B](runs/b/revision.html).
The [original screenshot](evidence/baseline-pilot-1280x900.png),
[A screenshot](evidence/revision-a-1280x900.png), and
[B screenshot](evidence/revision-b-1280x900.png) are each 1280 × 900. Codex opened
and visually inspected all three. No worker output was manually improved.

[Verification](evidence/verification.md), [content checks](evidence/content-check.json),
[browser records](evidence/render-inspection.json), and
[checksums](evidence/checksums.sha256) support the comparison. The input archives
[A](inputs/condition-a.zip) and [B](inputs/condition-b.zip) each contain only the
original page and their own exact task prompt. The earlier prompt drafts remain
in the preparation commit; current files record the messages actually used.

Repository type-check passed after installing the locked dependencies in this
worktree. The first attempt used dependencies from an older checkout and failed
on missing packages. The successful [type-check output](evidence/type-check.txt)
is retained. No application source or dependency manifest was changed. No complete
application test-suite or accessibility-audit pass is claimed.

## Local Git evidence

Worktree:

```text
/Users/orkunyigit/Documents/repos/myrspoven/aida-research-iteration-01
```

The baseline/preparation commit is
`138e086520e55bbae381630bc92059db80dcad85`, made on
4 December 2026 at 02:24:24 +01:00, before launching the workers. The completed
comparison, revised diary and evidence are the next commit. Use this command to
see both exact IDs and their actual dates after completion:

```bash
git -C /Users/orkunyigit/Documents/repos/myrspoven/aida-research-iteration-01   log -2 --format='%H %cI %s'
```

No author or committer dates were overridden. Only `iteration-01.md`,
`reading-list.md`, and files under `pilot/` were included. The main checkout's
untracked `.claude/`, `Untitled` and `sites/` were left alone.

**Push status: not pushed.** The current repository's only remote points to
Myrspoven's AIDA project on Bitbucket. It has no course remote and this worktree
has no named branch. Fetching the company remote also failed authentication.
The worktree therefore remains detached; no new branch was made from an
unverified cached default branch. The local commits remain attached to this
worktree's HEAD. Do not remove the worktree until the research has been exported.

Missing for course publication: a course-repository URL, authenticated write
access, and a branch in that course repository. None was supplied or configured.
The company remote was not changed and no push to it was attempted.

## Transfer only the research to the course repository

Do not push this worktree's full history to GitHub: its ancestors contain AIDA
company code. When the course repository is available, export these two research
commits as patches and apply them in its own worktree. This carries the research
changes and their real author dates, without importing company history. Applying
patches creates new commit IDs and real new committer dates; do not override them.

From a terminal, this creates the two patch files in a new temporary directory:

```bash
research='/Users/orkunyigit/Documents/repos/myrspoven/aida-research-iteration-01'
patch_dir=$(mktemp -d /tmp/2dv505-research-patches.XXXXXX)
git -C "$research" format-patch   3db0e87b538b3e36cca34e3865fb4ba42d36b1de..HEAD   --output-directory "$patch_dir" -- iteration-01.md reading-list.md pilot/
printf 'Research patches: %s\n' "$patch_dir"
```

Apply these patches with `git am` in the course repository's working branch,
resolve any existing-file conflicts without overwriting earlier course work, and
push using its course remote. The destination commands cannot be made specific
until the course repository and branch are known. The preparation commit contains
the earlier manual plan; the second commit supersedes it with the executed method
and completed results.
