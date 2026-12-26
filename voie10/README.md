# Voie 10

French in ten-minute train rides. Open https://sudipbha.github.io/naan-kabob-apps/voie10/ in Safari, then Share, Add to Home Screen.

See [PLAN.md](PLAN.md) for the thirty-month plan and [CREDITS.md](CREDITS.md) for voices and licences.

## Files

| File | What it does |
|---|---|
| `app.js`, `styles.css` | Screens and exercises |
| `engine.js` | Memory schedule, strengths and weaknesses, ride planner. No page code, so it runs in Node |
| `audio.js` | Voices, sound effects, train sounds, microphone |
| `scene.js` | The moving landscape and postcards |
| `content.js`, `audio/` | Generated from `tools/voie10/course.txt`. Don't edit by hand |
| `sw.js` | Offline support. Change `voie10-app-N` when the list of app files changes |

## Change the course

1. Edit `tools/voie10/course.txt`. Add new lines at the end of a station's list: item ids come from their position, and saved progress is tied to them. Never reorder or delete.
2. `python3 tools/voie10/parse.py` checks the file. `content.py` writes `content.js`. `audio.py` renders every voice and checks it with a speech recogniser.
3. `node voie10/tests/engine.test.mjs` simulates 120 days of learning.

Progress lives only on the phone (local storage, mirrored to IndexedDB). There is no server, account or tracking.
