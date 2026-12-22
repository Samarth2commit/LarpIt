# Larpit: game overview

## In one line
You woke up at 10:30 for a 10:30 cricket session. Get ready, get there, and keep your lies straight while Sam blows up your phone.

## The real problem and the lesson
We are always late, and we say "5 minutes, I'm in the auto" while still in bed. Then protecting the lie takes more effort than getting ready. The game makes the player do both at once. A good liar can win, but one honest message is often the fastest way to the ground.

## Characters
- **Lalit** (the player): sleepy, dramatic, always "5 minutes away". Blue jersey, number 5.
- **Sam**: friend and team captain. Annoyed and funny, never cruel. Remembers everything.
- **Roommate**: half asleep, and accidentally honest.

## Story
| Step | What happens | Playable |
|---|---|---|
| Chai club | The evening before. Sam: "Late aaya toh umpire banega." | No |
| 10:30 | Sam calls. Lalit, asleep: "I'm on the way, bhai." Then he sees the time, trips over his blanket and falls. LARPIT. | No |
| 1. Brush | Squeeze the paste, scrub three sides, rinse | Yes |
| 2. Room | Run around, search eight places for bat, shoes and keys, find jersey 5 in the wardrobe | Yes |
| 3. Shoes | Rub off mud, then lace the holes 1 to 6 | Yes |
| 4. Road | Six lanes, a market strip, open manholes, barricades, a dog, a cow | Yes |
| Bus leaves | "Shit! Bus gayi yaar." He books an auto on his phone: one driver cancels, the next wants cash | Booking is |
| 5. Photo proof | Turn to the cricket ground, keep the hostel out | Yes |
| Traffic | Seen from the back seat, then from above. "Bas, 5 minute." "Yeh toh MERA dialogue hai!" | No |
| 6. Run | Sprint, jump, slide, drink chai for energy | Yes |
| The ground | One of four endings | No |

## What makes a lie good or bad
- **Perfect**: believable, fits earlier lies, Sam can't check it.
- **Risky**: possible, but odd or easy to check. Costs time in the next task.
- **Critical**: contradicts an earlier lie or something Sam can see. Sam mocks him, and the player chooses again.
- **Truth**: hurts now, then the phone goes quiet. Works once.

## When Sam interrupts
| Before | How | What he asks | What gives Lalit away |
|---|---|---|---|
| Brush | Phone call | "Kidhar hai?" | Sam is standing at the ground |
| Room hunt | Voice note | "Why can I hear water?" | Water makes no sense in an auto; the sky is clear |
| Shoes | Roommate alert | "Your roommate says you are in the room." | Sam is on a call with the roommate |
| Road | Live location | "Send it. Now." | The pin says Boys' Hostel |
| Photo | Video call | "Show me the auto." | Toothpaste on his face, if he failed task 1 |
| Run | Message | "Toss is done. Where EXACTLY?" | He said auto, so he has no bike |

## Endings
- **Master Larper**: on time, never fully caught, never confessed. Then the roommate mentions the alarm.
- **Honestly Late**: on time after telling the truth. The warmest ending.
- **Caught, But Here**: on time after suspicion reached 100. His new name is "5 Minutes".
- **Umpire Lalit**: the clock reached 11:00. He carries the water bottles.

Every ending closes with "From tomorrow, no more larping", then "Tomorrow, 7 AM?" and "I'm already awake."

## Tone
Simple English with a little Hinglish that anyone can follow. Jokes are about being late, never about a person's looks or background. Nobody gets hurt in traffic: a hit means a honk and one lane back.

## Look
Fully 3D: sunny, toon-shaded, low-poly and chunky, with big heads and simple faces. Auto yellow and green, bus red, jersey blue, sky blue, sand. Big readable signs. The phone only appears when something happens on it.

## Animation
| Clip | Plays | Used in | If missing |
|---|---|---|---|
| idle | loop | road, endings, scenes | must have |
| run | loop | road, bus, run, arrival | must have |
| jump | once | run | must have |
| fall | once | chakkar, traffic, tripping | must have |
| walk | loop | out of breath | slow run |
| brush | loop | task 1 | move the arm bone in code |
| cheer | loop | good endings | jump |

- Movement needs anticipation, easing and a small overshoot.
- The game moves Lalit, so clips must stay in place.
- Every film can be skipped with the Skip button or Esc.
- With reduced motion on: no camera shake and no spinning.
- The built-in Lalit already does all seven, plus hail, tired, sit, sleep, wave, point, laugh, carry and phone. A `lalit.glb` file is optional.
