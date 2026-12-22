# Larpit: implementation

How the game is built, what is finished, and what is left. Read this with [CONTEXT.md](CONTEXT.md) (rules and code contracts) and [OVERVIEW.md](OVERVIEW.md) (story and look).

## Decision: the game is fully 3D

The first game plan left 3D out. The team changed that on 22 December 2026. Every task and scene now runs in one three.js scene. The rules, timings, story and endings did not change.

## Phases

| # | Phase | State | What exists |
|---|---|---|---|
| 1 | Playable base | Done | Story, six tasks, phone, four endings |
| 2 | Go live | Ready, waiting for the team | `api/health.js`, build, `.gitignore`. Needs a GitHub repo and a Vercel account |
| 3 | AI Sam | Built, not tested with a real key | `api/sam.js`, `api/roast.js`, typed lies, claims memory, written backup |
| 4 | 3D character and look | Done | Lalit, Sam, team, vehicles, six 3D places, animated scenes |
| 5 | Sound | Done, nobody has listened yet | Effects made in code, 112 Sarvam lines in two languages, four music loops, mute button |
| 6 | Playtest | To do | Four real players, then tune `src/data.js` |
| 7 | Submit | To do | Video and Devpost |

## How it fits together

```
main.js: order of play, countdown, pop-ups, ending card
  phone.js    chat, reply buttons, typed lies -> /api/sam, /api/roast -> Claude Haiku 5.5
  state.js    clock, suspicion, claims
  booking.js  the auto booking app
  scenes.js   short films between tasks
  tasks/*     six playable tasks
    bedroom.js  Lalit's room and wardrobe
    props.js  vehicles, street, bathroom, ground
    people.js Lalit, Sam, team, faces, movement
    stage.js  renderer, lights, shapes, camera, particles
  audio.js    sound effects, voices, music, mute
    lines.js  every spoken line
```

## The 3D parts

- **Shapes:** made in code from rounded boxes, balls, tubes and pushed-out outlines. There are no model files to download or license.
- **Look:** toon shading with four light steps, soft shadows, one warm colour set.
- **Speed:** `bake()` merges still shapes into one mesh, so a street needs few draw calls.
- **People:** `person()` builds a jointed body and a face with nine moods. Movements are short functions in `CLIPS`. Joints ease towards each pose, so changes never snap.
- **Vehicles:** `vehicle(kind)` with `auto`, `hatch`, `sedan`, `roadster`, `bus` and `scooter`. Wheels turn with `roll(distance)`.
- **Your own Lalit:** a file at `public/models/lalit.glb` replaces the built-in one. This has not been tried with a real file. FBX is not supported.

## The six tasks

| Task | What is 3D | How the player acts |
|---|---|---|
| 1 Brush | Seen from inside the bathroom mirror. Teeth turn white, foam flies when he goes too fast | Hold Space to squeeze, ← and → in turn, Space to rinse |
| 2 Room hunt | Lalit runs around his room and searches eight places, including the roommate. Bat, shoes and keys move every game. The jersey is in the wardrobe | Arrows and Space, or click |
| 3 Shoes | A giant shoe with mud on it | Rub, then click 1 to 6 |
| 4 Road | Six lanes, manholes, barricades, a dog, a cow, a bus stop | Arrow keys or WASD |
| 5 Photo | A crossing seen from the auto, with a hostel bus going past. The real picture is sent to Sam | Drag or ← →, then Space or the button |
| 6 Run | A street, a traffic jam, 17 obstacles, chai for energy and the ground gate | Hold →, Space to jump, ↓ to slide, C for the camera |

## How AI Sam works

1. The player types a reply. The clock pauses.
2. The browser sends the reply, Sam's question, up to 12 earlier claims, what Sam can see, and his suspicion to `/api/sam`.
3. The server asks Claude Haiku 5.5 for a fixed JSON answer: verdict, Sam's reply, new claim, contradicted claim, next question.
4. The game code applies the penalty, not the AI, so the balance stays fair.
5. After 3 seconds, or on any error, a written reply takes over and the lie counts as risky. Plain confessions such as "I just woke up" still count as the truth.

Safety: the key stays on the server, replies are limited to 200 characters, claims to 12, and visitors to about 40 requests in 10 minutes. Typed text is treated as something Lalit said, never as an instruction.

## Testing shortcuts

- `?task=1` to `?task=6` starts at a task
- `?ending=master`, `honest`, `caught` or `late` plays an ending
- `/progress.html` shows the phases with pictures (localhost only)

## Next steps, in order

1. Someone plays the whole game once and says what feels wrong.
2. Add the AI key to `.env.local` and run the five test lies from Prompt 2.
3. Put it online (Prompt 1), then test on a real phone.
4. Listen to every voice and the music, and set the volume in `src/audio.js` if needed.
5. Playtest with four people and tune the numbers. The game is probably still too easy.
