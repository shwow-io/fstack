// SessionStart hook: reminds every session, including after compaction, to route code changes through fstack.
const context = [
  'fstack is installed. When the user asks for a code change of any size (a fix, feature, refactor, or a plan for one), load the fstack:triage skill and follow it before reading code or editing anything. A question that changes nothing (how does X work, why does Y happen) needs no triage: answer it directly.',
  'Worktrees go under ~/.fstack: ~/.fstack/work/<slug>/worktrees/<checkout>/<name> for a work item, ~/.fstack/worktrees/<checkout>/<name> otherwise, where <checkout> is the folder name of the user\'s checkout. Never beside or inside the checkout, unless the user asks for another place or a bare repo keeps its worktrees in its own folder.',
  'Create worktrees with git worktree add, not the EnterWorktree tool or the Agent tool\'s isolation: "worktree", which put them inside the repo.',
].join('\n');

process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: context } }));
