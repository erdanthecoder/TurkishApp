/* Pages and exercises. Views are addressed by the hash: #course #day-5 #review #tenses #words #phrases #turkish #progress */
/* An older worker of the Turkish app may answer this address with its own page. Then it is put aside once and the page loaded again. */
if (!window.AZ40) navigator.serviceWorker.getRegistrations().then(l => Promise.all(l.filter(r => !r.scope.endsWith("/az/")).map(r => r.unregister()))).then(() => location.reload());
else {
const {lines, norm, check, spoken, levelRun, levelOf, shuffle, pick, wordsOf, sentencesOf, synonym, guide, setup, example, readAz, climb, recall, pace, ask, item, strength, card, steps, talks, dictation, checkOwn, bridge, isVerb, checkDict, PARTS, CARDS, grade, due, iso} = Learn;
const SAYINGS = setup(COURSE, Verbs.conjugate, SAMPLES), LAST = COURSE.length;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $("#view"), WORDS = wordsOf(COURSE), BY = Object.fromEntries([...SAYINGS, ...WORDS].map(w => [w.tr, w]));
const PASS = 80, KEY = "azerice40";

/* ---------- saved state (this browser only) ---------- */
const blank = () => ({v: 1, lang: /^(ru|az|be|kk|ky|uk|uz|tg|tk)/i.test(navigator.language || "") ? 1 : 0, days: {}, cards: {}, dates: [], parts: {}, run: null, slow: false, goal: 30, today: {}, did: {}, hist: [], help: 0, hooks: {}, mic: 0, rec: 0, tk: 1});
let S = blank();
try { S = {...S, ...JSON.parse(localStorage.getItem(KEY) || "{}")}; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
/* A run saved by an older version may hold question types that no longer exist. */
const knows = q => CARDS.includes(q.k) || ("q" + q.k) in UI;
/* Time and reviews of today. More than a minute on one screen counts as a break. */
const LIMIT = {15: 40, 30: 80}, SET = 20;
let seen = 0;
const today = () => { const d = iso(new Date()); if (S.today.d !== d) S.today = {d, s: 0, r: 0, w: 0}; return S.today; };
const tick = on => { const now = Date.now(); if (seen) today().s += Math.min(60, (now - seen) / 1000); seen = on ? now : 0; };
const minutes = () => Math.floor(today().s / 60);
const speed = () => pace(S.hist, S.help);
/* Enough new words: with extra help one word step a day. Weak recall lately: old words first. */
const newDone = step => S.help && today().w >= 5 && step <= 2, shaky = () => S.hist.length >= 20 && recall(S.hist) < .75;
const waiting = () => due(S.cards).filter(k => item(k));
/* What to review today: never more than the daily limit, so that a missed week does not turn into a wall of work. */
const reviews = () => waiting().slice(0, Math.max(0, LIMIT[S.goal] - today().r));
const studied = () => { const t = iso(new Date()); if (S.dates[S.dates.length - 1] !== t) S.dates.push(t); };

/* ---------- texts ---------- */
const UI = {
  course: ["Learn", "Учиться"], more: ["More", "Ещё"], review: ["Review", "Повторение"], tenses: ["Tenses", "Времена"], words: ["Words", "Слова"],
  phrases: ["Phrases", "Фразы"], turkish: ["If you know Turkish", "Если вы знаете турецкий"], progress: ["Progress", "Прогресс"],
  p1: ["New words, part 1", "Новые слова, часть 1"], p2: ["New words, part 2", "Новые слова, часть 2"], p3: ["Grammar step", "Шаг грамматики"], p4: ["Conversation", "Разговор"], p5: ["Final check", "Проверка"], p6: ["Short story", "Короткий рассказ"], p7: ["Speak today, and understand the reply", "Говорим сегодня и понимаем ответ"],
  qspeak: ["Say it aloud in Azerbaijani", "Скажите вслух по-азербайджански"], qhmean: ["Someone says this to you in the street. What do they mean?", "Вам говорят это на улице. Что это значит?"], qhcatch: ["Listen. Someone speaks to you. What do they mean?", "Послушайте. С вами говорят. Что это значит?"], qdict: ["Listen and write what you hear", "Послушайте и напишите, что слышите"], qbridge: ["You know it in Turkish. What is it in Azerbaijani?", "Вы знаете это по-турецки. Как это по-азербайджански?"], qtrap: ["It looks like Turkish. What does it mean in Azerbaijani?", "Похоже на турецкое слово. Что оно значит по-азербайджански?"],
  cheard: ["People will say this to you. You only need to understand it", "Вам будут это говорить. Нужно только понять"], book: ["In a book it is written:", "В книге это пишут так:"], qcloze: ["Which word is missing? Write it", "Какого слова не хватает? Напишите"], inTk: ["In Turkish:", "По-турецки:"], tkOn: ["Show the Turkish word too", "Показывать и турецкое слово"], tkHelp: ["Useful if you have learnt some Turkish: you see at once what is the same and what is not.", "Удобно, если вы учили турецкий: сразу видно, что совпадает, а что нет."],
  goal: ["Time a day", "Время в день"], min: ["min", "мин"], soFar: ["Today:", "Сегодня:"], goal15: ["At this pace the course takes about 3 to 4 months.", "В таком темпе курс займёт 3–4 месяца."], goal30: ["At this pace the course takes 40 to 50 days.", "В таком темпе курс займёт 40–50 дней."],
  enough1: ["That is enough for today", "На сегодня достаточно"], enough2: ["Sleep makes new words stick. Come back tomorrow: the app will ask you again at the right moment.", "Новые слова закрепляются во сне. Приходите завтра: приложение спросит их в нужный момент."], further: ["Continue anyway", "Всё равно продолжить"], finish: ["Finish for today", "Закончить на сегодня"],
  heavy: ["Many old words are still waiting. New ones would push them out, so it is better to stop here and continue tomorrow.", "Ещё много старых слов ждут повторения. Новые вытеснят их, поэтому лучше остановиться и продолжить завтра."], nextSet: ["Next questions:", "Следующие вопросы:"],
  qguess: ["Do you know this word? If not, that is fine", "Знаете это слово? Если нет, ничего страшного"], dontYet: ["I don't know it yet", "Ещё не знаю"],
  hint: ["Give me a hint", "Подсказка"], hook: ["Make a memory hook", "Придумать зацепку для памяти"], hookHelp: ["What does this word sound like, or who does it remind you of? The sillier the picture, the better it sticks.", "На что похоже это слово, кого или что напоминает? Чем смешнее картинка, тем лучше запомнится."], myHook: ["Your hook:", "Ваша зацепка:"],
  byHeart: ["recalled from memory without a mistake", "вспомнили сами без ошибок"], knowDay: ["I know this already: take the check", "Я это уже знаю: сразу к проверке"],
  help: ["Extra memory help", "Больше помощи памяти"], helpOn: ["On: at most 8 new words a day, one more easy step for each word, and shorter gaps between reviews.", "Включено: не больше 8 новых слов в день, ещё один лёгкий шаг для каждого слова и более частое повторение."], helpOff: ["Turn this on if words slip away quickly. The app also adjusts to your answers by itself.", "Включите, если слова быстро забываются. Приложение и само подстраивается под ваши ответы."],
  shaky: ["Many older words slipped away lately. That is normal. Strengthen them today, and take new ones tomorrow.", "В последнее время многие слова забывались. Это нормально. Сегодня укрепите их, а новые возьмите завтра."], newDone: ["You have learnt your new words for today. More would push them out.", "Новые слова на сегодня выучены. Если добавить ещё, они вытеснят эти."],
  yourRecall: ["of review questions right lately", "верных ответов в последних повторениях"],
  speakNow: ["Tap and speak", "Нажмите и говорите"], listening: ["Listening… speak now", "Слушаю… говорите"],
  iHeard: ["I heard:", "Я услышал:"], nothing: ["I didn't hear anything. Move closer and try again.", "Я ничего не услышал. Говорите ближе к микрофону и попробуйте ещё раз."], tryAgain: ["Say it again", "Сказать ещё раз"], almostSaid: ["Not quite yet. Words that were right:", "Пока не совсем. Верных слов:"],
  wasRight: ["I did say it right", "Я сказал(а) верно"], moreHint: ["Another hint", "Ещё подсказка"], tellMe: ["I can't. Tell me", "Не могу. Скажите мне"], typeIt: ["Type it instead", "Написать вместо этого"], nowSay: ["Now say it aloud three times. It will come back soon.", "Теперь скажите это вслух три раза. Скоро фраза вернётся."],
  micAsk: ["Your browser will ask to use the microphone. Choose Allow. Your browser's speech service turns your voice into text. This app saves no recording.", "Браузер попросит доступ к микрофону. Нажмите «Разрешить». Голос в текст переводит служба вашего браузера. Приложение ничего не записывает."],
  micOff: ["The microphone doesn't work here. Open the page in Chrome, or say it aloud and type it. Speaking aloud still helps, even if nobody checks it.", "Микрофон здесь не работает. Откройте страницу в Chrome или скажите вслух и напишите. Говорить вслух полезно, даже если никто не проверяет."], micAgain: ["Please tap the microphone once more.", "Нажмите на микрофон ещё раз."], micBusy: ["Speech recognition isn't answering right now. Try again, or type it.", "Распознавание речи сейчас не отвечает. Попробуйте ещё раз или напишите."],
  level: ["I know some Azerbaijani: find my day", "Я уже немного знаю: найти мой день"], levelIs: ["Your place to start: day", "Вам стоит начать с дня"], levelNew: ["Start with day 1. That is where the foundations are, and it goes fast if you know some words.", "Начните с дня 1. Там основа, и если вы знаете часть слов, дело пойдёт быстро."],
  levelWhy: ["You already know enough from the earlier days. They will be marked as known, and their words will come back in review over the next two weeks, so nothing gets lost.", "Материал предыдущих дней вы уже знаете. Они будут отмечены как известные, а их слова вернутся в повторении в ближайшие две недели, чтобы ничего не пропало."], levelGo: ["Start with day", "Начать с дня"], levelStay: ["Keep my place", "Оставить как есть"],
  recHelp: ["Tap and speak", "Нажмите и говорите"], recOn: ["I'm listening. The circle moves with your voice", "Слушаю. Круг движется вместе с голосом"], recWhy: ["Your voice is checked on this device and never sent anywhere. The first time, about 52 MB are loaded once, so use Wi-Fi. If you did this in the Turkish app, it is ready already.", "Голос проверяется прямо на устройстве и никуда не отправляется. В первый раз один раз загрузится около 52 МБ, лучше по Wi-Fi. Если вы уже сделали это в турецком приложении, всё готово."],
  cmp: ["Compare: the right one, then you", "Сравните: сначала правильно, потом вы"], mine: ["Hear myself", "Послушать себя"], same2: ["I said the same", "Я сказал(а) так же"],
  micIos: ["The microphone is not allowed. In Safari, tap the button at the left of the address bar, open the website settings and allow the microphone. Or type it here.", "Доступ к микрофону запрещён. В Safari нажмите кнопку слева в адресной строке, откройте настройки веб-сайта и разрешите микрофон. Или напишите здесь."],
  checking: ["Checking…", "Проверяю…"], getting: ["Preparing the app's ear, only this once", "Готовлю распознавание, только один раз"], byEar: ["Compare by ear instead", "Сравнить на слух"], clear: ["Not quite yet. Words that were clear:", "Пока не совсем. Чётких слов:"],
  soundTap: ["The phone blocked the sound. Tap the speaker once more.", "Телефон заблокировал звук. Нажмите на динамик ещё раз."], soundNet: ["The voice could not be loaded. Check the internet and tap again.", "Голос не загрузился. Проверьте интернет и нажмите ещё раз."],
  noHear: ["I can't hear it", "Я не слышу"], noHear1: ["Does the speaker button move? Then the sound is playing: turn the volume up with the buttons on the side, and check that no headphones are connected.", "Кнопка с динамиком движется? Значит, звук идёт: прибавьте громкость кнопками сбоку и проверьте, не подключены ли наушники."], noHear2: ["Play it another way", "Включить другим способом"], noHear3: ["Show me the text", "Показать текст"],
  micTest: ["Test sound and microphone", "Проверить звук и микрофон"], mTest: ["If you can't hear, or the app can't hear you", "Если вы не слышите или приложение не слышит вас"], mtSound: ["1. Sound", "1. Звук"], mtMic: ["2. Microphone", "2. Микрофон"], mtTap: ["Tap the button. You should hear: salam", "Нажмите кнопку. Вы должны услышать: salam"], mtDid: ["Did you hear it?", "Вы услышали?"], yes: ["Yes", "Да"], no: ["No", "Нет"],
  mtFine: ["Good. The app will always use this way.", "Отлично. Приложение всегда будет использовать этот способ."], mtBoth: ["Both ways are playing, so the phone itself is silent. Turn the volume up with the side buttons. Check Bluetooth headphones. In Safari, open the menu at the left of the address and check that the tab is not muted.", "Звук идёт обоими способами, значит, молчит сам телефон. Прибавьте громкость кнопками сбоку. Проверьте Bluetooth-наушники. В Safari откройте меню слева от адреса и проверьте, не выключен ли звук вкладки."],
  mtHelp: ["Tap the button and say: salam", "Нажмите кнопку и скажите: salam"], mtAccess: ["Microphone allowed", "Микрофон разрешён"], mtLevel: ["Your voice is loud enough", "Голос достаточно громкий"], mtJudge: ["The app understood you", "Приложение вас поняло"], mtCode: ["If something is not green, send Claude this line:", "Если что-то не зелёное, отправьте Claude эту строку:"],
  mission: ["Use it today", "Скажите это сегодня"], mission2: ["Say this to a real person. One real conversation is worth ten exercises.", "Скажите это живому человеку. Один настоящий разговор стоит десяти упражнений."], did: ["I said it to someone", "Я сказал(а) это кому-то"], didYes: ["Well done! Tomorrow there is a new one.", "Отлично! Завтра будет новая фраза."],
  qrole: ["Role-play. Answer aloud in Azerbaijani", "Сыграйте роль. Ответьте вслух по-азербайджански"], youSay: ["You say:", "Вы говорите:"],
  walk: ["Listen and repeat", "Слушайте и повторяйте"], walkHelp: ["Hands-free, for walking or cooking. You hear a sentence you have learnt, repeat it aloud in the pause, and hear it once more. Keep the screen on.", "Без рук: на прогулке или на кухне. Вы слышите выученную фразу, повторяете её вслух в паузе и слышите ещё раз. Не выключайте экран."],
  memory: ["How firmly you remember", "Насколько прочно вы помните"], m0: ["New", "Новое"], m1: ["Settling, a week or more", "Закрепляется, от недели"], m2: ["Firm, a month or more", "Прочно, от месяца"], m3: ["Long-term, four months or more", "Надолго, от четырёх месяцев"],
  cboth: ["For today. Listen and say it aloud", "Фраза на сегодня. Послушайте и скажите вслух"], reads: ["read:", "читается:"], reveal: ["Show the answer", "Показать ответ"], said: ["I said it", "Я сказал(а)"], notyet: ["Not yet", "Пока нет"], first1: ["First, wake up your memory:", "Сначала освежите память:"], warm: ["Review", "Повторить"], thenLesson: ["Go straight to the lesson", "Сразу к уроку"],
  qreply: ["What do you answer?", "Что вы ответите?"], qwrite: ["Write your own reply in Azerbaijani", "Напишите свой ответ по-азербайджански"], qread: ["What does the story say?", "Что было в рассказе?"], cstory: ["Listen and read. Then show the meanings", "Слушайте и читайте. Потом откройте перевод"],
  keys: ["Good, the important words are there. Compare your sentence with this:", "Хорошо, главные слова есть. Сравните своё предложение с этим:"], models: ["You could say:", "Можно сказать так:"], yours: ["You wrote:", "Вы написали:"], model: ["Show me an answer", "Показать ответ"], enough: ["One short sentence is enough.", "Достаточно одного короткого предложения."],
  practice: ["Practice", "Практика"], mPractice: ["Listen and repeat, stories, situations, dictation", "Слушать и повторять, рассказы, ситуации, диктант"], stories: ["Short stories", "Короткие рассказы"], stHelp: ["Each one uses words and grammar up to its day.", "В каждом слова и грамматика до указанного дня."],
  sits: ["Situations", "Ситуации"], siHelp: ["8 real-life moments: choose a reply or write your own.", "8 ситуаций из жизни: выберите ответ или напишите свой."], dictate: ["Dictation", "Диктант"], dictHelp: ["10 sentences from days you have done. Listen, then write. The best training for understanding fast speech.", "10 предложений из пройденных дней. Послушайте и напишите. Лучшая тренировка, чтобы понимать быструю речь."], tkq: ["Turkish or Azerbaijani?", "Турецкий или азербайджанский?"], tkqHelp: ["12 questions for those who know some Turkish: words that differ and words that trick you.", "12 вопросов для тех, кто немного знает турецкий: слова, которые отличаются, и слова-ловушки."],
  today: ["Your steps for today", "Ваши шаги на сегодня"], go: ["Continue", "Продолжить"], startNow: ["Start", "Начать"], partOf: ["Step", "Шаг"],
  partDone: ["Step finished!", "Шаг пройден!"], partNext: ["Next:", "Дальше:"], pause: ["Take a break", "Сделать перерыв"], replay: ["Repeat this step", "Повторить шаг"],
  notes: ["Lesson notes", "Конспект урока"], notesHelp: ["Everything from this lesson on one page, for looking things up later.", "Всё из этого урока на одной странице, чтобы потом подсмотреть."],
  cword: ["New word. Listen and say it aloud", "Новое слово. Послушайте и повторите вслух"], crule: ["How it works", "Как это работает"], ctable: ["Read each line aloud", "Прочитайте каждую строку вслух"], cex: ["Examples. Listen and repeat", "Примеры. Слушайте и повторяйте"], cchat: ["Listen to the conversation, line by line", "Слушайте разговор по одной строке"],
  qcatch: ["Listen. What did they say?", "Послушайте. Что сказали?"], tip: ["Starts with", "Начинается на"], letters: ["letters", "букв:"],
  moreHelp: ["For looking things up. Your daily lesson is on the Learn page.", "Справочные страницы. Ежедневный урок находится на странице «Учиться»."],
  mTenses: ["All tenses, any verb, and drills", "Все времена, любой глагол и тренировка"], mWords: ["Search all 456 words", "Поиск по всем 456 словам"], mTk: ["What is the same, what changes, and which words trick you", "Что совпадает, что меняется и какие слова обманывают"], mProg: ["Results, and moving to another device", "Результаты и перенос на другое устройство"],
  h1: ["Azerbaijani in 40 days", "Азербайджанский за 40 дней"],
  lead: ["Just press the red button. You will be led through one small thing at a time.", "Просто нажимайте красную кнопку. Вас проведут по уроку маленькими шагами."],
  start: ["Start day", "Начать день"], cont: ["Go to day", "Перейти к дню"], allDone: ["All 40 lessons are done. A few minutes of review a day now keep everything alive.", "Все 40 уроков пройдены. Теперь несколько минут повторения в день сохранят всё, что вы выучили."],
  dueNow: ["due for review today", "на повторение сегодня"], daysDone: ["of 40 days done", "из 40 дней пройдено"], known: ["in your review list", "в списке повторения"],
  plan: ["The plan", "План"], week: ["Week", "Неделя"], day: ["Day", "День"], test: ["test", "тест"], exam: ["exam", "экзамен"],
  s1: ["Words", "Слова"], s2: ["Grammar", "Правила"], s3: ["Dialogue", "Диалог"], s4: ["Exercises", "Задания"],
  wHelp: ["Listen, repeat aloud three times, then hide the meanings and test yourself.", "Слушайте, повторите вслух три раза, потом скройте перевод и проверьте себя."],
  hide: ["Hide meanings", "Скрыть перевод"], show: ["Show meanings", "Показать перевод"], slow: ["Slow speech", "Медленная речь"],
  playAll: ["Play all", "Прослушать всё"], stop: ["Stop", "Стоп"], play: ["Play", "Прослушать"], next: ["Next", "Дальше"], back: ["Back", "Назад"],
  dHelp: ["First listen without reading the translation. Then play it line by line and repeat.", "Сначала послушайте, не глядя в перевод. Потом включайте по строке и повторяйте."],
  azNote: ["How people really speak", "Как говорят на самом деле"],
  exHelp: ["Questions:", "Вопросов:"], exRule: ["You need 80% right on the first try to finish the day. Questions you miss come back until you get them right.", "Чтобы закончить день, нужно 80% верных ответов с первого раза. Ошибки вернутся, пока вы не ответите верно."],
  begin: ["Start the exercises", "Начать упражнения"], resume: ["Continue where you stopped", "Продолжить с того же места"], again: ["Do it again", "Пройти ещё раз"],
  qmean: ["What does it mean?", "Что это значит?"], qhear: ["Listen and choose the word", "Послушайте и выберите слово"], qgap: ["Choose the right ending or word", "Выберите нужное окончание или слово"],
  qtype: ["Write it in Azerbaijani", "Напишите по-азербайджански"], qorder: ["Put the words in the normal order", "Поставьте слова в обычном порядке"], qform: ["Write the verb form", "Напишите форму глагола"],
  check: ["Check", "Проверить"], dont: ["I don't know", "Не знаю"], right: ["Right!", "Верно!"], wrong: ["Not quite. The answer is:", "Не совсем. Правильный ответ:"],
  almost: ["Right, but watch the letters:", "Верно, но следите за буквами:"], syn: ["That word fits too. Here we wanted:", "Это слово тоже подходит. Здесь мы ждали:"],
  first: ["right on the first try", "верно с первого раза"], passed: ["Day finished. The tile is painted, and the words are in your review.", "День пройден. Плитка раскрашена, слова добавлены в повторение."],
  failed: ["You need 80%. Repeat the grammar step and try again: the second time is much easier.", "Нужно 80%. Повторите шаг грамматики и попробуйте снова: второй раз намного легче."],
  missed: ["Repeat these", "Повторите это"], best: ["Best result", "Лучший результат"], nextDay: ["Next day", "Следующий день"], toCourse: ["Back to the course", "Вернуться к курсу"], leave: ["Leave", "Выйти"],
  rvHelp: ["Everything you learn comes back just before you would forget it: after 1 day, after 4 days, and then at longer and longer gaps, up to a year. What you forget returns sooner. Try hard to remember before you answer: that effort is what makes it stay.", "Всё, что вы учите, возвращается перед тем, как забыться: через 1 день, через 4 дня, потом всё реже, до одного раза в год. Забытое возвращается раньше. Старайтесь вспомнить до ответа: именно это усилие закрепляет слово."],
  rvNone: ["Nothing to review yet. Finish your first lesson, and its words will come here.", "Повторять пока нечего. Пройдите первый урок, и его слова появятся здесь."],
  rvDone: ["Today's review is done. The next one comes tomorrow or later.", "На сегодня всё повторено. Следующее повторение завтра или позже."],
  rvStart: ["Start review", "Начать повторение"], rvExtra: ["Practise my 15 weakest anyway", "Всё равно повторить 15 самых слабых"],
  tHelp: ["Choose a verb and a tense. The whole table changes, so you can see how the endings work.", "Выберите глагол и время. Меняется вся таблица, и видно, как работают окончания."],
  verb: ["Verb", "Глагол"], own: ["or type any verb ending in -maq / -mək", "или введите любой глагол на -maq / -mək"], tense: ["Tense", "Время"],
  yes: ["Yes", "Да"], no: ["No", "Нет"], asks: ["A question has the same form. Only your voice goes up at the end: Gəlirsən?", "Вопрос имеет ту же форму. Только голос поднимается в конце: Gəlirsən?"], signal: ["Often with", "Часто с"], learnt: ["Taught on day", "Урок: день"],
  drill: ["Drill the endings", "Тренировка окончаний"], drillHelp: ["12 forms to write. Choose which tenses to mix.", "12 форм, которые нужно написать. Выберите, какие времена смешать."], drillStart: ["Start the drill", "Начать тренировку"],
  harm: ["Vowel harmony", "Гармония гласных"], cases: ["All the cases", "Все падежи"],
  find: ["Search in Azerbaijani, English, Russian or Turkish", "Поиск по-азербайджански, по-русски, по-английски, по-турецки"], allDays: ["All days", "Все дни"], shown: ["Words:", "Слов:"],
  phHelp: ["All the sentences from “Speak today”, sorted by situation. The number is the day that teaches it.", "Все фразы из шага «Говорим сегодня», по ситуациям. Число показывает день, когда её учат."],
  tkLead: ["The two languages are close, so what you know of Turkish helps. This page shows where the differences are.", "Эти языки близки, и ваш турецкий помогает. Здесь видно, где разница."],
  tkSounds: ["Letters and sounds", "Буквы и звуки"], tkLet: ["**ə** is a wide \"a\" as in \"cat\". **x** is a strong h, as in \"loch\". **q** is a hard g: qapı sounds like \"gapı\". Where Turkish has k at the start of a word, Azerbaijani often has q: kız, **qız**. Where Turkish has b in ben and bin, Azerbaijani has m: **mən**, **min**.", "**ə** это открытое «э», почти «я» в слове «мять». **x** это русское «х». **q** это твёрдое «г»: qapı звучит как «гапы». Где в турецком слово начинается на k, здесь часто q: kız, **qız**. Где в турецком b в ben и bin, здесь m: **mən**, **min**."],
  tkTraps: ["Same word, different meaning", "Одно слово, разный смысл"], tkWords: ["Course words that differ from Turkish", "Слова курса, которые отличаются от турецких"], tkGram: ["The same sentence in both", "Одно и то же на двух языках"], voiceNote: ["The voice in this app is a computer voice built from a Turkish one, using Azerbaijani sounds. It has a slight accent, so copy real people whenever you can.", "Голос в приложении компьютерный: он сделан из турецкого и произносит азербайджанские звуки. У него есть лёгкий акцент, поэтому чаще подражайте живым людям."],
  meaning: ["Meaning", "Значение"], inTr: ["In Turkish", "По-турецки"], inAz2: ["In Azerbaijani", "По-азерб."], word1: ["Word", "Слово"],
  prHelp: ["Your progress is saved only in this browser. To move it to another phone or computer, copy the code and paste it there.", "Прогресс хранится только в этом браузере. Чтобы перенести его на другой телефон или компьютер, скопируйте код и вставьте его там."],
  streak: ["in your study calendar", "в календаре занятий"], copy: ["Copy my code", "Скопировать код"], copied: ["Copied", "Скопировано"], paste: ["Paste a code here", "Вставьте код сюда"], restore: ["Restore", "Восстановить"], bad: ["This code doesn't work. Copy the whole code and try again.", "Код не подходит. Скопируйте его целиком и попробуйте снова."],
  restored: ["Progress restored", "Прогресс восстановлен"], reset: ["Delete my progress", "Удалить мой прогресс"], sure: ["Tap again to delete everything", "Нажмите ещё раз, чтобы удалить всё"], results: ["Your results", "Ваши результаты"], noRes: ["No finished exercises yet.", "Пройденных упражнений пока нет."],
  noVoice: ["There is no voice for this text.", "Для этого текста нет голоса."]
};
const t = k => UI[k][S.lang], L = a => a[S.lang];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cell = s => { const p = s.split("~"); return fmt(p[S.lang] ?? p[0]); };
const ear = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l6 5V4L8 9z"/><path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const say = text => Sound.can(text) ? `<button class="ear" data-say="${esc(text)}" aria-label="${t("play")}: ${esc(text)}">${ear}</button>` : "";
const tkOf = w => S.tk && w ? `<span class="tk" lang="tr" title="${t("inTr")}">${esc(w)}</span>` : "";
const table = (src, cls = "") => { const [h, ...r] = lines(src); return `<div class="scroll"><table class="${cls}"><thead><tr>${h.map(c => `<th>${cell(c)}</th>`).join("")}</tr></thead><tbody>${r.map(x => `<tr>${x.map(c => `<td>${cell(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; };
const done = n => (S.days[n]?.best ?? 0) >= PASS;
const nextDay = () => COURSE.find(d => !done(d.n))?.n;
function note(text) { const n = $("#note"); n.textContent = text; n.className = "on"; clearTimeout(note.t); note.t = setTimeout(() => n.className = "", 2600); }

/* ---------- the path of five parts ---------- */
const partsDone = n => done(n) ? steps(n) : S.parts[n] || [];
const nextPart = n => steps(n).find(p => !partsDone(n).includes(p)) || steps(n)[0];
const path = n => `<ol class="path">${steps(n).map((p, i) => { const ok = partsDone(n).includes(p); return `<li class="${ok ? "ok" : p === nextPart(n) ? "at" : ""}"><button data-go="${n}-${p}"><i>${ok ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5L19 7" fill="none" stroke="currentColor" stroke-width="3.5"/></svg>' : i + 1}</i>${t("p" + p)}</button></li>`; }).join("")}</ol>`;
const goBtn = n => { const fresh = !partsDone(n).length && !new RegExp(`^day-${n}(-|$)`).test(S.run?.id); return `<button class="btn big" data-go="${n}-${nextPart(n)}">${t(fresh ? "startNow" : "go")}</button>`; };
function openPart(n, p) {
  const id = p === PARTS ? `day-${n}` : `day-${n}-p${p}`;
  if (here !== `day-${n}`) { history.replaceState(null, "", `#day-${n}`); here = `day-${n}`; navDraw(); dayPage(n); }
  if (S.run?.id === id) drawQ(); else startRun(id, guide(COURSE[n - 1], COURSE, p));
}

/* ---------- course page ---------- */
/* One pane of a stained-glass window (şəbəkə). The stars in the corners join with the neighbours. */
const TILE = `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="g" d="M20 20L30 30M80 20L70 30M80 80L70 70M20 80L30 70M50 13V20M87 50H80M50 87V80M13 50H20M27 0H37M63 0H73M27 100H37M63 100H73M0 27V37M0 63V73M100 27V37M100 63V73"/><polygon class="p1" points="27.0,0.0 19.1,7.9 19.1,19.1 7.9,19.1 0.0,27.0 -7.9,19.1 -19.1,19.1 -19.1,7.9 -27.0,0.0 -19.1,-7.9 -19.1,-19.1 -7.9,-19.1 -0.0,-27.0 7.9,-19.1 19.1,-19.1 19.1,-7.9"/><polygon class="p2" points="13.0,0.0 9.2,3.8 9.2,9.2 3.8,9.2 0.0,13.0 -3.8,9.2 -9.2,9.2 -9.2,3.8 -13.0,0.0 -9.2,-3.8 -9.2,-9.2 -3.8,-9.2 -0.0,-13.0 3.8,-9.2 9.2,-9.2 9.2,-3.8"/><polygon class="p1" points="127.0,0.0 119.1,7.9 119.1,19.1 107.9,19.1 100.0,27.0 92.1,19.1 80.9,19.1 80.9,7.9 73.0,0.0 80.9,-7.9 80.9,-19.1 92.1,-19.1 100.0,-27.0 107.9,-19.1 119.1,-19.1 119.1,-7.9"/><polygon class="p2" points="113.0,0.0 109.2,3.8 109.2,9.2 103.8,9.2 100.0,13.0 96.2,9.2 90.8,9.2 90.8,3.8 87.0,0.0 90.8,-3.8 90.8,-9.2 96.2,-9.2 100.0,-13.0 103.8,-9.2 109.2,-9.2 109.2,-3.8"/><polygon class="p1" points="127.0,100.0 119.1,107.9 119.1,119.1 107.9,119.1 100.0,127.0 92.1,119.1 80.9,119.1 80.9,107.9 73.0,100.0 80.9,92.1 80.9,80.9 92.1,80.9 100.0,73.0 107.9,80.9 119.1,80.9 119.1,92.1"/><polygon class="p2" points="113.0,100.0 109.2,103.8 109.2,109.2 103.8,109.2 100.0,113.0 96.2,109.2 90.8,109.2 90.8,103.8 87.0,100.0 90.8,96.2 90.8,90.8 96.2,90.8 100.0,87.0 103.8,90.8 109.2,90.8 109.2,96.2"/><polygon class="p1" points="27.0,100.0 19.1,107.9 19.1,119.1 7.9,119.1 0.0,127.0 -7.9,119.1 -19.1,119.1 -19.1,107.9 -27.0,100.0 -19.1,92.1 -19.1,80.9 -7.9,80.9 -0.0,73.0 7.9,80.9 19.1,80.9 19.1,92.1"/><polygon class="p2" points="13.0,100.0 9.2,103.8 9.2,109.2 3.8,109.2 0.0,113.0 -3.8,109.2 -9.2,109.2 -9.2,103.8 -13.0,100.0 -9.2,96.2 -9.2,90.8 -3.8,90.8 -0.0,87.0 3.8,90.8 9.2,90.8 9.2,96.2"/><polygon class="p3" points="50,-13 63,0 50,13 37,0"/><polygon class="p3" points="100,37 113,50 100,63 87,50"/><polygon class="p3" points="50,87 63,100 50,113 37,100"/><polygon class="p3" points="0,37 13,50 0,63 -13,50"/><polygon class="m" points="81.0,50.0 71.9,59.1 71.9,71.9 59.1,71.9 50.0,81.0 40.9,71.9 28.1,71.9 28.1,59.1 19.0,50.0 28.1,40.9 28.1,28.1 40.9,28.1 50.0,19.0 59.1,28.1 71.9,28.1 71.9,40.9"/></svg>`;
/* The one next thing to do: review first, then the lesson, then rest. */
function todayBox(n) {
  const d = reviews().length, late = waiting().length - d, m = minutes(), full = m >= S.goal, heavy = !d && late > LIMIT[S.goal] / 4, stop = full ? "enough2" : n && newDone(nextPart(n)) ? "newDone" : heavy ? "heavy" : shaky() && today().r ? "shaky" : "";
  const lesson = n ? `<button class="btn quiet" data-go="${n}-${nextPart(n)}">${t(d ? "thenLesson" : "further")}</button>` : "";
  const meter = `<div class="daygoal"><div class="meter"><i style="width:${Math.min(100, 100 * m / S.goal)}%"></i></div><p>${t("soFar")} <b>${m}</b> / ${S.goal} ${t("min")}</p></div>`;
  if (d) return `${meter}<p>${t("first1")}</p><p class="tools"><button class="btn big" data-review="1">${t("warm")}: ${d}</button>${lesson}</p>`;
  if (stop) return `${meter}<h3>${t("enough1")}</h3><p>${t(stop)}</p><p class="tools">${lesson}</p>`;
  return meter + (n ? goBtn(n) : `<p>${t("rvDone")}</p>`);
}
function missionBox() {
  const n = Math.max(0, ...COURSE.filter(d => partsDone(d.n).includes(7)).map(d => d.n)), w = SAYINGS.find(x => x.day === n);
  if (!w) return "";
  return `<section class="mission"><h2>${t("mission")}</h2><p>${t(S.did[n] ? "didYes" : "mission2")}</p><p class="line2">${say(w.tr)}<b lang="az">${esc(w.tr)}</b> <span>${esc(L(w.m))}</span></p>${S.did[n] ? "" : `<button class="btn quiet" data-did="${n}">${t("did")}</button>`}</section>`;
}
function coursePage() {
  const n = nextDay();
  view.innerHTML = `<section class="hero"><div class="front"><h1>${t("h1")}</h1><p>${t(n ? "lead" : "allDone")}</p>
    ${n ? `<h2>${t("day")} ${n}: ${esc(L(COURSE[n - 1].title))}</h2>` : ""}${todayBox(n)}${n === 1 ? `<p class="lv"><button class="btn quiet" data-level="1">${t("level")}</button></p>` : ""}</div><div class="rest">${n ? path(n) : ""}${n && !partsDone(n).length ? `<p><button class="btn quiet" data-go="${n}-${PARTS}">${t("knowDay")}</button></p>` : ""}${n > 1 && n < 30 ? `<p><button class="hintbtn" data-level="1">${t("level")}</button></p>` : ""}</div><div class="side">
    <div class="pace"><span>${t("goal")}</span><div class="tabs">${[15, 30].map(g => `<button data-goal="${g}" aria-pressed="${g === S.goal}">${g} ${t("min")}</button>`).join("")}</div><small>${t("goal" + S.goal)}</small></div>
    <div class="pace"><label class="tick"><input type="checkbox" id="help" data-help="1" ${S.help ? "checked" : ""}> ${t("help")}</label><small>${t(S.help ? "helpOn" : "helpOff")}</small></div>
    <div class="pace"><label class="tick"><input type="checkbox" id="tk" ${S.tk ? "checked" : ""}> ${t("tkOn")}</label><small>${t("tkHelp")}</small></div>${missionBox()}</div>
    <div class="wall">${COURSE.map(x => `<a href="#day-${x.n}" class="tile ${done(x.n) ? "done" : ""} ${x.n === n ? "now" : ""}" aria-label="${t("day")} ${x.n}: ${esc(L(x.title))}">${TILE}<span>${x.n}</span></a>`).join("")}</div></section>
    <h2>${t("plan")}</h2><div class="plan">${[[1, 7], [8, 14], [15, 21], [22, 28], [29, 35], [36, 40]].map(([a, b], i) => `<section><h3>${t("week")} ${i + 1}</h3><ol start="${a}">${COURSE.slice(a - 1, b).map(x =>
      `<li class="${done(x.n) ? "done" : ""}"><a href="#day-${x.n}">${esc(L(x.title))}</a>${x.test ? ` <small>${t(x.test === 2 ? "exam" : "test")}</small>` : ""}${S.days[x.n] && !S.days[x.n].lv ? ` <small class="pc">${S.days[x.n].best}%</small>` : ""}</li>`).join("")}</ol></section>`).join("")}</div>`;
}

/* ---------- lesson ---------- */
let step = 1, hidden = false, lastDay = 0;
function dayPage(n) {
  const d = COURSE[n - 1];
  if (n !== lastDay) { step = 1; hidden = false; lastDay = n; }
  view.innerHTML = `<div class="lesson"><header class="band"><p class="crumb"><a href="#course">${t("course")}</a> · ${t("day")} ${n}</p><h1>${esc(L(d.title))}</h1><p class="goal">${esc(L(d.goal))}</p></header>
    <div id="body">${path(n)}${goBtn(n)}</div>
    <section class="notes"><h2>${t("notes")}</h2><p>${t("notesHelp")}</p><div class="steps" role="tablist">${[1, 2, 3].map(i => `<button role="tab" id="step-${i}" aria-selected="${i === step}" data-step="${i}">${t("s" + i)}</button>`).join("")}</div><div id="sheet"></div></section></div>`;
  lessonBody(d);
}
const slowBox = () => `<label class="tick"><input type="checkbox" id="slow" ${S.slow ? "checked" : ""}> ${t("slow")}</label>`;
const hideBtn = () => `<button class="btn quiet" id="hide">${t(hidden ? "show" : "hide")}</button>`;
const pair = s => `<li>${say(s[0])}<div><b lang="az">${esc(s[0])}</b><span class="mean">${esc(s[1 + S.lang])}</span></div></li>`;
function lessonBody(d) {
  Sound.stop();
  const b = $("#sheet");
  $$("[data-step]").forEach(x => x.setAttribute("aria-selected", +x.dataset.step === step));
  b.className = hidden && (step === 1 || step === 3) ? "hiding" : "";
  if (step === 1) b.innerHTML = `<p>${t("wHelp")}</p><p class="tools">${hideBtn()}${slowBox()}</p><ul class="wordlist">${lines(d.words).map(w =>
    `<li>${say(w[0])}<div><b lang="az">${esc(w[0])}</b><span class="mean">${esc(w[1 + S.lang])}</span></div>${tkOf(w[3])}</li>`).join("")}</ul>`;
  if (step === 2) b.innerHTML = d.grammar.map(g => `<section class="rule"><h2>${esc(L(g.h))}</h2><p>${fmt(L(g.p))}</p>${g.t ? table(g.t) : ""}${g.ex ? `<ul class="examples">${lines(g.ex).map(pair).join("")}</ul>` : ""}</section>`).join("");
  if (step === 3) b.innerHTML = `<h2>${esc(L(d.dialog.t))}</h2><p>${t("dHelp")}</p><p class="tools"><button class="btn quiet" id="all">${t("playAll")}</button>${hideBtn()}${slowBox()}</p>
    <ul class="talk">${lines(d.dialog.l).map(l => `<li class="who${l[0]}">${say(l[1])}<div><b lang="az">${esc(l[1])}</b><span class="mean">${esc(l[2 + S.lang])}</span></div></li>`).join("")}</ul>
    <aside><h3>${t("azNote")}</h3><p>${fmt(L(d.note))}</p></aside>`;
  if ($("#hide")) $("#hide").onclick = () => { hidden = !hidden; b.classList.toggle("hiding", hidden); $("#hide").textContent = t(hidden ? "show" : "hide"); };
  if ($("#slow")) $("#slow").onchange = e => { S.slow = e.target.checked; save(); };
  if ($("#all")) $("#all").onclick = playAll;
}
let playing = false;
async function playAll() {
  const b = $("#all");
  if (playing) { playing = false; Sound.stop(); return; }
  playing = true; b.textContent = t("stop");
  for (const li of $$(".talk li")) {
    if (!playing || !li.isConnected) break;
    li.classList.add("on");
    await Sound.say($(".ear", li).dataset.say, S.slow);
    await new Promise(r => setTimeout(r, 350));
    li.classList.remove("on");
  }
  playing = false; b.textContent = t("playAll");
}

/* ---------- exercises (lessons, review and verb drill share this) ----------
   run: {id, q: questions, i: position, n: first-round size, ok: right first time, bad: [answers missed]} */
function startRun(id, q) { S.run = {id, q, i: 0, n: q.filter(x => !CARDS.includes(x.k)).length, ok: 0, bad: []}; save(); drawQ(); }
const LETTERS = ["ə", "ç", "ğ", "ı", "ö", "ş", "ü"];
/* Everything in a run fills the screen: progress on top, one thing in the middle, one button at the bottom. */
const shell = (R, kind, body, foot) => {
  document.body.className = "focus"; Sound.stop(); playing = false;
  view.innerHTML = `<div class="quiz"><div class="top"><button id="quit" aria-label="${t("leave")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button><div class="meter"><i style="width:${100 * R.i / R.q.length}%"></i></div></div><div class="stage"><p class="kind">${t(kind)}</p>${body}</div><div id="fb" aria-live="polite">${foot}</div></div>`;
  Voice.stop(); tick(true); $("#quit").onclick = route; scrollTo(0, 0);
};
/* Long explanations are cut into short paragraphs of two sentences, never inside bold text. */
function paras(text) {
  const out = [""]; let n = 0;
  for (const x of text.split(/(?<=[^\d][.!?]) (?=[A-ZА-ЯЁ*])/)) {
    const open = (out[out.length - 1].match(/\*\*/g) || []).length % 2;
    if (n >= 2 && !open) { out.push(x); n = 1; } else { out[out.length - 1] += (n ? " " : "") + x; n++; }
  }
  return out.map(x => `<p>${fmt(x)}</p>`).join("");
}
function drawCard(R, c) {
  let kind = "c" + c.k, h = "";
  const reads = x => `<small>${t("reads")} ${esc(L(readAz(x)))}</small>`;
  const tk = c.tk && S.tk ? `<small>${t("inTk")} <span lang="tr">${esc(c.tk)}</span></small>` : "";
  if (c.both) { kind = "cboth"; h = `<div class="flash"><p>${esc(L(c.m))}</p>${say(c.tr)}<b lang="az">${esc(c.tr)}</b>${reads(c.tr)}${tk}</div>`; }
  else if (c.heard) { kind = "cheard"; h = `<div class="flash">${say(c.tr)}<b lang="az">${esc(c.tr)}</b>${reads(c.tr)}<p>${esc(L(c.m))}</p>${c.book ? `<small>${t("book")} <span lang="az">${esc(c.book)}</span></small>` : ""}</div>`; }
  else if (c.k === "word") h = `<div class="flash">${say(c.tr)}<b lang="az">${esc(c.tr)}</b>${reads(c.tr)}<p>${esc(L(c.m))}</p>${c.ex ? `<div class="sample">${say(c.ex.tr)}<div><i lang="az">${esc(c.ex.tr)}</i><span>${esc(L(c.ex.m))}</span></div></div>` : ""}${tk}</div>`;
  if (c.k === "rule") h = `<h2>${esc(L(c.h))}</h2><div class="read">${paras(L(c.p))}</div>`;
  if (c.k === "table") h = `<h2>${esc(L(c.h))}</h2>${table(c.t)}`;
  if (c.k === "ex") h = `<h2>${esc(L(c.h))}</h2><ul class="examples">${c.e.map(x => pair([x.tr, ...x.m])).join("")}</ul>`;
  if (c.k === "note") { kind = "azNote"; h = `<div class="read">${paras(L(c.p))}</div>`; }
  if (c.k === "story") h = `<h2>${esc(L(c.h))}</h2><p class="tools"><button class="btn quiet" id="all">${t("playAll")}</button><button class="btn quiet" id="mean">${t("show")}</button></p><ul class="examples talk plain hiding" id="tale">${c.l.map(x => pair([x.tr, ...x.m])).join("")}</ul>`;
  if (c.k === "chat") h = `<h2>${esc(L(c.h))}</h2><ul class="talk"></ul>`;
  const back = R.i && CARDS.includes(R.q[R.i - 1].k);
  shell(R, kind, h, `<div class="foot">${back ? `<button class="btn quiet" id="prev">${t("back")}</button>` : ""}<button class="btn" id="on">${t("go")}</button></div>`);
  const on = () => { R.i++; save(); drawQ(); };
  if (back) $("#prev").onclick = () => { R.i--; save(); drawQ(); };
  $("#on").onclick = on; $("#on").focus({preventScroll: true});
  if (c.k === "word") Sound.say(c.tr, S.slow);
  if (c.k === "story") { $("#all").onclick = playAll; $("#mean").onclick = () => $("#mean").textContent = t($("#tale").classList.toggle("hiding") ? "show" : "hide"); }
  if (c.k === "chat") {
    let i = 0;
    const more = () => {
      if (i === c.l.length) return on();
      const x = c.l[i++];
      $(".talk").insertAdjacentHTML("beforeend", `<li class="who${x.who}">${say(x.tr)}<div><b lang="az">${esc(x.tr)}</b><span class="mean">${esc(L(x.m))}</span></div></li>`);
      Sound.say(x.tr, S.slow); $("#fb").scrollIntoView({block: "end"}); scrollTo(0, document.body.scrollHeight);
    };
    more(); $("#on").onclick = more;
  }
}
const mic = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
/* Listens after a tap on button b. Resolves to the texts, or null when the microphone failed (the reason is shown in box). */
async function hear(b, box, partial) {
  if (b.classList.contains("live")) { Voice.stop(); return null; }
  Sound.stop(); b.classList.add("live"); box.textContent = t("listening");
  try { const x = await Voice.listen(p => { if (p && b.isConnected) partial(p); }); S.mic = 1; if (!x.length && b.isConnected) box.textContent = t("nothing"); return b.isConnected ? x : null; }
  catch (e) { if (b.isConnected) box.textContent = t({again: "micAgain", busy: "micBusy"}[e] || "micOff"); if (b.isConnected && !Voice.on()) b.dispatchEvent(new Event("off")); return null; }
  finally { b.classList.remove("live"); }
}
const own = new Audio(), ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), noMicText = () => t(ios ? "micIos" : "micOff");
/* Saying a sentence from memory. The answer is only shown after the learner has said or typed something, or used up the hints. */
function drawSpeak(R, q) {
  const words = q.tr.split(" "), hints = words.length > 1 ? [`${words[0]} …`, words.map((w, i) => i % 2 ? w.replace(/(?<=^\p{L})\p{L}+/u, "…") : w).join(" ")] : [`${q.tr.slice(0, 2)}…`, `${q.tr.slice(0, Math.ceil(q.tr.length * .6))}…`];
  let used = 0, mode = Voice.on() && !S.rec && !ios ? "mic" : Voice.canRecord() ? "rec" : "type", mine = "";
  shell(R, q.role ? "qrole" : "qspeak", `${q.said ? `<div class="talk"><div class="bubble">${say(q.said)}<b lang="az">${esc(q.said)}</b></div></div><p class="hint">${t("youSay")}</p>` : ""}<p class="ask">${esc(L(q.m))}</p>
    <p class="hint" id="clue" lang="az"></p><div id="shown"></div>`, "");
  if (q.said) Sound.say(q.said, S.slow);
  const end = good => { own.pause(); if (mine) URL.revokeObjectURL(mine); score(q, good, q.a); drawQ(); };
  // Where speech cannot be recognised: the right sentence, then the learner's own recording, who then judges.
  const compare = url => {
    $("#shown").innerHTML = "";
    $("#fb").innerHTML = `<div class="fb same"><p><b>${t("cmp")}</b></p><p class="full" lang="az">${say(q.tr)}<span>${esc(q.tr)}</span></p><button class="btn quiet" id="me">${t("mine")}</button>
      <div class="foot"><button class="btn quiet" id="no">${t("notyet")}</button><button class="btn" id="yes">${t("same2")}</button></div></div>`;
    const me = () => { Sound.stop(); own.src = url; own.play().catch(() => {}); };
    $("#me").onclick = me; $("#yes").onclick = () => end(true); $("#no").onclick = () => end(false);
    const b = $("#me"); Sound.say(q.tr, S.slow).then(done => { if (done && b.isConnected) setTimeout(() => b.isConnected && me(), 300); });
  };
  const result = (good, x, told) => {
    Voice.stop();
    $("#shown").innerHTML = "";
    $("#fb").innerHTML = `<div class="fb ${good ? "good" : "bad"}"><p><b>${t(good ? "right" : told ? "nowSay" : "wrong")}</b></p>${x && x.text && !good ? `<p>${t("iHeard")} <i lang="az">${esc(x.text)}</i></p>` : ""}
      <p class="full" lang="az">${say(q.tr)}<span>${x && !good ? x.words.map(([w, on]) => `<span class="${on ? "yes" : "miss"}">${esc(w)}</span>`).join(" ") : esc(q.tr)}</span></p>
      <div class="foot">${mine ? `<button class="btn quiet" id="me">${t("mine")}</button>` : ""}${good || told ? "" : `<button class="btn quiet" id="was">${t("wasRight")}</button>`}<button class="btn" id="on">${t("go")}</button></div></div>`;
    Sound.say(q.tr, S.slow);
    $("#on").onclick = () => end(good); $("#on").focus({preventScroll: true});
    if ($("#was")) $("#was").onclick = () => end(true);
    if ($("#me")) $("#me").onclick = () => { Sound.stop(); own.src = mine; own.play().catch(() => {}); };
  };
  const tried = texts => judged(spoken(texts, q.tr));
  const judged = x => {
    if (x.ok) return result(true, x);
    // First an honest report without the answer, then the choice: once more, or see it.
    $("#shown").innerHTML = `<div class="heard">${x.text ? `<p>${t("iHeard")} <i lang="az">${esc(x.text)}</i></p>` : ""}<p>${t(x.text ? "almostSaid" : "clear")} <b>${x.n} / ${x.words.length}</b></p></div>`;
    controls(x);
  };
  const controls = x => {
    const help = `<button class="btn quiet" id="hint">${t(used === 0 ? "hint" : used < hints.length ? "moreHint" : "tellMe")}</button>`;
    $("#fb").innerHTML = mode === "rec"
      ? `<div class="micbox"><button id="mic" class="mic" aria-label="${t("recHelp")}">${mic}</button><p id="state" role="status">${t("recHelp")}</p>${S.rec > 1 ? "" : `<small>${t("recWhy")}</small>`}</div><div class="foot">${x ? `<button class="btn quiet" id="see">${t("reveal")}</button>` : ""}${help}</div><p class="links"><button class="hintbtn" id="kb">${t("typeIt")}</button><a class="hintbtn" href="#mictest">${t("micTest")}</a></p>`
      : mode === "type"
      ? `<p class="hint" id="state">${Voice.on() || Voice.canRecord() ? "" : noMicText()}</p><form id="sf"><input id="answer" lang="az" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${t("qspeak")}"></form><div class="foot">${x ? `<button class="btn quiet" id="see">${t("reveal")}</button>` : help}<button class="btn" form="sf">${t("check")}</button></div>`
      : `<div class="micbox"><button id="mic" class="mic" aria-label="${t("speakNow")}">${mic}</button><p id="state" role="status">${t(x ? "tryAgain" : "speakNow")}</p>${S.mic ? "" : `<small>${t("micAsk")}</small>`}</div><div class="foot">${x ? `<button class="btn quiet" id="see">${t("reveal")}</button>` : ""}${help}</div><button class="hintbtn" id="kb">${t("typeIt")}</button>`;
    if ($("#see")) $("#see").onclick = () => result(false, x);
    if ($("#hint")) $("#hint").onclick = () => {
      q.hinted = 1;
      if (used >= hints.length) { $("#clue").textContent = ""; return result(false, null, true); }
      $("#clue").textContent = hints[used++]; $("#hint").textContent = t(used < hints.length ? "moreHint" : "tellMe");
    };
    if ($("#kb")) $("#kb").onclick = () => { Voice.stop(); mode = "type"; controls(x); };
    if (mode === "type") { $("#answer").focus({preventScroll: true}); $("#sf").onsubmit = e => { e.preventDefault(); const v = $("#answer").value.trim(); if (v) tried([v]); }; return; }
    const b = $("#mic");
    if (mode === "rec") {
      if (S.rec > 1) Voice.warm();
      b.onclick = async () => {
        if (b.classList.contains("live")) return Voice.stop();
        Sound.stop(); own.pause(); b.classList.add("live"); $("#state").textContent = t("recOn");
        let got; try { got = await Voice.record(v => b.style.setProperty("--v", v)); } catch (e) { if (b.isConnected) { if (Voice.canRecord()) { b.classList.remove("live"); $("#state").textContent = t("micBusy"); } else { mode = "type"; controls(x); } } return; }
        if (!b.isConnected) return URL.revokeObjectURL(got.url);
        b.classList.remove("live"); if (!got.spoke) { URL.revokeObjectURL(got.url); $("#state").textContent = t("nothing"); return; }
        if (mine) URL.revokeObjectURL(mine); mine = got.url;
        $("#fb").innerHTML = `<div class="micbox"><p id="state" role="status">${t("checking")}</p><div class="meter"><i id="load" style="width:0"></i></div></div><button class="hintbtn" id="ear">${t("byEar")}</button>`;
        const here = $("#ear"); here.onclick = () => compare(mine);
        try {
          const y = await Voice.judge(got.pcm, q.tr, p => { if (here.isConnected) { $("#state").textContent = `${t("getting")} · ${Math.round(100 * p)}%`; $("#load").style.width = `${100 * p}%`; if (p >= 1) $("#state").textContent = t("checking"); } });
          S.rec = 2; save(); if (here.isConnected) judged({...y, n: y.words.filter(w => w[1]).length, text: ""});
        } catch (e) { if (here.isConnected) compare(mine); }
      };
      return;
    }
    b.addEventListener("off", () => { if (Voice.canRecord()) { mode = "rec"; S.rec ||= 1; save(); } else mode = "type"; controls(x); });
    b.onclick = async () => { const got = await hear(b, $("#state"), p => { $("#state").innerHTML = `<i lang="az">${esc(p)}</i>`; }); if (got && got.length) { save(); tried(got); } };
  };
  controls();
}
function drawQ() {
  const R = S.run, q = R.q[R.i];
  if (!q) return endRun();
  Sound.ready(R.q.slice(R.i, R.i + 6).flatMap(x => [x.tr, x.said, x.ex?.tr, x.full, ...[x.a].flat().filter(y => typeof y === "string"), ...(x.l || x.e || []).map(y => y.tr)]).filter(Boolean));
  if (CARDS.includes(q.k)) return drawCard(R, q);
  const M = Array.isArray(q.o?.[0]), opts = o => `<div class="opts">${o.map((x, i) => `<button class="opt" data-i="${i}">${esc(x)}</button>`).join("")}</div>`;
  const tip = q.tip ? `<p class="hint">${t("tip")} <b lang="az">${esc(q.a[0])}</b>, ${S.lang ? `${t("letters")} ${norm(q.a).replace(/ /g, "").length}` : `${norm(q.a).replace(/ /g, "").length} ${t("letters")}`}</p>` : "";
  const typing = `${tip}<form id="f"><input id="answer" lang="az" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${t("qtype")}"><div class="keys">${LETTERS.map(c => `<button type="button" data-key="${c}">${c}</button>`).join("")}${Voice.on() && !S.rec && !ios && !["form", "dict"].includes(q.k) ? `<button type="button" id="mic2" aria-label="${t("speakNow")}">${mic}</button>` : ""}</div><p class="hint" id="state2" role="status"></p>${["type", "cloze", "dict"].includes(q.k) && !q.tip ? `<button type="button" class="hintbtn" id="hint">${t("hint")}</button>` : ""}</form>`;
  const dont = `<button type="button" class="btn quiet" id="dont">${t("dont")}</button>`;
  const foot = q.k === "write" ? `<div class="foot"><button type="button" class="btn quiet" id="dont">${t("model")}</button><button class="btn" form="f">${t("check")}</button></div>` : ["type", "form", "cloze", "dict"].includes(q.k) ? `<div class="foot">${dont}<button class="btn" form="f">${t("check")}</button></div>` : q.k === "guess" ? `<div class="foot"><button class="btn quiet" id="dont">${t("dontYet")}</button></div>` : q.k === "order" ? `<div class="foot">${dont}<button class="btn" id="ok" disabled>${t("check")}</button></div>` : "";
  let h = "";
  if (q.k === "mean") h = `<p class="ask" lang="az">${say(q.tr)}${esc(q.tr)}</p>${opts(q.o.map(L))}`;
  if (q.k === "guess") h = `<p class="ask" lang="az">${say(q.tr)}${esc(q.tr)}</p>${opts(q.o.map(L))}`;
  if (q.k === "catch") h = `<p class="ask">${say(q.tr)}</p>${opts(q.o.map(L))}`;
  if (q.k === "speak") return drawSpeak(R, q);
  const scene = q.sit ? `<p class="sit">${esc(L(q.sit))}</p><div class="talk"><div class="bubble">${say(q.said)}<b lang="az">${esc(q.said)}</b></div></div>` : "";
  if (q.k === "reply") h = scene + opts(q.o);
  if (q.k === "write") h = `${scene}<p class="hint">${t("enough")}</p>${typing}`;
  if (q.k === "read") h = `<p class="ask" lang="az">${esc(q.tr)}</p>${opts(q.o)}`;
  if (q.k === "cloze") h = `<p class="ask" lang="az">${esc(q.s).replace("___", '<i class="gap"></i>')}</p><p class="hint">${esc(L(q.m))}<br><b>${esc(L(q.g))}</b></p>${typing}`;
  if (q.k === "hmean" || q.k === "hcatch") h = `<p class="ask" lang="az">${say(q.tr)}${q.k === "hcatch" && Sound.can(q.tr) ? "" : esc(q.tr)}</p>${opts(q.o.map(L))}`;
  if (q.k === "trap") h = `<p class="ask" lang="az">${say(q.tr)}${esc(q.tr)}</p>${opts(q.o.map(L))}`;
  if (q.k === "bridge") h = `<p class="ask" lang="tr">${esc(q.s)}</p><p class="hint">${esc(L(q.m))}</p>${opts(q.o)}`;
  if (q.k === "dict") h = `<p class="ask">${say(q.tr)} <button class="btn quiet" id="slowly">${t("slow")}</button></p>${typing}`;
  if (q.k === "hear") h = `<p class="ask">${say(q.tr)}</p>${opts(q.o)}`;
  if (q.k === "gap") h = `<p class="ask" lang="az">${esc(q.s).replace("___", '<i class="gap"></i>')}</p><p class="hint">${esc(L(q.m))}</p>${opts(q.o)}`;
  if (q.k === "type") h = `<p class="ask">${esc(L(q.m))}</p>${typing}`;
  if (q.k === "form") h = `<p class="ask" lang="az">${esc(q.p)} + ${esc(q.v)}</p><p class="hint">${esc(L(q.m))}</p>${typing}`;
  if (q.k === "order") h = `<p class="hint">${esc(L(q.m))}</p><div class="line" id="line" lang="az"></div><div class="chips" id="chips" lang="az"></div>`;
  shell(R, "q" + q.k, h, foot);
  const blind = ["hear", "catch", "hcatch", "dict"].includes(q.k) ? q.tr : "";
  if (blind) {
    $(".stage").insertAdjacentHTML("beforeend", `<details class="nohear"><summary>${t("noHear")}</summary><p>${t("noHear1")}</p><p class="tools"><button class="btn quiet" id="way">${t("noHear2")}</button><button class="btn quiet" id="text">${t("noHear3")}</button></p></details>`);
    $("#way").onclick = () => { Sound.other(); Sound.say(blind, S.slow); };
    $("#text").onclick = () => { q.hinted = 1; $("#text").outerHTML = `<b class="shown" lang="az">${esc(blind)}</b>`; };
  }
  if (q.k === "guess") { Sound.say(q.tr, S.slow); $("#dont").onclick = () => answer("no"); }
  if (["hear", "catch", "hmean", "hcatch", "dict", "trap"].includes(q.k)) Sound.say(q.tr, S.slow);
  if ($("#slowly")) $("#slowly").onclick = () => Sound.say(q.tr, true);
  if (q.sit) Sound.say(q.said, S.slow);
  $$(".opt").forEach(b => b.onclick = () => {
    const v = q.o[b.dataset.i], good = M ? v[0] === q.a[0] : v === q.a;
    $$(".opt").forEach((x, i) => { x.disabled = true; const w = q.o[i]; if (M ? w[0] === q.a[0] : w === q.a) x.classList.add("good"); });
    if (!good) b.classList.add("bad");
    answer(good ? "ok" : "no");
  });
  if ($("#f")) {
    const inp = $("#answer"); inp.focus({preventScroll: true});
    $$("[data-key]").forEach(b => b.onclick = () => { inp.setRangeText(b.dataset.key, inp.selectionStart, inp.selectionEnd, "end"); inp.focus(); });
    const go = v => {
      if ($(".fb")) return;
      if (q.k === "write") { $$("input,button", $("#f")).forEach(x => x.disabled = true); return answer(checkOwn(v, q), v); }
      let r = q.k === "dict" ? checkDict(v, q.a) : check(v, q.a);
      if (r === "no" && (q.k === "type" || q.k === "cloze") && synonym(v, BY[q.tr], WORDS)) r = "syn";
      $$("input,button", $("#f")).forEach(x => x.disabled = true); answer(r);
    };
    $("#f").onsubmit = e => { e.preventDefault(); if (inp.value.trim()) go(inp.value); else inp.focus(); };
    $("#dont").onclick = () => go("");
  }
  if ($("#mic2")) $("#mic2").onclick = async () => { const got = await hear($("#mic2"), $("#state2"), p => { $("#answer").value = p; }); if (got && got.length) { $("#answer").value = (q.k === "write" ? got : got.filter(x => check(x, q.a) === "ok").concat(got))[0]; $("#state2").textContent = ""; } };
  if ($("#hint")) $("#hint").onclick = () => { q.hinted = 1; $("#hint").outerHTML = `<p class="hint">${t("tip")} <b lang="az">${esc(q.k === "dict" ? q.a.split(" ")[0] : q.a.slice(0, 2))}</b>…${S.hooks[q.tr] ? ` ${t("myHook")} ${esc(S.hooks[q.tr])}` : ""}</p>`; $("#answer").focus(); };
  if (q.k === "order") {
    let put = [];
    const draw = () => {
      const chip = (i, a) => `<button class="chip" data-${a}="${i}">${esc(q.o[i])}</button>`;
      $("#line").innerHTML = put.map(i => chip(i, "out")).join("");
      $("#chips").innerHTML = q.o.map((_, i) => put.includes(i) ? "" : chip(i, "in")).join("");
      $("#ok").disabled = put.length < q.o.length;
      $$("[data-in]").forEach(b => b.onclick = () => { put.push(+b.dataset.in); draw(); });
      $$("[data-out]").forEach(b => b.onclick = () => { put = put.filter(i => i !== +b.dataset.out); draw(); });
    };
    draw();
    const go = r => { $$(".chip,#ok,#dont").forEach(x => x.disabled = true); answer(r); };
    $("#ok").onclick = () => go(norm(put.map(i => q.o[i]).join(" ")) === norm(q.a) ? "ok" : "no");
    $("#dont").onclick = () => go("no");
  }
}
const fullText = q => q.full || (q.k === "write" ? q.a[0] : q.k === "read" ? `${q.tr} ${q.a}` : q.k === "gap" ? q.s.replace("___", q.a === "—" ? "" : q.a) : q.tr || q.a);
const retry = (q, again) => ({...q, again, hinted: 0, ...(q.k === "type" && again === 1 ? {tip: 1} : {}), ...(q.o ? {o: shuffle(q.o)} : {})});
/* One rung of a new word. Its next question is put a few places further on. */
function learnt(R, q, good, full) {
  const w = BY[q.tr], next = climb(q, good && !(q.hinted && q.st === "free"), S.help);
  R.i++;
  if (!good && q.st !== "guess" && !q.miss) R.bad.push([full, q.m, q.tr]);
  if (next) R.q.splice(R.i + next.gap, 0, next.q);
  else { if (!q.miss) R.ok++; (R.got ||= {})[q.tr] = q.known ? 4 : 1; }
  if (!good && q.st === "guess") R.q.splice(R.i, 0, {k: "word", tr: w.tr, m: w.m, tk: w.tk, ex: example(w)});
  // Near the end there may be nothing left in between: ask an earlier word instead.
  const old = Object.keys(R.got || {}).filter(k => k !== q.tr);
  if (next && R.q[R.i]?.tr === q.tr && good && old.length) R.q.splice(R.i, 0, {...ask(pick(old, 1)[0], {i: 1, d: ""}), again: 2});
  save();
}
/* Counts the first try, brings a missed question back later in the run, and moves the review schedule. */
function score(q, good, full) {
  const R = S.run, firstTry = !q.again;
  if (q.st) return learnt(R, q, good, full);
  if (R.id === "level") {
    // No repeats here: it only measures. Enough wrong answers on one level end the run.
    const l = R.lv?.n === q.lv ? R.lv : R.lv = {n: q.lv, a: 0, r: 0};
    l.a++; if (good) { l.r++; R.ok++; }
    R.i++; R.day = levelOf(l.a, l.r, q.lv);
    if (R.day === null) { if (l.r >= 3 && l.a === 3) { R.q.splice(R.i, 1); } } else R.q.length = R.i;
    save(); return;
  }
  if (firstTry && good) R.ok++;
  if (!good) { if (firstTry) R.bad.push([full, q.m || q.a, q.key || q.tr]); // Back after three other questions, and once more at the end.
    R.q.splice(R.i + 4, 0, retry(q, 1)); }
  else if (q.again === 1) R.q.push(retry(q, 2));
  // A review answer moves the card. In a lesson only a forgotten older item does.
  const k = q.key || q.tr, c = S.cards[k];
  if (c && firstTry && (R.id === "review" || (!good && card(c).i > 1))) S.cards[k] = grade(c, good, undefined, undefined, speed() * (q.hinted ? .6 : 1));
  if (firstTry && R.id === "review") { today().r++; S.hist = [...S.hist, good ? 1 : 0].slice(-60); }
  R.i++; save();
}
function answer(r, own) {
  const q = S.run.q[S.run.i], good = r !== "no", full = fullText(q);
  score(q, good, full);
  if (q.k === "guess" && !good) return drawQ(); // the word itself is shown next
  if (q.k === "write") {
    $("#fb").innerHTML = `<div class="fb ${good ? "good" : "bad"}"><p><b>${t(r === "ok" ? "right" : r === "almost" ? "almost" : r === "keys" ? "keys" : "models")}</b></p>${own && r !== "ok" ? `<p>${t("yours")} <i lang="az">${esc(own)}</i></p>` : ""}${q.a.map(m => `<p class="full" lang="az">${say(m)}${esc(m)}</p>`).join("")}<p>${esc(L(q.m))}</p><button class="btn" id="on">${t("go")}</button></div>`;
    Sound.say(full); $("#on").onclick = drawQ; $("#on").focus({preventScroll: true}); return;
  }
  const heard = q.k === "hmean" || q.k === "hcatch", clean = !/[=→"]/.test(full), ex = (q.k === "type" || q.k === "mean" || q.k === "hear") && BY[q.tr]?.key && example(BY[q.tr]);
  const hook = BY[q.tr]?.g && WORDS.includes(BY[q.tr]) && !good ? `<details class="hook" ${S.hooks[q.tr] ? "open" : ""}><summary>${t("hook")}</summary><p>${t("hookHelp")}</p><input id="hook" maxlength="120" value="${esc(S.hooks[q.tr] || "")}" aria-label="${t("hook")}"></details>` : "";
  const line = `<p class="full" lang="az">${clean ? say(full) : ""}${esc(full)}</p>${q.k === "type" ? "" : `<p>${esc(L(q.m || q.a))}</p>`}${heard && q.book ? `<p>${t("book")} <i lang="az">${esc(q.book)}</i></p>` : ""}${ex ? `<p class="sample"><i lang="az">${esc(ex.tr)}</i> <span>${esc(L(ex.m))}</span></p>` : ""}`;
  $("#fb").innerHTML = `<div class="fb ${good ? "good" : "bad"}"><p><b>${t(r === "ok" ? "right" : r === "almost" ? "almost" : r === "syn" ? "syn" : "wrong")}</b></p>
    ${line}${q.why ? `<p>${esc(L(q.why))}</p>` : ""}${hook}<button class="btn" id="on">${t("go")}</button></div>`;
  if ($("#hook")) $("#hook").oninput = e => { const v = e.target.value.trim(); if (v) S.hooks[q.tr] = v; else delete S.hooks[q.tr]; save(); };
  let voiced = Promise.resolve();
  if (clean && Sound.can(full) && (q.k !== "hear" || !good)) voiced = Sound.say(full);
  $("#on").onclick = drawQ; $("#on").focus({preventScroll: true});
  // A right answer needs no tap: the next question follows once the voice has finished.
  if (r === "ok" && !q.why) { const b = $("#on"), t0 = Date.now(); b.classList.add("auto"); $("#fb").onpointerdown = () => b.classList.remove("auto"); Promise.race([voiced, new Promise(f => setTimeout(f, 3500))]).then(() => setTimeout(() => { if (!b.isConnected || !b.classList.contains("auto")) return; drawQ(); view.style.pointerEvents = "none"; setTimeout(() => { view.style.pointerEvents = ""; }, 350); }, Math.max(500, 1100 - (Date.now() - t0)))); }
}
function endRun() {
  const R = S.run, pc = Math.round(100 * R.ok / R.n), step4 = /^day-(\d+)-p(\d)$/.exec(R.id), day = /^day-\d+$/.test(R.id) ? +R.id.slice(4) : 0;
  studied(); tick(); document.body.className = ""; Sound.stop();
  if (R.id === "level") return levelEnd(R.day || 1);
  const full = minutes() >= S.goal, missed = new Set(R.bad.map(b => b[2]));
  // What a step has taught goes into review, due tomorrow.
  if (step4) for (const q of R.q) { const k = q.key || (q.k === "word" ? q.tr : ""); if (item(k) && !R.got?.[k]) S.cards[k] ||= grade(null, !missed.has(k)); }
  // Words known before the lesson are asked again in four days, new ones tomorrow. Missed ones start with a slower pace.
  for (const k in R.got || {}) if (!S.cards[k]) { today().w++; S.cards[k] = {...grade({i: R.got[k] === 4 ? 1 : 0, d: iso(new Date())}, true), n: missed.has(k) ? 1 : 0, e: missed.has(k) ? 2.1 : 2.5}; }
  if (step4) {
    const n = +step4[1], p = +step4[2];
    S.parts[n] = [...new Set([...(S.parts[n] || []), p])];
    S.run = null; save(); navDraw();
    const after = steps(n).slice(steps(n).indexOf(p) + 1), to = after.find(x => !partsDone(n).includes(x)) || after[0], stop = full ? "enough2" : newDone(to) ? "newDone" : "";
    view.innerHTML = `<div class="result"><h1>${t(stop ? "enough1" : "partDone")}</h1><p>${stop ? t(stop) : `${R.ok} / ${R.n} ${t(R.got ? "byHeart" : "first")}`}</p>${path(n)}<p class="tools">${stop ? `<a class="btn big" href="#course">${t("finish")}</a><button class="btn quiet" data-go="${n}-${to}">${t("partNext")} ${t("p" + to)}</button>` : `<button class="btn big" data-go="${n}-${to}">${t("partNext")} ${t("p" + to)}</button><a class="btn quiet" href="#course">${t("pause")}</a>`}</p></div>`;
    scrollTo(0, 0); return;
  }
  const more = R.id === "review" ? reviews().length : 0;
  let msg = "", links = `${more ? `<button class="btn big" data-review="1">${t("nextSet")} ${Math.min(SET, more)}</button>` : R.id === "review" && nextDay() && !full ? `<button class="btn big" data-go="${nextDay()}-${nextPart(nextDay())}">${t("partNext")} ${t("day")} ${nextDay()}</button>` : ""}${["talk", "bridge", "dictation"].includes(R.id) ? `<a class="btn" href="#practice">${t("practice")}</a>` : ""}<a class="btn quiet" href="#course">${t("toCourse")}</a>`;
  if (day) {
    const old = S.days[day], pass = pc >= PASS;
    S.days[day] = {best: Math.max(pc, old?.best || 0), date: iso(new Date()), tries: (old?.tries || 0) + 1};
    if (pass) {
      // Whoever skipped the steps because the day was easy still gets all of it into review.
      for (const [w] of lines(COURSE[day - 1].words)) if (!S.cards[w]) S.cards[w] = missed.has(w) ? grade(null, true) : grade({i: 1, d: iso(new Date())}, true);
      for (const q of [...guide(COURSE[day - 1], COURSE, 7), ...guide(COURSE[day - 1], COURSE, 3)]) { const k = q.key || (q.both ? q.tr : ""); if (item(k)) S.cards[k] ||= grade(null, true); }
    }
    msg = `${t(pass ? "passed" : "failed")}${pass && full ? ` ${t("enough2")}` : ""}`;
    links = pass && day < LAST ? `<button class="btn" data-go="${day + 1}-${nextPart(day + 1)}">${t("nextDay")}</button><a class="btn quiet" href="#course">${t("toCourse")}</a>` : pass ? links : `<button class="btn" data-go="${day}-3">${t("p3")}</button><button class="btn quiet" data-go="${day}-5">${t("again")}</button>`;
  }
  S.run = null; save(); navDraw();
  scrollTo(0, 0);
  view.innerHTML = `<div class="result"><p class="score ${pc >= PASS ? "good" : ""}">${pc}%</p><p>${R.ok} / ${R.n} ${t("first")}</p><p><b>${msg}</b></p><p class="tools">${links}</p>
    ${R.bad.length ? `<h2>${t("missed")}</h2><ul class="examples">${R.bad.map(([a, m]) => `<li>${/[=→"]/.test(a) ? "" : say(a)}<div><b lang="az">${esc(a)}</b><span class="mean">${esc(L(m))}</span></div></li>`).join("")}</ul>` : ""}</div>`;
}

function levelEnd(n) {
  S.run = null; save(); navDraw(); scrollTo(0, 0);
  const at = nextDay() || LAST, ahead = n > at;
  view.innerHTML = `<div class="result"><h1>${ahead ? `${t("levelIs")} ${n}` : t("partDone")}</h1><p>${ahead ? t("levelWhy") : at > 1 ? `${t("levelIs")} ${at}` : t("levelNew")}</p><p class="tools">${ahead ? `<button class="btn big" id="jump">${t("levelGo")} ${n}</button><a class="btn quiet" href="#course">${t("levelStay")}</a>` : `<a class="btn big" href="#course">${t("toCourse")}</a>`}</p></div>`;
  if (ahead) $("#jump").onclick = () => {
    const words = [];
    for (let d = 1; d < n; d++) if (!done(d)) { S.days[d] = {best: PASS, date: iso(new Date()), tries: 0, lv: 1}; words.push(...lines(COURSE[d - 1].words).map(w => w[0]).filter(w => !S.cards[w])); }
    // Spread over two weeks, the oldest and most basic words last.
    words.reverse().forEach((w, i) => { const x = new Date(); x.setDate(x.getDate() + 1 + Math.floor(14 * i / words.length)); S.cards[w] = {i: 4, e: 2.5, n: 0, d: iso(x)}; });
    save(); openPart(n, nextPart(n));
  };
}
/* ---------- review ---------- */
function startReview() {
  if (S.run?.id === "review") return drawQ();
  const d = reviews(), risk = k => { const c = card(S.cards[k]); return c.i - 10 * c.n; };
  // Extra practice keeps the schedule untouched, so it runs under another id.
  const keys = d.length ? shuffle(d.slice(0, SET)) : Object.keys(S.cards).filter(item).sort((a, b) => risk(a) - risk(b)).slice(0, 15);
  startRun(d.length ? "review" : "extra", keys.map(k => ask(k, S.cards[k])));
}
const memory = () => { const lately = S.hist.length >= 20 ? `<p><b>${Math.round(100 * S.hist.reduce((a, b) => a + b, 0) / S.hist.length)}%</b> ${t("yourRecall")}</p>` : ""; const n = [0, 0, 0, 0]; for (const k in S.cards) if (item(k)) n[strength(S.cards[k])]++; const all = Math.max(1, ...n); return `<h2>${t("memory")}</h2>${lately}<ul class="bars mem">${n.map((x, i) => `<li><span>${t("m" + i)}</span><span><i class="good" style="width:${100 * x / all}%"></i></span><b>${x}</b></li>`).join("")}</ul>`; };
function reviewPage() {
  const cards = Object.keys(S.cards).filter(item), d = reviews(), run = S.run?.id === "review";
  view.innerHTML = `<h1>${t("review")}</h1><p>${t("rvHelp")}</p><div id="body"><ul class="stats"><li><b>${d.length}</b> ${t("dueNow")}</li><li><b>${cards.length}</b> ${t("known")}</li></ul>
    ${!cards.length ? `<p>${t("rvNone")}</p><button class="btn" data-go="${nextDay() || 1}-${nextPart(nextDay() || 1)}">${t("start")} ${nextDay() || 1}</button>` : `${d.length ? "" : `<p>${t("rvDone")}</p>`}<p class="tools"><button class="btn" id="begin" data-review="1">${t(run ? "resume" : d.length ? "rvStart" : "rvExtra")}</button></p>${memory()}`}</div>`;
}

/* ---------- tenses ---------- */
let verb = "gəlmək", tense = "pres", drillSet = null;
const verbs = WORDS.filter(w => isVerb(w.tr) || w.tr === "yemək");
function tensesPage() {
  const C = COURSE, x = TENSES.find(a => a.id === tense);
  drillSet ||= TENSES.filter(a => done(a.day)).map(a => a.id);
  if (!drillSet.length) drillSet = ["pres"];
  view.innerHTML = `<h1>${t("tenses")}</h1><div id="body"><p>${t("tHelp")}</p>
    <div class="pickers"><label>${t("verb")}<select id="verb">${BY[verb] ? "" : `<option selected>${esc(verb)}</option>`}${verbs.map(w => `<option value="${w.tr}" ${w.tr === verb ? "selected" : ""}>${w.tr} · ${esc(L(w.m))}</option>`).join("")}</select></label>
    <label>${t("own")}<input id="own" lang="az" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="gülmək"></label></div>
    <div class="tabs">${TENSES.map(a => `<button data-tense="${a.id}" aria-pressed="${a.id === tense}">${esc(L(a.t))}</button>`).join("")}</div>
    <section class="rule"><h2>${esc(L(x.t))} <small lang="az">${x.name}</small></h2><p><code>${esc(x.f)}</code> ${esc(L(x.use))}</p><p>${t("signal")}: <i lang="az">${x.signal}</i>. <a href="#day-${x.day}">${t("learnt")} ${x.day}</a></p>
    <div class="scroll"><table><thead><tr><th></th><th>${t("yes")}</th><th>${t("no")}</th></tr></thead><tbody lang="az">${Verbs.PERSONS.map((p, i) => `<tr><td>${p}</td>${["pos", "neg"].map(m => `<td>${Verbs.conjugate(verb, x.id, i, m)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p>${t("asks")}</p></section>
    <section class="drill"><h2>${t("drill")}</h2><p>${t("drillHelp")}</p><div class="ticks">${TENSES.map(a => `<label class="tick"><input type="checkbox" id="mix-${a.id}" data-mix="${a.id}" ${drillSet.includes(a.id) ? "checked" : ""}> ${esc(L(a.t))}</label>`).join("")}</div><button class="btn" id="drill">${t("drillStart")}</button></section>
    <section class="rule"><h2>${t("harm")}</h2>${table(C[1].grammar[0].t)}</section><section class="rule"><h2>${t("cases")}</h2>${table(C[13].grammar[0].t)}</section></div>`;
  $("#verb").onchange = e => { verb = e.target.value; tensesPage(); };
  $("#own").onchange = e => { const v = norm(e.target.value); if (/^([a-zçğıöşüə]+ )?[a-zçğıöşüə]*[aeəıioöuü][a-zçğıöşüə]*m(aq|ək)$/.test(v)) { verb = v; tensesPage(); } else if (v) note(t("own")); };
  $$("[data-tense]").forEach(b => b.onclick = () => { tense = b.dataset.tense; const y = scrollY; tensesPage(); scrollTo(0, y); });
  $$("[data-mix]").forEach(b => b.onchange = () => { drillSet = $$("[data-mix]:checked").map(i => i.dataset.mix); $("#drill").disabled = !drillSet.length; });
  $("#drill").onclick = () => startRun("drill", [...Array(12)].map(() => {
    const id = pick(drillSet, 1)[0], T = TENSES.find(a => a.id === id), w = pick(verbs, 1)[0], p = Math.floor(Math.random() * 6), m = pick(["pos", "pos", "neg"], 1)[0];
    const mode = {pos: UI.yes, neg: UI.no}[m];
    return {k: "form", p: Verbs.PERSONS[p], v: w.tr, a: Verbs.conjugate(w.tr, id, p, m), m: [0, 1].map(l => `${w.m[l]} · ${T.t[l]} · ${mode[l].toLowerCase()}`), why: [`${T.f}: ${T.use[0]}`, `${T.f}: ${T.use[1]}`]};
  }));
}

/* ---------- words, phrases, Turkish bridge ---------- */
let query = "", wday = 0;
const fold = s => norm(s).replace(/ё/g, "е");
function wordRows() {
  const f = fold(query), r = WORDS.filter(w => (!wday || w.day === wday) && (!f || [w.tr, ...w.m, S.tk ? w.tk : ""].some(x => fold(x).includes(f))));
  $("#count").textContent = `${t("shown")} ${r.length}`;
  $("#list").innerHTML = r.map(w => `<li>${say(w.tr)}<div><b lang="az">${esc(w.tr)}</b><span class="mean">${esc(L(w.m))}</span></div>${tkOf(w.tk)}</li>`).join("");
}
function wordsPage() {
  view.innerHTML = `<h1>${t("words")}</h1><div class="pickers"><label>${t("find")}<input id="find" type="search" value="${esc(query)}"></label><label>${t("day")}<select id="wday"><option value="0">${t("allDays")}</option>${COURSE.map(d => `<option value="${d.n}" ${d.n === wday ? "selected" : ""}>${d.n}. ${esc(L(d.title))}</option>`).join("")}</select></label></div><p id="count"></p><ul class="wordlist" id="list"></ul>`;
  $("#find").oninput = e => { query = e.target.value; wordRows(); };
  $("#wday").onchange = e => { wday = +e.target.value; wordRows(); };
  wordRows();
}
function phrasesPage() {
  view.innerHTML = `<h1>${t("phrases")}</h1><p>${t("phHelp")}</p><p class="tools">${slowBox()}</p>${TOPICS.map((h, i) => `<section class="rule"><h2>${esc(L(h))}</h2><ul class="wordlist">${SAYINGS.filter(w => w.topic === i).map(w => `<li>${say(w.tr)}<div><b lang="az">${esc(w.tr)}</b><span class="mean">${esc(L(w.m))}</span>${tkOf(w.tk)}</div><a class="dayno" href="#day-${w.day}" aria-label="${t("day")} ${w.day}">${w.day}</a></li>`).join("")}</ul></section>`).join("")}`;
  $("#slow").onchange = e => { S.slow = e.target.checked; save(); };
}
const SAME = `I am coming~я иду|geliyorum|gəlirəm
I came~я пришёл|geldim|gəldim
I will come~я приду|geleceğim|gələcəyəm
I can come~я могу прийти|gelebilirim|gələ bilirəm
I can't come~я не могу прийти|gelemiyorum|gələ bilmirəm
if I come~если я приду|gelirsem|gəlsəm
I don't know~я не знаю|bilmiyorum|bilmirəm
I'm not a student~я не студент|öğrenci değilim|tələbə deyiləm
Do you have time?~У вас есть время?|Vaktiniz var mı?|Vaxtınız var?
What are you doing?~Что ты делаешь?|Ne yapıyorsun?|Nə edirsən? Neynirsən?`;
function turkishPage() {
  const differ = WORDS.filter(w => fold(w.tk).split(" ")[0].slice(0, 2) !== fold(w.tr).slice(0, 2));
  view.innerHTML = `<h1>${t("turkish")}</h1><p>${t("tkLead")}</p><p class="tools"><button class="btn" id="tkq">${t("tkq")}</button></p><section class="rule"><h2>${t("tkSounds")}</h2><p>${fmt(t("tkLet"))}</p></section>
    <section class="rule"><h2>${t("tkTraps")}</h2>${table(`${t("word1")}|${t("inAz2")}|${t("inTr")}\n` + TRAPS.trim())}</section>
    <section class="rule"><h2>${t("tkGram")}</h2>${table(`${t("meaning")}|${t("inTr")}|${t("inAz2")}\n` + SAME)}</section>
    <section class="rule"><h2>${t("tkWords")}</h2>${table(`${t("inTr")}|${t("inAz2")}|${t("meaning")}\n` + differ.map(w => `${w.tk}|**${w.tr}**|${w.m.join("~")}`).join("\n"))}</section>`;
  $("#tkq").onclick = () => startRun("bridge", bridge(TRAPS));
}

/* ---------- progress ---------- */
const pack = () => btoa(unescape(encodeURIComponent(JSON.stringify({v: 1, days: S.days, cards: S.cards, dates: S.dates, hooks: S.hooks, hist: S.hist}))));
function progressPage() {
  const res = Object.entries(S.days);
  view.innerHTML = `<h1>${t("progress")}</h1><ul class="stats"><li><b>${COURSE.filter(d => done(d.n)).length}</b> ${t("daysDone")}</li><li><b>${Object.keys(S.cards).filter(item).length}</b> ${t("known")}</li><li><b>${S.dates.length}</b> ${t("streak")}</li></ul>${memory()}
    <h2>${t("results")}</h2>${res.length ? `<ul class="bars">${res.map(([n, r]) => `<li><a href="#day-${n}">${t("day")} ${n}</a><span><i class="${r.best >= PASS ? "good" : ""}" style="width:${r.best}%"></i></span><b>${r.best}%</b></li>`).join("")}</ul>` : `<p>${t("noRes")}</p>`}
    <section class="rule"><p>${t("prHelp")}</p><p class="tools"><button class="btn" id="copy">${t("copy")}</button></p><label>${t("paste")}<textarea id="code" rows="3" spellcheck="false"></textarea></label><p class="tools"><button class="btn quiet" id="restore">${t("restore")}</button><button class="btn quiet danger" id="reset">${t("reset")}</button></p></section>`;
  $("#copy").onclick = async () => { try { await navigator.clipboard.writeText(pack()); note(t("copied")); } catch (e) { $("#code").value = pack(); $("#code").select(); } };
  $("#restore").onclick = () => {
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob($("#code").value.trim()))));
      if (d.v !== 1 || typeof d.days !== "object" || typeof d.cards !== "object" || !Array.isArray(d.dates)) throw 0;
      const days = {}, cards = {};
      for (const n in d.days) if (COURSE[n - 1]) days[n] = {best: Math.max(0, Math.min(100, +d.days[n].best || 0)), date: String(d.days[n].date), tries: +d.days[n].tries || 1, ...(d.days[n].lv ? {lv: 1} : {})};
      for (const k in d.cards) if (item(k) && /^\d{4}-\d\d-\d\d$/.test(d.cards[k].d)) { const c = card(d.cards[k]), num = (x, a, b, or) => Math.max(a, Math.min(b, +x || or)); cards[k] = {i: num(c.i, 0, 365, 0), e: num(c.e, 1.4, 3, 2.5), n: num(c.n, 0, 999, 0), d: c.d}; }
      Object.assign(S, {days, cards, dates: d.dates.map(String), parts: {}, run: null, hist: (Array.isArray(d.hist) ? d.hist : []).slice(-60).map(x => x ? 1 : 0), hooks: Object.fromEntries(Object.entries(d.hooks || {}).filter(([k]) => BY[k]).map(([k, v]) => [k, String(v).slice(0, 120)]))}); save(); route(); note(t("restored"));
    } catch (e) { note(t("bad")); }
  };
  $("#reset").onclick = e => { if (e.target.dataset.sure) { S = {...blank(), lang: S.lang}; save(); route(); } else { e.target.dataset.sure = 1; e.target.textContent = t("sure"); } };
}

/* ---------- navigation ---------- */
function morePage() {
  view.innerHTML = `<h1>${t("more")}</h1><p>${t("moreHelp")}</p><ul class="more">${[["practice", "mPractice"], ["tenses", "mTenses"], ["words", "mWords"], ["turkish", "mTk"], ["progress", "mProg"], ["mictest", "mTest"]].map(([k, m]) => `<li><a href="#${k}"><b>${t(k === "mictest" ? "micTest" : k)}</b><span>${t(m)}</span></a></li>`).join("")}</ul>`;
}
/* Shows which part of speaking fails on this device, and a line that can be reported. */
function micPage() {
  Voice.stop();
  view.innerHTML = `<h1>${t("micTest")}</h1><section class="rule box"><h2>${t("mtSound")}</h2><p>${t("mtTap")}</p><p class="tools" id="hearing">${say("salam")}<span id="did" hidden>${t("mtDid")} <button class="btn" id="heard1">${t("yes")}</button> <button class="btn quiet" id="heard0">${t("no")}</button></span></p><p id="advice" role="status"></p><p><small>${t("voiceNote")}</small></p></section><h2>${t("mtMic")}</h2><p>${t("mtHelp")}</p><div class="micbox test"><button id="mic" class="mic" aria-label="${t("speakNow")}">${mic}</button><p id="state" role="status">${t("speakNow")}</p><small>${t("recWhy")}</small></div><ul class="checks" id="checks"></ul><div id="code"></div>`;
  let noes = 0; $("#hearing .ear").addEventListener("click", () => { $("#did").hidden = false; });
  $("#heard1").onclick = () => { $("#did").hidden = true; $("#advice").textContent = t("mtFine"); };
  $("#heard0").onclick = () => { noes++; Sound.other(); $("#advice").textContent = noes > 1 ? t("mtBoth") : ""; Sound.say("salam"); };
  const b = $("#mic"), box = $("#checks"), row = (k, ok, more = "") => box.insertAdjacentHTML("beforeend", `<li class="${ok ? "ok" : "no"}"><b>${ok ? "✓" : "✗"}</b> ${t(k)} ${more}</li>`);
  const phone = `${(/OS (\d+_\d+)/.exec(navigator.userAgent) || /(Android \d+|Windows|Mac OS X)/.exec(navigator.userAgent) || ["", "?"])[1]}${navigator.standalone || matchMedia("(display-mode: standalone)").matches ? " icon" : " browser"}`;
  const report = x => { $("#code").innerHTML = `<p>${t("mtCode")}</p><p><b id="line">${esc(`az mic v1, ${phone}, sound ${Sound.way()}, ${x}`)}</b></p>`; };
  b.onclick = async () => {
    if (b.classList.contains("live")) return Voice.stop();
    box.innerHTML = $("#code").innerHTML = ""; Sound.stop(); b.classList.add("live"); $("#state").textContent = t("recOn");
    let got; try { got = await Voice.record(v => b.style.setProperty("--v", v)); } catch (e) { if (b.isConnected) { b.classList.remove("live"); row("mtAccess", false); $("#state").textContent = noMicText(); report(`access ${e && e.name}`); } return; }
    if (!b.isConnected) return URL.revokeObjectURL(got.url);
    b.classList.remove("live"); row("mtAccess", true); row("mtLevel", got.spoke, `<button class="hintbtn" id="me">${t("mine")}</button>`);
    $("#me").onclick = () => { own.src = got.url; own.play().catch(() => {}); };
    const sound = `level ${got.peak.toFixed(3)}, ${got.rate} Hz, ${(got.pcm.length / 16000).toFixed(1)} s`;
    if (!got.spoke) { $("#state").textContent = t("nothing"); return report(sound); }
    $("#state").textContent = t("checking"); const t0 = Date.now();
    try { const y = await Voice.judge(got.pcm, "salam", p => { if (b.isConnected) $("#state").textContent = `${t("getting")} · ${Math.round(100 * p)}%`; }); if (!b.isConnected) return; row("mtJudge", y.ok); $("#state").textContent = t(y.ok ? "right" : "tryAgain"); report(`${sound}, fit ${y.gap.toFixed(2)}, ${((Date.now() - t0) / 1000).toFixed(1)} s`); }
    catch (e) { if (!b.isConnected) return; row("mtJudge", false); $("#state").textContent = t("micBusy"); report(`${sound}, error ${e.message}`); }
  };
}
/* Hands-free: every sentence twice, with a pause as long as it takes to say it. */
let walking = 0;
async function walk() {
  const upTo = Math.max(1, ...COURSE.filter(d => partsDone(d.n).length).map(d => d.n)), me = ++walking, wait = ms => new Promise(r => setTimeout(r, ms));
  const pool = [...SAYINGS.filter(w => w.day <= upTo), ...COURSE.slice(0, upTo).flatMap(sentencesOf)].filter(x => Sound.can(x.tr) && !x.tr.includes(" / "));
  view.innerHTML = `<div class="walk"><p class="crumb"><a href="#practice">${t("practice")}</a></p><h1>${t("walk")}</h1><div class="flash"><b lang="az" id="wtr"></b><p id="wm"></p></div><p class="tools"><button class="btn big" id="wstop">${t("stop")}</button></p></div>`;
  $("#wstop").onclick = route; scrollTo(0, 0);
  const on = () => me === walking && !!$("#wtr");
  for (let i = 0, list = shuffle(pool); on(); i = (i + 1) % list.length) {
    const x = list[i]; $("#wtr").textContent = x.tr; $("#wm").textContent = L(x.m);
    for (let n = 0; n < 2 && on(); n++) { await Sound.say(x.tr, S.slow); if (on()) await wait(1200 + x.tr.length * 80); }
  }
}
function practicePage() {
  view.innerHTML = `<h1>${t("practice")}</h1><section class="rule box"><h2>${t("walk")}</h2><p>${t("walkHelp")}</p><button class="btn" id="walk">${t("startNow")}</button></section><section class="rule box"><h2>${t("sits")}</h2><p>${t("siHelp")}</p><button class="btn" id="sits">${t("startNow")}</button></section>
    <section class="rule box"><h2>${t("dictate")}</h2><p>${t("dictHelp")}</p><button class="btn" id="dictate">${t("startNow")}</button></section>
    <section class="rule"><h2>${t("stories")}</h2><p>${t("stHelp")}</p><ul class="more">${COURSE.filter(d => d.story).map(d => `<li><button data-go="${d.n}-6"><b>${esc(L(d.story.t))}</b><span>${t("day")} ${d.n}</span></button></li>`).join("")}</ul></section>${S.tk ? `<section class="rule box"><h2>${t("tkq")}</h2><p>${t("tkqHelp")}</p><button class="btn" id="tkq">${t("startNow")}</button></section>` : ""}`;
  const upTo = Math.max(3, ...COURSE.filter(d => done(d.n)).map(d => d.n));
  $("#walk").onclick = walk;
  $("#sits").onclick = () => startRun("talk", talks(COURSE.map(d => d.n).filter(n => n <= upTo), 8));
  $("#dictate").onclick = () => startRun("dictation", dictation(COURSE.slice(0, upTo), 10));
  if ($("#tkq")) $("#tkq").onclick = () => startRun("bridge", bridge(TRAPS));
}
const TABS = ["course", "review", "phrases", "more"];
const PAGES = {more: morePage, mictest: micPage, practice: practicePage, course: coursePage, review: reviewPage, tenses: tensesPage, words: wordsPage, phrases: phrasesPage, turkish: turkishPage, progress: progressPage};
let here = "";
function navDraw() {
  const n = reviews().length;
  $("#nav").innerHTML = TABS.map(k => `<a href="#${k}" ${k === here || (k === "more" && !TABS.includes(here) && !here.startsWith("day-")) || (k === "course" && here.startsWith("day-")) ? 'aria-current="page"' : ""}>${t(k)}${k === "review" && n ? ` <b>${n}</b>` : ""}</a>`).join("");
  const cur = $("#nav [aria-current]"); if (cur) $("#nav").scrollLeft = cur.offsetLeft - $("#nav").offsetLeft - 60;
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.lang === S.lang));
  document.documentElement.lang = S.lang ? "ru" : "en";
}
function route() {
  tick(); Voice.stop(); walking++; playing = false; Sound.stop(); document.body.className = "";
  const h = location.hash.slice(1), d = /^day-(\d+)$/.exec(h), n = d && +d[1], was = here;
  here = n >= 1 && n <= COURSE.length ? h : PAGES[h] ? h : "course";
  navDraw();
  if (here.startsWith("day-")) dayPage(n); else PAGES[here]();
  if (was !== here) scrollTo(0, 0);
}
document.addEventListener("click", e => {
  const s = e.target.closest("[data-say]"), st = e.target.closest("[data-step]"), l = e.target.closest("[data-lang]"), g = e.target.closest("[data-go]");
  const same = e.target.closest("a[href^='#']");
  if (same && same.getAttribute("href") === location.hash) route(); // the address does not change, so no hashchange
  if (e.target.closest("[data-level]")) return S.run?.id === "level" ? drawQ() : startRun("level", levelRun(COURSE));
  if (g) return openPart(...g.dataset.go.split("-").map(Number));
  const go = e.target.closest("[data-goal]"), did = e.target.closest("[data-did]");
  if (e.target.closest("[data-review]")) return startReview();
  if (e.target.id === "tk" && here === "course") { S.tk = e.target.checked ? 1 : 0; save(); return; }
  if (e.target.id === "help") { S.help = e.target.checked ? 1 : 0; save(); const y = scrollY; coursePage(); scrollTo(0, y); return; }
  if (go) { S.goal = +go.dataset.goal; save(); navDraw(); coursePage(); }
  if (did) { S.did[did.dataset.did] = 1; save(); coursePage(); }
  if (s) Sound.say(s.dataset.say, S.slow);
  if (st && here.startsWith("day-")) { step = +st.dataset.step; playing = false; lessonBody(COURSE[+here.slice(4) - 1]); }
  if (l) { S.lang = +l.dataset.lang; save(); route(); }
});
addEventListener("hashchange", route);
if (S.run && !S.run.q.every(knows)) S.run = null;
if (!LIMIT[S.goal]) S.goal = 30;
route();
window.READY = 1;
/* The speaker button shows what the sound is doing. */
addEventListener("soundstate", e => { for (const b of $$("[data-say]")) if (b.dataset.say === e.detail.text) { b.classList.toggle("loads", e.detail.state === "load"); b.classList.toggle("plays", e.detail.state === "play"); } });
addEventListener("soundfail", e => note(`${t(e.detail === "NotAllowedError" ? "soundTap" : "soundNet")} (${e.detail})`));
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) try {
  const sw = navigator.serviceWorker, had = !!sw.controller;
  sw.register("sw.js").catch(() => {});
  // A new version has arrived: switch to it now, or as soon as nobody is in the middle of a question.
  sw.addEventListener("controllerchange", () => { if (!had) return; const go = () => document.body.className === "focus" || $(".live") || $(".walk") ? setTimeout(go, 1500) : location.reload(); go(); });
  // Voices for offline use: one file at a time, never during a lesson, when the line is needed for the lesson itself.
  sw.ready.then(async r => {
    const wait = ms => new Promise(ok => setTimeout(ok, ms)); if (navigator.connection?.saveData) return; await wait(6000);
    for (const f of [...new Set([`d${String(nextDay() || 1).padStart(2, "0")}`, ...COURSE.map(d => `d${String(d.n).padStart(2, "0")}`)])]) {
      while (document.body.className === "focus" || document.hidden) await wait(4000);
      const c = new MessageChannel(); const done = new Promise(ok => { c.port1.onmessage = ok; }); (r.active || sw.controller)?.postMessage(`audio/${f}.mp3`, [c.port2]); await Promise.race([done, wait(90000)]);
    }
  });
} catch (e) { /* works without */ }
}
