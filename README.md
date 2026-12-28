# Test factory

This is a test factory. Agents work here as independent workers on one shared product.

## Agents

An **agent** is a session that takes one task, implements it in an isolated git worktree, runs tests, and commits on its own branch. Agents do not share a working tree: each one starts from the same snapshot and leaves notes for the next session on that task.

Typical loop:

1. Read the task brief (and any attached reference).
2. Change only what the acceptance criteria require.
3. Add or update tests, then run the project test command.
4. Commit on the current agent branch. Do not push, open pull requests, or edit the task queue.

## Multiple agents in a factory

The factory runs **multiple agents in parallel**. Each agent owns one task id and one branch (`agent/<task-id>-<slug>`). They must not switch branches or touch other checkouts.

Because worktrees are isolated:

- Two agents can edit different files at the same time without clobbering each other.
- Merge and review happen after the agent finishes, not while it is writing.
- A later session on the same task only sees the brief, the branch diff, review findings, and the previous session’s notes.

Orchestration (queue, dispatch, pull requests) stays outside the agents. Agents implement; the factory coordinates.

## Tests

```bash
npm test
```

TEST
