# Larpit: phase checklists

Deadline: 6:00 PM IST, 22 December 2026. Submit at 5:30 PM. Do not start a phase until the one before it is clear, except Phase 5, which runs beside Phase 4 once Prompt 5 is done.

Current state of each phase: STATUS.md. The look is fully 3D, made in code, so Phase 4 no longer needs model files.

Files go in public/models/ and public/audio/. Never paste an AI key in chat or code.

## Phase 1: playable base

Time: Done | Prompts: None

### Inputs you give

- [ ] Play the game once, start to end
- [ ] Tell the team what was confusing or boring, and your arrival time

### Clear before you start

- [ ] The story, the six tasks and the four endings are agreed

### Output

- [ ] A rough game that runs on your laptop
- [ ] Box Lalit, Sam's phone, written lies, the truth option, four endings

### Test

- [ ] Already tested by an automated player: all four endings, and a phone-size screen
- [ ] Still to test: a real person plays it without help

**Move on when:** One of you has reached an ending, and the team agrees on the story.

## Phase 2: go live

Time: 1:55 to 2:15 | Prompts: 1

### Inputs you give

- [ ] New, empty, public GitHub repo
- [ ] Vercel account, signed in with GitHub
- [ ] Domain code from Discord (can come later)

### Clear before you start

- [ ] The game runs with npm run dev
- [ ] Everyone is registered on Devpost and in the Discord, 3 people at most
- [ ] You know whose GitHub and Vercel accounts you are using

### Output

- [ ] A public link anyone can open
- [ ] A public repo with your first commit
- [ ] README.md and /api/health

### Test

- [ ] Open the link in a private window and on a phone
- [ ] Play up to task 2 on the live link
- [ ] /api/health shows ok: true
- [ ] The repo has no keys, no node_modules folder, and opens when you are signed out

**Move on when:** The live link plays the same as your laptop, and a new push updates it.

## Phase 3: AI Sam

Time: 2:15 to 3:00 | Prompts: 2, 3

### Inputs you give

- [ ] Your choice of AI: Claude Haiku 5.5 or Gemini 3.8 Flash
- [ ] The AI key, added in Vercel and in .env.local on your laptop
- [ ] 10 real excuses your group uses, and how Sam replies to them

### Clear before you start

- [ ] Phase 2 is live
- [ ] The AI account has credit or free quota
- [ ] Everyone understands perfect, risky, critical and truth

### Output

- [ ] Players can type any lie
- [ ] Sam remembers claims and catches contradictions
- [ ] Backup replies for when the AI fails
- [ ] A personal roast on the ending card

### Test

- [ ] The five test lies in Prompt 2 give the right verdict
- [ ] Type a lie, contradict it two tasks later: Sam quotes the first one
- [ ] Remove the key: the game still finishes and shows no error
- [ ] Replies take under 3 seconds and the clock is paused
- [ ] Typing does not move Lalit
- [ ] Search the repo and the browser's network tab: the key is not there

**Move on when:** Sam catches a contradiction on the live link, not only on your laptop.

## Phase 4: character and look

Time: 3:00 to 4:00 | Prompts: 4, 5, 6

### Inputs you give

- [ ] Lalit's model: lalit.glb, or the Mixamo FBX files
- [ ] At least idle, run, jump and fall clips
- [ ] Reference screenshots: style, room, road, ground
- [ ] Where each model came from, for CREDITS.md

### Clear before you start

- [ ] Phase 3 works and is committed
- [ ] You are allowed to use the model
- [ ] All files come from the same source and are under about 10 MB in total
- [ ] File names are lower case and match the animation guide

### Output

- [ ] Your Lalit in every scene and task
- [ ] Animated wake-up, bus, auto, traffic jam and endings
- [ ] Recognisable room, road and street

### Test

- [ ] Tasks 1, 4 and 6: he brushes, runs, jumps and falls correctly
- [ ] Feet on the floor, faces the right way, no sliding, no T-pose
- [ ] Rename the model file: the box Lalit comes back
- [ ] Every scene can be skipped
- [ ] It stays smooth, and loads quickly on mobile data

**Move on when:** A full game looks right on a laptop and a phone. At 3:20, if the model does not work, keep the box Lalit.

## Phase 5: sound

Time: 3:40 to 4:00 | Prompts: 7

### Inputs you give

- [ ] Five voice clips of Sam as MP3, 1 to 4 seconds each
- [ ] Final jokes and dialogue for src/data.js

### Clear before you start

- [ ] Whoever plays Sam agrees to be in a public game
- [ ] Clips are named sam-kidhar, sam-video, sam-jhoot, sam-laugh and sam-sigh
- [ ] Prompts 3 and 5 are finished, because they change the same file

### Output

- [ ] Sound effects, Sam's voice and a mute button
- [ ] Final dialogue in your group's own words

### Test

- [ ] Sound starts after "Wake up" is pressed
- [ ] Mute works, and stays muted after Play again
- [ ] Two voices never overlap
- [ ] It works with the audio folder empty
- [ ] Someone outside your group understands every line

**Move on when:** The game is fun with sound, and still clear when muted.

## Phase 6: playtest

Time: 4:00 to 4:45 | Prompts: 8

### Inputs you give

- [ ] Four people who have not played it
- [ ] Their arrival time, ending, where they got stuck, and what made them laugh

### Clear before you start

- [ ] Phases 2 to 5 are on the live link
- [ ] All known crashes are fixed
- [ ] You agree: no new features after 4:30

### Output

- [ ] The three worst problems fixed
- [ ] Final difficulty numbers

### Test

- [ ] Watch silently. Do not explain anything
- [ ] A fair liar arrives between 10:50 and 10:58
- [ ] A bad liar who never tells the truth is usually late
- [ ] All four endings work again after the changes
- [ ] Chrome, one other browser and one phone

**Move on when:** Two people finish without help, and the final version is live by 4:45.

## Phase 7: submit

Time: 4:45 to 5:30 | Prompts: 9

### Inputs you give

- [ ] A 60 to 90 second video, uploaded and public
- [ ] Devpost details and every teammate added

### Clear before you start

- [ ] The live version is final. Nobody pushes changes now
- [ ] You know if you must join the 5:00 PM Discord demos
- [ ] You have a list of all assets and where they came from

### Output

- [ ] Devpost submission with live link, repo, video, two sentences and AI write-up
- [ ] Final README.md and CREDITS.md

### Test

- [ ] Open the game, repo and video in a private window
- [ ] The video shows a typed lie being caught, then the truth option
- [ ] The write-up only claims what the game really does
- [ ] All teammates appear on the Devpost page

**Move on when:** Devpost says submitted by 5:30 PM. Take a screenshot of it.
