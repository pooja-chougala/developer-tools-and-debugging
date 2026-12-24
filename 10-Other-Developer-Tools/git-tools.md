# Git tools

Git is a distributed version-control system. Git hosting sites add pull requests, reviews, issues, and repository browsing.

## Purpose

- Track source history.
- Isolate work in branches.
- Review changes.
- Collaborate through pull requests or patches.

## Useful commands

```bash
git status
git branch
git switch -c learning/devtools
git diff
git diff --staged
git add <file>
git commit -m "Describe the change"
git log --oneline --decorate
git show <commit>
git blame <file>
git stash push -m "Temporary work"
git stash pop
```

## Practical steps

1. Check repository status.
2. Create a branch.
3. Edit documentation.
4. Review `git diff`.
5. Stage and inspect `git diff --staged`.
6. Commit with a clear message.
7. Use `git log` and `git blame` to inspect history.

VS Code's Source Control view and Git Graph/other Git extensions can provide visual workflows. Git hosting's diff and blame features are useful for review.

**My finding:** `[branch, diff reviewed, commit/hash, history/blame observation.]`
