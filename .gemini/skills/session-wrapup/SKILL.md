---
name: session-wrapup
description: Executes end-of-session wrapup routines. Use when concluding a coding or planning session to securely commit and push work, document retrospective insights, and extract user prompt logs.
---

# Session Wrap-Up

## Overview

A disciplined session wrap-up ensures that all completed work is safely preserved in version control, valuable context and feedback are captured in daily retrospectives, and the raw user prompt trajectory is archived for future context or audits. Concluding sessions systematically bridges the gap between isolated coding sessions and long-term project momentum.

## When to Use

- At the end of a development or planning session
- Before logging off or handing off work to another team member/agent
- When wrapping up a major milestone or feature slice

## Wrap-Up Protocol

Execute the following three mandatory actions in sequence. Do not skip any step.

### Action 1: Commit and Push Changes

Safely capture the session's modifications using Git following the guidelines in `git-workflow-and-versioning`.

1. **Stage Changes**: Verify untracked/modified files and ensure sensitive secrets or local `.env` files are excluded by `.gitignore`.
   ```bash
   git status
   git add .
   ```
2. **Create Atomic Commit**: Write a descriptive commit message summarizing the session's achievements.
   ```bash
   git commit -m "chore(wrapup): capture end-of-session updates and progress"
   ```
3. **Push to Remote**: Push the commit to the configured upstream repository.
   ```bash
   git push
   ```
   > [!NOTE]
   > If pushing over HTTPS requires interactive authentication that blocks background execution, clearly notify the user to execute `git push` directly in their own terminal.

### Action 2: Session Retrospective

Document retrospective insights to track progress, roadblocks, and technical decisions. 

1. **Target Directory**: Use the repository's retro folder `docs/retro/`.
2. **File Naming**: Name the file using the current date: `docs/retro/retro_YYYY-MM-DD.md`.
3. **Behavior**: 
   - **If the file does NOT exist**: Create a new retrospective document.
   - **If the file DOES exist**: Augment it by appending the latest session's findings under a new timestamped sub-heading.

**Retrospective Template**:
```markdown
# Daily Retrospective: YYYY-MM-DD

## Session Summary
- Brief summary of features implemented or specifications revised.

## What Went Well
- Successful patterns, quick resolutions, or effective tool usage.

## Challenges & Roadblocks
- Any unexpected bugs, index retrieval failures, or authentication blockers encountered.

## Action Items for Next Session
- Concrete next steps to resume work seamlessly.
```

### Action 3: Archive User Prompts

Extract the exact text of the user's requests from the current session to maintain a clean log of intent.

1. **Target Directory**: Use the repository's prompts folder `docs/prompts/`.
2. **File Naming**: Name the file using the current date: `docs/prompts/prompts_YYYY-MM-DD.md`. If the file exists, append the new prompts.
3. **Extraction Rules**:
   - Save **ONLY** the user's raw typed inputs (e.g., from user request blocks).
   - **CRITICAL**: Do not include any agent tool calls, intermediate thoughts, system outputs, or agent text responses. Only preserve the pure user instruction logs.

**Prompts Log Format**:
```markdown
# Session Prompts: YYYY-MM-DD

## Prompt 1
[Exact user text input]

## Prompt 2
[Exact user text input]
```

## Verification Checklist

Before declaring the wrap-up complete, confirm:
- [ ] All modifications are staged and committed cleanly
- [ ] Retrospective file `docs/retro/retro_YYYY-MM-DD.md` is created or augmented
- [ ] User prompt trajectory is extracted to `docs/prompts/prompts_YYYY-MM-DD.md` containing only raw user input
- [ ] The human engineer is provided with a final concise summary of the wrap-up actions taken
