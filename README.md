# Turkish in 30 days

A one-month Turkish course for beginners, explained in English and Russian, with notes on how
people say the same things in Azerbaijan. No sign-in, no server, no tracking. It works as a website
and can be installed as an app that also runs offline.

## What is inside

- **30 guided lessons** of short steps, one thing per screen, with questions right after each new thing:
  speak today, words, words, grammar, conversation, (story), final check. 453 words in all.
- **Speak today** opens each day with three ready sentences in Turkish and Azerbaijani, the most useful first (90 in all).
  Azerbaijani has no audio, so a rough reading hint is shown in Latin or Cyrillic letters.
- **Situations**: choose a reply, then write your own. Own replies are checked against model answers and key words,
  not by a person or an AI, so grammar mistakes can pass. The model answers are always shown for comparison.
- **10 short stories** with questions, and an **Azerbaijani quiz**.
  Tests on days 7, 14, 21 and 28, and a 40-question exam on day 30. A day counts as finished at 80%.
- **Review** with spaced repetition: words and sentences come back after 1, 3, 7, 14, 30 and 60 days.
- **Tenses**: ten tenses with a conjugator for any regular verb, and a writing drill.
- **Words** (searchable), **Phrases** for daily life, and a Turkish to **Azerbaijani** guide with false friends.
- **Audio** for every word, example, dialogue and phrase (two computer voices).

Progress is stored in the browser only. The Progress page gives a code to move it to another device.

## Run it

Open `index.html`, or serve the folder so that it can be installed and used offline:

    python3 -m http.server 8000     # then open http://localhost:8000

There is no build step. Any static host works. For GitHub Pages: Settings, Pages, Deploy from a branch, root folder.

To install: on Android or a computer choose "Install app" in Chrome or Edge; on iPhone use Share, "Add to Home Screen" in Safari.

## Files

| Path | What it is |
| --- | --- |
| `data/week1.js` to `week5.js` | The lessons. The line format is explained at the top of `week1.js`. |
| `data/extra.js` | Phrasebook, tense guide, Azerbaijani guide |
| `data/practice.js` | Situations and stories |
| `js/verbs.js` | Verb conjugator |
| `js/learn.js` | Answer checking, exercise building, spaced repetition |
| `js/sound.js`, `js/app.js` | Audio player, pages |
| `audio/` | Generated clips, one pack per day |
| `tools/` | How the audio is made. Run it again after changing any Turkish text. |

Tests: `node --test tests/*.test.js`. They check that every lesson is complete in both languages and that
the conjugation tables in the lessons agree with the conjugator.

## Credits

Voices: Piper `tr_TR-fahrettin-medium` and `tr_TR-fettah-medium` (CC0 datasets from NabuCasa), run with
sherpa-onnx. Font: Onest, SIL Open Font License (`fonts/OFL.txt`).
