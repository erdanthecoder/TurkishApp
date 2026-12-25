# Azerbaijani in 40 days

A separate app for complete beginners, explained in English and Russian: https://erdanthecoder.github.io/TurkishApp/az/
It has its own progress and works offline. It grew out of the Turkish app in the folder above, but shares no lessons with it.

- **40 guided days**, 12 new words a day (8 on test days), 456 words, everyday situations first. Each day: speak today (3 sentences
  to say, 2 to understand), words, grammar, conversation with role-play, (story), final check. Tests on days 7, 14, 21, 28, 35 and 40.
- **How people really speak**: sentences to understand come in the spoken form ("Neynirsən?") next to the book form ("Nə edirsən?").
- **Dictation**: listen and write, in every final check and on the Practice page.
- **Reading help** in English or Russian letters, a sentence for every word, and the Turkish word next to it (can be switched off).
- **If you know Turkish**: words that mean something else, sounds that change, and a quiz.
- 13 stories, 80 situations, ten tenses with a conjugator, adaptive review, level check, and speech checked on the device
  (with computer voices it accepted 96% of right sentences and 4% of wrong ones, single words 89% and 12%; real voices will score lower).

Voices: no free Azerbaijani voice could be used, so the Turkish voices speak Azerbaijani phonemes. They have an accent. No native speaker has
checked the voices or the texts yet.

The line formats are explained at the top of `data/week1.js`. After changing a text, from the main folder:

    node az/tools/list_audio.js > list.json     # then tools/build_audio.py takes ..., and pack list.json CACHE az/audio
    node az/tools/list_spoken.js > spoken.json  # then, inside az/: tools/build_voice.py, for the speech check

Tests: `node --test az/tests/*.test.js`
