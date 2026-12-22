# Larpit: start here

You are helping a small student team finish a browser game before **6:00 PM IST on 22 December 2026**. They plan to submit at 5:30 PM. The 3D game already works. Improve it without breaking it.

## Read in this order
1. `STATUS.md`: what is done, what is next, known problems
2. `CONTEXT.md`: rules, files and code contracts you must keep
3. `OVERVIEW.md`: story, characters, tasks, lies, endings, art and animation
4. `IMPLEMENTATION.md`: how the 3D game is built and what is next
5. `PHASES.md`: inputs, prerequisites, output and tests for each phase
6. `PROMPTS.md`: the exact task for each step

## How to work
- Do one prompt from `PROMPTS.md` at a time. Do not start the next phase until the "Move on when" line in `PHASES.md` is true.
- If an input from the team is missing, say which one, use the fallback, and carry on.
- After every prompt: run `npm run build`, play the part you changed, then update `STATUS.md`.
- Report what you tested and what you could not test. Never say something works if you did not run it.

## Never
- Put an API key in code, chat, logs or a committed file.
- Push, deploy, publish or submit unless the team asks you to.
- Rewrite working parts, add libraries, or add new tasks.
- Use art, sound or models without the right to use them.

## Commands
```
npm install
npm run dev
npm run build
```
Add `?task=1` to `?task=6` to the address to jump to a task.
