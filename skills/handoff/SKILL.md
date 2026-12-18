---
name: handoff
description: "Write a handoff document so a fresh session can carry on the current work without this conversation: what was done and proven, what was decided and why, what failed, and the next step. Use when the user asks for a handoff, to continue in a new session, to hand the work to another agent, or says the context is getting full."
argument-hint: "[what the next session will do]"
---

# Handoff

A fresh session starts with none of this conversation. Write down what it can't get anywhere else, point at what it can, and tell the user how to start it.

## Where it goes

- **The conversation belongs to a work item** (one from `~/.fstack/work/index.md` was resumed, created or named): `~/.fstack/work/<slug>/handoffs/<yyyy-mm-dd-hhmm>-<short-name>.md`. `status` reads the newest one when it resumes the work item.
- **Otherwise:** `~/.fstack/handoffs/<checkout>/<yyyy-mm-dd-hhmm>-<short-name>.md`, where `<checkout>` is the folder name of the repo the work is in, or `misc` if there is none.

Never in a repo checkout or a worktree: it would sit there as an uncommitted file. Never in the OS temp folder: it gets cleared.

## What goes in

Start with the date and time (local, with its UTC offset), then this line: "Everything below was true when written. Check branches, worktrees, PRs and files before acting on any of it."

Then, leaving out any section with nothing to say:

1. **Goal:** what the work is for, in a sentence or two. If the user passed an argument, it is what the next session will do: say so, and leave out what that session won't need.
2. **Where things are:** repo, branch, worktree path, open PR, and whether there are uncommitted or unpushed changes (run `git status -sb` in each worktree to find out, don't recall it; a branch with no upstream has never been pushed).
3. **Done and proven:** each finished change with the evidence: the command run and its result, or the evidence file.
4. **Believed but not checked:** anything inferred, assumed or half-tested, kept apart from the list above.
5. **Decisions:** what was decided, by whom, and why, including what the user corrected or asked for in chat.
6. **Tried and failed:** approaches that didn't work and why, so the next session doesn't repeat them.
7. **Open questions:** anything waiting on the user, with the options and the recommendation.
8. **Next step:** the single next action, specific enough to start on without asking.
9. **Skills to use:** which skills the next session should load (for a work item, usually `/fstack:status <slug>`, which resumes it).

Reference, don't copy: a work item's `brief.md`, slices and evidence, specs, ADRs, commits, PRs and issues go in by path or URL. Under a work item, also add any decision or correction that `notes.md` lacks to `notes.md`, since that is where later steps look for it; the handoff then points at it.

Leave out secrets (keys, tokens, passwords, connection strings) and personal details the next session doesn't need. Name where a secret lives, never its value.

Write for an agent that knows the repo but not the conversation: full sentences, the user's names for things, no labels made up during the session.

## Finish

Tell the user the file's full path and give them the line to start the next session with, ready to paste:

```
Read <full path to the handoff> and carry on from its next step.
```

For a work item, `/fstack:status <slug>` does the same and also reads the rest of the work item.

## Talking to the user

Every message has the same shape, in this order, every time:

1. **The answer:** what the user just asked, or what happened, leading with the point.
2. **Details,** only if needed: explanations, evidence, paths.
3. **Last, always:** `**Needs you:**` with numbered steps, or the line `**Nothing needed from you.**` and one line on what is running and what you'll report next. Never at the top or in the middle, so the answer is always first and the user's actions always sit right above where they type.

Each **Needs you** step is one action, complete enough to do without reading anything above it: what to do, the exact command and where to run it (which checkout or worktree), and what to reply ("say `ship`", "say `done`"). A decision is one step: the question and the options, with your recommendation. Never end with a bare "OK?".

**Needs you** holds only what the work being discussed needs: the work the user just asked about, or the work you've been running for them. While those items are pending, every later message on that work repeats them in full as first written, not shortened, so the user never has to scroll up. Items pending on other work aren't listed: at most one line before **Needs you** ("Also waiting on you: claude-gemini slice 01 decision; `/fstack:status` has the detail").
