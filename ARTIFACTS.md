# Larpit: artifacts

Everything the project produces, where it is, and whether it is ready.

## What we submit

| Artifact | Where | State |
|---|---|---|
| The game | `npm run build` creates `dist/` | Ready |
| Live link | Vercel | Not made yet |
| Public repo | GitHub | Not pushed yet, see STATUS.md |
| 60 to 90 second video | | To do |
| Devpost page and AI write-up | Prompt 9 in PROMPTS.md | To do |

## Documents

| File | What it is for |
|---|---|
| README.md | First page for judges: what it is, how to run and play |
| OVERVIEW.md | Story, characters, tasks, lies, endings, look |
| IMPLEMENTATION.md | How it is built, what is done, what is next |
| CONTEXT.md | Rules and code contracts for anyone changing the code |
| PHASES.md | Checklist for each phase |
| PROMPTS.md | Prompts for each step |
| STATUS.md | Current state and log |
| CREDITS.md | Where every asset and library came from |
| AGENTS.md, CLAUDE.md | Instructions for AI coding tools |

## 3D assets made in code

| Asset | Made by | Team's reference link |
|---|---|---|
| Lalit, Sam, roommate, team | `person()` in src/people.js | CGTrader "Creative Characters" |
| Hatchback | `vehicle('hatch')` | TurboSquid, Nissan Versa Note, toon |
| Dark sedan | `vehicle('sedan')` | TurboSquid, A8 L |
| Open silver car | `vehicle('roadster')` | TurboSquid, Mercedes-Benz 300 SL Roadster |
| Auto, bus, scooter | `vehicle('auto')`, `'bus'`, `'scooter'` | Our own |
| Bus stop | `busShelter()` in src/props.js | TurboSquid, bus stop and shelter |
| Bedroom | `bedroom()` and src/tasks/room.js | TurboSquid, two bedroom models |
| Bathroom | `bathroom()` in src/props.js | TurboSquid, bathroom pack |
| Street, tea stall, cow, cricket ground | src/props.js | Our own |

The reference pages could not be opened by our tools, so the shapes follow the names in the links, not the actual models. No file was copied from them.

## Movements

idle, walk, tired, run, hail (running with one arm up), jump, fall, brush, cheer, sit, sleep, wave, point, laugh, carry, phone. All are in `CLIPS` in src/people.js.

## Optional files the team can add

| File | What happens |
|---|---|
| public/models/lalit.glb | Replaces the built-in Lalit |
| public/audio/ sam-kidhar.mp3, sam-video.mp3, sam-jhoot.mp3, sam-laugh.mp3, sam-sigh.mp3 | Sam's voice. Without them a phone buzz plays |
| .env.local with ANTHROPIC_API_KEY | Turns on AI Sam on localhost. Never commit this file |
