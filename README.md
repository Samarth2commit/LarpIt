# Larpit

You woke up at 10:30 for a 10:30 cricket session. Get ready, get there, and keep your lies straight while Sam blows up your phone.

Larpit is a short 3D browser game about being late and lying about it. You play Lalit through six quick tasks, from brushing his teeth to sprinting to the ground, while his friend Sam keeps asking where he is. A good liar can win. But one honest message is often the fastest way there.

## The problem and our twist

We are always late, and bad at lying about it. Larpit lets you practise your excuses on a friend who remembers them. The twist: a good liar can win, but one honest message is often faster.

## Run it

You need a recent version of Node.js.

```
npm install
npm run dev
```

Open http://localhost:5173

To let AI Sam judge lies you type, create a file called `.env.local` with your own key from the Claude Console:

```
ANTHROPIC_API_KEY=your-key
```

Without a key the game still works, and written replies take over.

## Play

| Task | Controls |
|---|---|
| Brush | Hold Space and let go in the green, then ← and → in turn, then Space three times to rinse |
| Find your kit | Arrows or WASD to run, Space to search. Or click a place. In the wardrobe, find blue jersey number 5 |
| Shoes | Rub off the mud, click the holes 1 to 6 |
| Cross the road | Arrow keys or WASD. Watch out for manholes |
| Fake a photo | Drag or ← → to aim, Space to send. Keep the hostel out of it |
| Run | Hold → to sprint, let go to breathe, Space to jump, ↓ to slide, C to change the camera |

The ring turns green, yellow, then red as time runs out. Drag to turn the camera in the room, on the road and in the run. Skip or Esc skips a scene.

On a phone, use the buttons on the screen. Reply to Sam by choosing an answer or typing your own.

- **Good lies** calm Sam down.
- **Risky lies** make the next task shorter.
- **Lies he can disprove** cost you time.
- **The truth** costs two minutes, once. Then the phone goes quiet.

There are four endings.

Choose Hinglish or English on the first screen or in the pause menu. Press P to pause. If time runs out, the mission starts again.

## Scoring

| Verdict | Sam's suspicion (0 to 100) | Other cost |
|---|---|---|
| Believable | -10 | None |
| Risky | +20 | Next mission is 15% shorter |
| Contradiction | +25 | 1 game minute, next mission is 25% shorter |
| Truth | Back to 0 | 2 game minutes, once |

At 100, Sam catches you and you lose 3 minutes. One game minute is 12 real seconds. All numbers are in `src/data.js`.

## How the missions are checked

The six missions are fixed, not made by AI. Game code checks each one, such as the right jersey, the lace order and what is in the photo. We used scripted key presses and mouse input to confirm that each mission can be won and that all four endings can be reached.

## AI mode

Claude Haiku 5.5 plays Sam. It gets your message, what you claimed earlier and what Sam can see, and must answer in a fixed format: believable, risky, caught or honest. The game code, not the AI, decides what that costs you. If the AI is slow or offline, written replies take over.

## Voices

The spoken lines are Sarvam AI computer voices, already saved in `public/audio/v`, so the game needs no Sarvam key. To add a line, edit `src/lines.js` and `src/lang.js`, put `SARVAM_API_KEY` in `.env`, and run `node --env-file=.env scripts/voices.mjs`.

## Models used

- **Claude Haiku 5.5** (Anthropic): judges typed lies and writes the ending lines while you play. This is a paid API.
- **Sarvam AI Bulbul v3**: made the voices in advance. The game does not call it.
- **Claude Code** helped write the code.

No free or open models are used.

## Known limits

- Without an Anthropic key, typed lies get written replies that do not check your earlier claims.
- Tested in Chrome on a computer. Not tested in Firefox, Safari or on a real phone.
- The difficulty may be too easy and still needs testing with real players.

## Files

- `src/`: the game. `data.js` holds every number, lie and ending
- `api/` and `lib/`: server functions for Sam
- [OVERVIEW.md](OVERVIEW.md): story and design
- [IMPLEMENTATION.md](IMPLEMENTATION.md): how it is built
- [CREDITS.md](CREDITS.md): sources
