# Turkish in 30 days

A one-month Turkish course for beginners, explained in English and Russian, with notes on how
people say the same things in Azerbaijan. No sign-in, no server, no tracking. It works as a website
and can be installed as an app that also runs offline.

The folder [`az/`](az/README.md) holds a second, separate app: **Azerbaijani in 40 days**.

## What is inside

- **30 guided lessons** of short steps, one thing per screen, with questions right after each new thing:
  speak today, words, words, grammar, conversation, (story), final check. 453 words in all.
- **Speak today** opens each day with three ready sentences in Turkish, the most useful first (90 in all), and two
  Azerbaijani sentences that people are likely to say to you (60 in all). Those are only to be understood.
- **Role-play** of every conversation, and a hands-free **Listen and repeat** player for sentences already learnt.
- **Situations**: choose a reply, then write your own. Own replies are checked against model answers and key words,
  not by a person or an AI, so grammar mistakes can pass. The model answers are always shown for comparison.
- **10 short stories** with questions, and an **Azerbaijani quiz**.
  Tests on days 7, 14, 21 and 28, and a 40-question exam on day 30. A day counts as finished at 80%.
- **Review** with adaptive spaced repetition for words, sentences, grammar and Azerbaijani listening. The gap grows from
  1 day to 4 days and then about 2.5 times longer each time, up to a year. Forgotten items return sooner and more often.
  Questions get harder with age: choose, then write with a hint, then write or say it from memory.
- **New words are recalled, not read**: guess first, see the word only if unknown, write it with a hint, then without,
  with other words in between. A word leaves the step only after it was written without help. Known words pass quickly.
- **The pace follows the learner**: the gaps shrink or grow with the share of right review answers (last 60). "Extra memory
  help" limits new words to 8 a day and adds an easier rung. Simulated learners with a very weak memory kept 87 to 90% of
  the started items after 150 days instead of 76%; for average ones it made no real difference. Not tested on people.
- **Level check** ("find my day"): up to 36 questions, stops at the first weak level, marks the earlier days as known and
  spreads their words over two weeks of review.
- **Hints** and self-made **memory hooks** for words that slip away.
- **A daily goal** of 15 or 30 minutes. Review comes first, is limited per day (40 or 80 questions), and the app says when
  to stop. In a simulation (85 to 92% remembered) the 30 lessons took 31 to 36 days at 30 minutes and 78 to 95 at 15.
- **Tenses**: ten tenses with a conjugator for any regular verb, and a writing drill.
- **Words** (searchable), **Phrases** for daily life, and a Turkish to **Azerbaijani** guide with false friends.
- **Speaking is checked**: tap the microphone, say the sentence, and it is compared word by word. The answer is only shown
  after a try or after all hints. On claude.ai it uses Claude's dictation where available, elsewhere the browser's speech
  recognition (needs internet). On the iPhone, and where that is missing, the app uses its own
  ear (`js/ear.js`): the small Whisper model runs on the device and judges how well the recording fits the expected sentence.
  In a test with computer voices it accepted 97 to 99% of right sentences and 4 to 8% of wrong
  ones (single words: 89 to 95% and 4 to 6%). Real voices will score lower. The app stores no recording. Without a microphone the sentence is typed. It checks which
  words were understood, not the accent.
- **Audio** for every word, example, dialogue and phrase (two computer voices). Azerbaijani is spoken by the same Turkish
  voices from Azerbaijani phonemes, so it has an accent. No native speaker has checked it.

Progress is stored in the browser only. The Progress page gives a code to move it to another device.

## Run it

Open `index.html`, or serve the folder so that it can be installed and used offline:

    python3 -m http.server 8000     # then open http://localhost:8000

There is no build step. Any static host works. On GitHub Pages it is updated by `.github/workflows/pages.yml` after every push (Settings, Pages, Source: GitHub Actions).

To install: on Android or a computer choose "Install app" in Chrome or Edge; on iPhone use Share, "Add to Home Screen" in Safari.

## Files

| Path | What it is |
| --- | --- |
| `data/week1.js` to `week5.js` | The lessons. The line format is explained at the top of `week1.js`. |
| `data/extra.js` | Phrasebook, tense guide, Azerbaijani guide |
| `data/practice.js` | Situations, stories, Azerbaijani sentences to understand |
| `js/verbs.js` | Verb conjugator |
| `js/learn.js` | Answer checking, exercise building, spaced repetition |
| `voice/` | Whisper tiny (OpenAI, MIT; ONNX files from the npm package sts-whisper-tiny 1.0.0), onnxruntime-web 1.22.0 (MIT), and the sentences as tokens. After changing sentences run `tools/build_voice.py` |
| `js/sound.js`, `js/voice.js`, `js/app.js` | Audio player, microphone, pages |
| `audio/` | Generated clips, one pack per day |
| `tools/` | How the audio is made. Run it again after changing any Turkish text. |

Tests: `node --test tests/*.test.js`. They check that every lesson is complete in both languages and that
the conjugation tables in the lessons agree with the conjugator.

## Credits

Voices: Piper `tr_TR-fahrettin-medium` and `tr_TR-fettah-medium` (CC0 datasets from NabuCasa), run with
sherpa-onnx. Font: Onest, SIL Open Font License (`fonts/OFL.txt`).
