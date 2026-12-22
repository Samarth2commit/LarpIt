# Larpit: project context

## What it is
Larpit is a 4-minute 3D browser game for the Larpathon hackathon (deadline 6:00 PM IST, 22 Dec 2026). Lalit wakes at 10:30 for a 10:30 cricket session. The player gets him ready and to the ground before 11:00 while answering his friend Sam, who gets more suspicious with every bad lie. The real problem: we are always late, and we lie about it. The lesson: one honest message often costs less than defending a lie.

## Judging
Working product 40%, AI use 30%, speed and scope 20%, demo clarity 10%.

## Story order
Last night's chat > wake up, 14 missed calls, tumble (chakkar) > 1 Brush > 2 Room hunt > 3 Shoes > 4 Cross the road > bus leaves, takes an auto > 5 Photo proof > 6 Run > ending at the ground.

## Rules (all in RULES in src/data.js)
- Clock: 240 real seconds = 10:30 to 11:00. One game minute = 8 seconds.
- Suspicion: 0 to 100.
- Perfect lie (k: 'p'): suspicion -10.
- Risky lie ('r'): suspicion +20, next task 15% shorter.
- Critical lie ('c'): suspicion +25, lose 1 game minute, next task 25% shorter, player chooses again.
- Truth ('t', once): lose 2 game minutes, suspicion 0, no messages for 2 tasks. G.known becomes true.
- Suspicion 100: caught. Lose 3 game minutes, suspicion 0, G.known and G.caught become true.
- Task countdown runs out: lose 1 game minute, set G.evidence[taskId], carry on. A failed task never ends the game.
- Suspicion 40+ adds one pop-up message during a task, 70+ adds two.
- The clock pauses during scenes and while Sam is typing.
- Endings: master, honest, caught, late.

## Tech
Vite, plain JavaScript modules, three.js 0.188, and @anthropic-ai/sdk on the server only. No framework, no TypeScript. Run with: npm run dev. Build with: npm run build. Hosting: Vercel, with server functions in api/.

## Files
- index.html: page structure
- src/data.js: every number, reply, message, fact and ending
- src/state.js: G (game state), clock, suspicion, HUD
- src/phone.js: chat, reply buttons, typed lies, playBeat(beat), roast(ending)
- src/input.js: keyboard and on-screen buttons
- src/audio.js: sfx(name), voice(name), mute button
- src/stage.js: renderer, lights, camera, shapes, bake, particles, picking
- src/people.js: person(), lalit, the crowd, movements (CLIPS), Sam's portraits, optional GLB loader
- src/props.js: vehicles, street, bedroom, bathroom, cricket ground
- src/scenes.js: title, lastNight, wakeUp, busLeaves, trafficJam, arrive
- src/tasks/*.js: brush, room, shoes, road, photo, run
- src/main.js: game loop, playTask, order of play
- api/sam.js, api/roast.js, api/health.js: server functions. lib/claude.js: the AI call and limits
- vite.config.js: serves api/ on localhost
- progress.html: progress page with pictures, localhost only

## Contracts to keep
- The game is fully 3D. Tasks draw in the three.js scene and use HTML only for text, bars and buttons.
- A task is: export default function (ctx) { return { update(dt) {}, destroy() {} } }. Call ctx.done() to win. Ignore input when ctx.blocked is true. Put HTML in ctx.layer.
- Start every place with newWorld(). It clears the old one and resets Lalit. Hide him with lalit.root.visible = false when he is not in the shot.
- Build still scenery inside still(() => {...}). Mark anything that moves with live(group()).
- Lalit is controlled only by lalit.play(name, speed), lalit.face(mood), lalit.root.position and lalit.root.rotation. He is 1.75 units tall, feet at y = 0, facing +Z.
- The code decides time and suspicion, never the AI.
- Add ?task=1 to ?task=6, or ?ending=master, honest, caught or late, to jump ahead.

## Rules for the AI assistant
1. Read the files you will change before editing. Make the smallest change that works.
2. Keep the game playable after every change. If an asset or the AI is missing, fall back to what exists now.
3. Never put API keys in code, chat, or any file that is committed.
4. No new libraries unless the prompt names them.
5. Must work with keyboard and touch, at 1280x720 and 390x780.
6. Use only art, sound and models we made or that are free to use. List them in CREDITS.md.
7. When finished: run npm run build, play the changed part, and tell me what you tested and what you could not.
