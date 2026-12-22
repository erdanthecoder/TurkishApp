/* Pages and exercises. Views are addressed by the hash: #course #day-5 #review #tenses #words #phrases #azerbaijani #progress */
{
const {lines, norm, check, shuffle, pick, wordsOf, synonym, guide, setup, readAz, qSpeak, qPhrase, steps, talks, checkOwn, azQuiz, PARTS, CARDS, qMean, qHear, qType, grade, due, iso} = Learn;
const SAYINGS = setup({TALKS, STORIES, AZ, PHRASES, SPEAK});
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $("#view"), WORDS = wordsOf(COURSE), BY = Object.fromEntries([...SAYINGS, ...WORDS].map(w => [w.tr, w])), PHRASE = new Set(SAYINGS.map(w => w.tr));
const PASS = 80, KEY = "turkce30";

/* ---------- saved state (this browser only) ---------- */
const blank = () => ({v: 1, lang: /^(ru|az|be|kk|ky|uk|uz|tg|tk)/i.test(navigator.language || "") ? 1 : 0, days: {}, cards: {}, dates: [], parts: {}, run: null, slow: false});
let S = blank();
try { S = {...S, ...JSON.parse(localStorage.getItem(KEY) || "{}")}; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const studied = () => { const t = iso(new Date()); if (S.dates[S.dates.length - 1] !== t) S.dates.push(t); };

/* ---------- texts ---------- */
const UI = {
  course: ["Learn", "Учиться"], more: ["More", "Ещё"], review: ["Review", "Повторение"], tenses: ["Tenses", "Времена"], words: ["Words", "Слова"],
  phrases: ["Phrases", "Фразы"], azerbaijani: ["Azerbaijani", "Азербайджанский"], progress: ["Progress", "Прогресс"],
  p1: ["New words, part 1", "Новые слова, часть 1"], p2: ["New words, part 2", "Новые слова, часть 2"], p3: ["Grammar step", "Шаг грамматики"], p4: ["Conversation", "Разговор"], p5: ["Final check", "Проверка"], p6: ["Short story", "Короткий рассказ"], p7: ["Speak today: Turkish + Azerbaijani", "Говорим сегодня: турецкий + азербайджанский"],
  qspeak: ["Say it aloud in Turkish", "Скажите вслух по-турецки"], qspeakaz: ["Say it aloud in Azerbaijani", "Скажите вслух по-азербайджански"], qazmean: ["You hear this in Azerbaijan. What does it mean?", "Вы слышите это в Азербайджане. Что это значит?"],
  cboth: ["Say it aloud in both languages", "Скажите вслух на обоих языках"], reads: ["read:", "читается:"], reveal: ["Show the answer", "Показать ответ"], said: ["I said it", "Я сказал(а)"], notyet: ["Not yet", "Пока нет"], first1: ["First, wake up your memory:", "Сначала освежите память:"], warm: ["Review", "Повторить"], thenLesson: ["Go straight to the lesson", "Сразу к уроку"],
  qreply: ["What do you answer?", "Что вы ответите?"], qwrite: ["Write your own reply in Turkish", "Напишите свой ответ по-турецки"], qread: ["What does the story say?", "Что было в рассказе?"], cstory: ["Listen and read. Then show the meanings", "Слушайте и читайте. Потом откройте перевод"],
  qazto: ["How do they say it in Azerbaijan?", "Как это говорят в Азербайджане?"], qazfrom: ["You hear this in Azerbaijan. What is it in Turkish?", "Вы слышите это в Азербайджане. Как это по-турецки?"], qaztrap: ["You hear this in Azerbaijan. What does it mean there?", "Вы слышите это в Азербайджане. Что это там значит?"],
  keys: ["Good, the important words are there. Compare your sentence with this:", "Хорошо, главные слова есть. Сравните своё предложение с этим:"], models: ["You could say:", "Можно сказать так:"], yours: ["You wrote:", "Вы написали:"], model: ["Show me an answer", "Показать ответ"], enough: ["One short sentence is enough.", "Достаточно одного короткого предложения."],
  practice: ["Practice", "Практика"], mPractice: ["Stories, situations and an Azerbaijani quiz", "Рассказы, ситуации и тест по азербайджанскому"], stories: ["Short stories", "Короткие рассказы"], stHelp: ["Each one uses words and grammar up to its day.", "В каждом слова и грамматика до указанного дня."],
  sits: ["Situations", "Ситуации"], siHelp: ["8 real-life moments: choose a reply or write your own.", "8 ситуаций из жизни: выберите ответ или напишите свой."], azq: ["Azerbaijani quiz", "Тест по азербайджанскому"], azqHelp: ["12 questions on the everyday words that differ and the words that trick you.", "12 вопросов о бытовых словах, которые отличаются, и о словах-ловушках."],
  today: ["Your steps for today", "Ваши шаги на сегодня"], go: ["Continue", "Продолжить"], startNow: ["Start", "Начать"], partOf: ["Step", "Шаг"],
  partDone: ["Step finished!", "Шаг пройден!"], partNext: ["Next:", "Дальше:"], pause: ["Take a break", "Сделать перерыв"], replay: ["Repeat this step", "Повторить шаг"],
  todayDone: ["Today's lesson is finished. You can rest, or start the next one.", "Сегодняшний урок пройден. Можно отдохнуть или начать следующий."],
  notes: ["Lesson notes", "Конспект урока"], notesHelp: ["Everything from this lesson on one page, for looking things up later.", "Всё из этого урока на одной странице, чтобы потом подсмотреть."],
  cword: ["New word. Listen and say it aloud", "Новое слово. Послушайте и повторите вслух"], crule: ["How it works", "Как это работает"], ctable: ["Read each line aloud", "Прочитайте каждую строку вслух"], cex: ["Examples. Listen and repeat", "Примеры. Слушайте и повторяйте"], cchat: ["Listen to the conversation, line by line", "Слушайте разговор по одной строке"],
  qcatch: ["Listen. What did they say?", "Послушайте. Что сказали?"], qpair: ["Tap the pairs", "Найдите пары"], tip: ["Starts with", "Начинается на"], letters: ["letters", "букв:"],
  moreHelp: ["For looking things up. Your daily lesson is on the Learn page.", "Справочные страницы. Ежедневный урок находится на странице «Учиться»."],
  mTenses: ["All tenses, any verb, and drills", "Все времена, любой глагол и тренировка"], mWords: ["Search all 453 words", "Поиск по всем 453 словам"], mAz: ["What changes in Azerbaijan", "Что меняется в Азербайджане"], mProg: ["Results, and moving to another device", "Результаты и перенос на другое устройство"],
  h1: ["Learn Turkish in 30 days", "Турецкий за 30 дней"],
  lead: ["Just press the red button. You will be led through one small thing at a time.", "Просто нажимайте красную кнопку. Вас проведут по уроку маленькими шагами."],
  start: ["Start day", "Начать день"], cont: ["Go to day", "Перейти к дню"], allDone: ["All 30 days are done. Keep reviewing every day.", "Все 30 дней пройдены. Продолжайте повторять каждый день."],
  dueNow: ["due for review today", "на повторение сегодня"], daysDone: ["of 30 days done", "из 30 дней пройдено"], known: ["in your review list", "в списке повторения"],
  plan: ["The plan", "План"], week: ["Week", "Неделя"], day: ["Day", "День"], test: ["test", "тест"], exam: ["exam", "экзамен"],
  s1: ["Words", "Слова"], s2: ["Grammar", "Правила"], s3: ["Dialogue", "Диалог"], s4: ["Exercises", "Задания"],
  wHelp: ["Listen, repeat aloud three times, then hide the meanings and test yourself.", "Слушайте, повторите вслух три раза, потом скройте перевод и проверьте себя."],
  hide: ["Hide meanings", "Скрыть перевод"], show: ["Show meanings", "Показать перевод"], slow: ["Slow speech", "Медленная речь"],
  playAll: ["Play all", "Прослушать всё"], stop: ["Stop", "Стоп"], play: ["Play", "Прослушать"], next: ["Next", "Дальше"], back: ["Back", "Назад"],
  dHelp: ["First listen without reading the translation. Then play it line by line and repeat.", "Сначала послушайте, не глядя в перевод. Потом включайте по строке и повторяйте."],
  azNote: ["In Azerbaijan", "В Азербайджане"], inAz: ["Azerbaijani", "По-азербайджански"],
  exHelp: ["Questions:", "Вопросов:"], exRule: ["You need 80% right on the first try to finish the day. Questions you miss come back until you get them right.", "Чтобы закончить день, нужно 80% верных ответов с первого раза. Ошибки вернутся, пока вы не ответите верно."],
  begin: ["Start the exercises", "Начать упражнения"], resume: ["Continue where you stopped", "Продолжить с того же места"], again: ["Do it again", "Пройти ещё раз"],
  qmean: ["What does it mean?", "Что это значит?"], qhear: ["Listen and choose the word", "Послушайте и выберите слово"], qgap: ["Choose the right ending or word", "Выберите нужное окончание или слово"],
  qtype: ["Write it in Turkish", "Напишите по-турецки"], qorder: ["Put the words in the normal order", "Поставьте слова в обычном порядке"], qform: ["Write the verb form", "Напишите форму глагола"],
  check: ["Check", "Проверить"], dont: ["I don't know", "Не знаю"], right: ["Right!", "Верно!"], wrong: ["Not quite. The answer is:", "Не совсем. Правильный ответ:"],
  almost: ["Right, but watch the letters:", "Верно, но следите за буквами:"], syn: ["That word fits too. Here we wanted:", "Это слово тоже подходит. Здесь мы ждали:"],
  first: ["right on the first try", "верно с первого раза"], passed: ["Day finished. The tile is painted, and the words are in your review.", "День пройден. Плитка раскрашена, слова добавлены в повторение."],
  failed: ["You need 80%. Repeat the grammar step and try again: the second time is much easier.", "Нужно 80%. Повторите шаг грамматики и попробуйте снова: второй раз намного легче."],
  missed: ["Repeat these", "Повторите это"], best: ["Best result", "Лучший результат"], nextDay: ["Next day", "Следующий день"], toCourse: ["Back to the course", "Вернуться к курсу"], leave: ["Leave", "Выйти"],
  rvHelp: ["Words come back after 1, 3, 7, 14, 30 and 60 days, just before you forget them. A word you miss starts again.", "Слова возвращаются через 1, 3, 7, 14, 30 и 60 дней, как раз перед тем, как забудутся. Слово с ошибкой начинает путь сначала."],
  rvNone: ["Nothing to review yet. Finish your first lesson, and its words will come here.", "Повторять пока нечего. Пройдите первый урок, и его слова появятся здесь."],
  rvDone: ["You are up to date. New words will be due tomorrow or later.", "На сегодня всё повторено. Следующие слова появятся завтра или позже."],
  rvStart: ["Start review", "Начать повторение"], rvExtra: ["Practise 15 words anyway", "Всё равно повторить 15 слов"],
  tHelp: ["Choose a verb and a tense. The whole table changes, so you can see how the endings work.", "Выберите глагол и время. Меняется вся таблица, и видно, как работают окончания."],
  verb: ["Verb", "Глагол"], own: ["or type any verb ending in -mek / -mak", "или введите любой глагол на -mek / -mak"], tense: ["Tense", "Время"],
  yes: ["Yes", "Да"], no: ["No", "Нет"], quest: ["Question", "Вопрос"], signal: ["Often with", "Часто с"], learnt: ["Taught on day", "Урок: день"],
  drill: ["Drill the endings", "Тренировка окончаний"], drillHelp: ["12 forms to write. Choose which tenses to mix.", "12 форм, которые нужно написать. Выберите, какие времена смешать."], drillStart: ["Start the drill", "Начать тренировку"],
  harm: ["Vowel harmony", "Гармония гласных"], cases: ["All the cases", "Все падежи"],
  find: ["Search in Turkish, English, Russian or Azerbaijani", "Поиск по-турецки, по-русски, по-английски, по-азербайджански"], allDays: ["All days", "Все дни"], shown: ["Words:", "Слов:"],
  phHelp: ["Learn the first group by heart in your first week.", "Первую группу выучите наизусть в первую же неделю."],
  azLead: ["Turkish and Azerbaijani are close, but they are two languages. This page is a bridge: what stays the same, what changes, and which words can trick you. There is no Azerbaijani audio here.", "Турецкий и азербайджанский близки, но это два разных языка. Эта страница служит мостом: что совпадает, что меняется и какие слова могут обмануть. Озвучки азербайджанских слов здесь нет."],
  azLetters: ["Three extra letters", "Три дополнительные буквы"], azLet: ["**ə** is a wide \"a\" as in \"cat\". **x** is a strong h, as in \"loch\". **q** is a hard g, as in \"go\" (qapı sounds like \"gapı\").", "**ə** это открытое «э», почти «я» в слове «мять». **x** это русское «х». **q** это твёрдое «г» (qapı звучит как «гапы»)."],
  azFriends: ["Same word, different meaning", "Одно слово, разный смысл"], azWords: ["Everyday words that differ", "Бытовые слова, которые отличаются"], azGram: ["The same sentence in both", "Одно и то же на двух языках"],
  meaning: ["Meaning", "Значение"], inTr: ["In Turkish", "По-турецки"], inAz2: ["In Azerbaijani", "По-азерб."],
  prHelp: ["Your progress is saved only in this browser. To move it to another phone or computer, copy the code and paste it there.", "Прогресс хранится только в этом браузере. Чтобы перенести его на другой телефон или компьютер, скопируйте код и вставьте его там."],
  streak: ["in your study calendar", "в календаре занятий"], copy: ["Copy my code", "Скопировать код"], copied: ["Copied", "Скопировано"], paste: ["Paste a code here", "Вставьте код сюда"], restore: ["Restore", "Восстановить"], bad: ["This code doesn't work. Copy the whole code and try again.", "Код не подходит. Скопируйте его целиком и попробуйте снова."],
  restored: ["Progress restored", "Прогресс восстановлен"], reset: ["Delete my progress", "Удалить мой прогресс"], sure: ["Tap again to delete everything", "Нажмите ещё раз, чтобы удалить всё"], results: ["Your results", "Ваши результаты"], noRes: ["No finished exercises yet.", "Пройденных упражнений пока нет."],
  noVoice: ["This device has no Turkish voice for this text.", "На этом устройстве нет турецкого голоса для этого текста."]
};
const t = k => UI[k][S.lang], L = a => a[S.lang];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cell = s => { const p = s.split("~"); return fmt(p[S.lang] ?? p[0]); };
const ear = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l6 5V4L8 9z"/><path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const say = text => Sound.can(text) ? `<button class="ear" data-say="${esc(text)}" aria-label="${t("play")}: ${esc(text)}">${ear}</button>` : "";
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
/* One Iznik tile. Quarter flowers in the corners join with the neighbours into whole rosettes. */
const petals = [0, 30, 60, 90].map(a => `<path transform="rotate(${a})" d="M0 0C7 9 7 20 0 27C-7 20-7 9 0 0" class="p1"/>`).join("");
const corner = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><circle r="31" class="g"/>${petals}<circle r="9" class="p2"/></g>`;
const tulip = r => `<g transform="translate(50 50) rotate(${r})"><path class="p3" d="M0-24C-8-30-7-39-5-45L-1.5-39L0-47L1.5-39L5-45C7-39 8-30 0-24"/></g>`;
const TILE = `<svg viewBox="0 0 100 100" aria-hidden="true">${corner(0, 0, -90)}${corner(100, 0, 0)}${corner(100, 100, 90)}${corner(0, 100, 180)}${[0, 90, 180, 270].map(tulip).join("")}<circle cx="50" cy="50" r="23" class="m"/></svg>`;
function coursePage() {
  const n = nextDay(), d = due(S.cards).length, finished = COURSE.filter(x => done(x.n)).length;
  const T = iso(new Date()), rested = Object.values(S.days).some(x => x.best >= PASS && x.date === T) && n && !(S.parts[n] || []).length;
  view.innerHTML = `<section class="hero"><div class="intro"><h1>${t("h1")}</h1><p>${t(rested ? "todayDone" : "lead")}</p>
    ${n ? `<h2>${t("day")} ${n}: ${esc(L(COURSE[n - 1].title))}</h2>${d ? `<p>${t("first1")}</p><p class="tools"><button class="btn big" id="warm">${t("warm")}: ${d}</button><button class="btn quiet" data-go="${n}-${nextPart(n)}">${t("thenLesson")}</button></p>${path(n)}` : path(n) + goBtn(n)}` : `<p><b>${t("allDone")}</b></p>`}
    ${d && !n ? `<p class="rev"><a class="btn quiet" href="#review">${t("review")}: <b>${d}</b> ${t("dueNow")}</a></p>` : ""}</div>
    <div class="wall">${COURSE.map(x => `<a href="#day-${x.n}" class="tile ${done(x.n) ? "done" : ""} ${x.n === n ? "now" : ""}" aria-label="${t("day")} ${x.n}: ${esc(L(x.title))}">${TILE}<span>${x.n}</span></a>`).join("")}</div></section>
    <h2>${t("plan")}</h2><div class="plan">${[[1, 7], [8, 14], [15, 21], [22, 30]].map(([a, b], i) => `<section><h3>${t("week")} ${i + 1}</h3><ol start="${a}">${COURSE.slice(a - 1, b).map(x =>
      `<li class="${done(x.n) ? "done" : ""}"><a href="#day-${x.n}">${esc(L(x.title))}</a>${x.test ? ` <small>${t(x.test === 2 ? "exam" : "test")}</small>` : ""}${S.days[x.n] ? ` <small class="pc">${S.days[x.n].best}%</small>` : ""}</li>`).join("")}</ol></section>`).join("")}</div>`;
  if ($("#warm")) $("#warm").onclick = () => S.run?.id === "review" ? drawQ() : startReview(due(S.cards).filter(k => BY[k]));
}

/* ---------- lesson ---------- */
let step = 1, hidden = false, lastDay = 0;
function dayPage(n) {
  const d = COURSE[n - 1];
  if (n !== lastDay) { step = 1; hidden = false; lastDay = n; }
  Sound.load("d" + String(n).padStart(2, "0"));
  view.innerHTML = `<div class="lesson"><p class="crumb"><a href="#course">${t("course")}</a> · ${t("day")} ${n}</p><h1>${esc(L(d.title))}</h1><p class="goal">${esc(L(d.goal))}</p>
    <div id="body">${path(n)}${goBtn(n)}</div>
    <section class="notes"><h2>${t("notes")}</h2><p>${t("notesHelp")}</p><div class="steps" role="tablist">${[1, 2, 3].map(i => `<button role="tab" id="step-${i}" aria-selected="${i === step}" data-step="${i}">${t("s" + i)}</button>`).join("")}</div><div id="sheet"></div></section></div>`;
  lessonBody(d);
}
const slowBox = () => `<label class="tick"><input type="checkbox" id="slow" ${S.slow ? "checked" : ""}> ${t("slow")}</label>`;
const hideBtn = () => `<button class="btn quiet" id="hide">${t(hidden ? "show" : "hide")}</button>`;
const pair = s => `<li>${say(s[0])}<div><b lang="tr">${esc(s[0])}</b><span class="mean">${esc(s[1 + S.lang])}</span></div></li>`;
function lessonBody(d) {
  Sound.stop();
  const b = $("#sheet");
  $$("[data-step]").forEach(x => x.setAttribute("aria-selected", +x.dataset.step === step));
  b.className = hidden && (step === 1 || step === 3) ? "hiding" : "";
  if (step === 1) b.innerHTML = `<p>${t("wHelp")}</p><p class="tools">${hideBtn()}${slowBox()}</p><ul class="wordlist">${lines(d.words).map(w =>
    `<li>${say(w[0])}<div><b lang="tr">${esc(w[0])}</b><span class="mean">${esc(w[1 + S.lang])}</span></div><span class="az" lang="az" title="${t("inAz")}">${esc(w[3])}</span></li>`).join("")}</ul>`;
  if (step === 2) b.innerHTML = d.grammar.map(g => `<section class="rule"><h2>${esc(L(g.h))}</h2><p>${fmt(L(g.p))}</p>${g.t ? table(g.t) : ""}${g.ex ? `<ul class="examples">${lines(g.ex).map(pair).join("")}</ul>` : ""}</section>`).join("");
  if (step === 3) b.innerHTML = `<h2>${esc(L(d.dialog.t))}</h2><p>${t("dHelp")}</p><p class="tools"><button class="btn quiet" id="all">${t("playAll")}</button>${hideBtn()}${slowBox()}</p>
    <ul class="talk">${lines(d.dialog.l).map(l => `<li class="who${l[0]}">${say(l[1])}<div><b lang="tr">${esc(l[1])}</b><span class="mean">${esc(l[2 + S.lang])}</span></div></li>`).join("")}</ul>
    <aside><h3>${t("azNote")}</h3><p>${fmt(L(d.az))}</p></aside>`;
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
const LETTERS = ["ç", "ğ", "ı", "ö", "ş", "ü", "â"];
/* Everything in a run fills the screen: progress on top, one thing in the middle, one button at the bottom. */
const shell = (R, kind, body, foot) => {
  document.body.className = "focus"; Sound.stop(); playing = false;
  view.innerHTML = `<div class="quiz"><div class="top"><button id="quit" aria-label="${t("leave")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button><div class="meter"><i style="width:${100 * R.i / R.q.length}%"></i></div></div><div class="stage"><p class="kind">${t(kind)}</p>${body}</div><div id="fb" aria-live="polite">${foot}</div></div>`;
  $("#quit").onclick = route; scrollTo(0, 0);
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
  if (c.both) { kind = "cboth"; h = `<div class="flash two"><p>${esc(L(c.m))}</p><small>${t("inTr")}</small>${say(c.tr)}<b lang="tr">${esc(c.tr)}</b><small>${t("inAz")}</small><b class="azb" lang="az">${esc(c.az)}</b><small>${t("reads")} ${esc(L(readAz(c.az)))}</small></div>`; }
  else if (c.k === "word") h = `<div class="flash">${say(c.tr)}<b lang="tr">${esc(c.tr)}</b><p>${esc(L(c.m))}</p><small>${t("inAz")}: <span lang="az">${esc(c.az)}</span></small></div>`;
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
      $(".talk").insertAdjacentHTML("beforeend", `<li class="who${x.who}">${say(x.tr)}<div><b lang="tr">${esc(x.tr)}</b><span class="mean">${esc(L(x.m))}</span></div></li>`);
      Sound.say(x.tr, S.slow); $("#fb").scrollIntoView({block: "end"}); scrollTo(0, document.body.scrollHeight);
    };
    more(); $("#on").onclick = more;
  }
}
function drawPairs(R, q) {
  shell(R, "qpair", `<div class="pairs"><div>${q.w.map((w, i) => `<button class="opt" data-l="${i}" lang="tr">${esc(w[0])}</button>`).join("")}</div><div>${q.o.map((m, i) => `<button class="opt" data-r="${i}">${esc(L(m))}</button>`).join("")}</div></div>`, "");
  let a = null, b = null, left = q.w.length, miss = 0;
  const tap = (x, side) => {
    if (side) b = x; else { a = x; Sound.say(x.textContent); }
    $$(".pairs .opt").forEach(y => y.classList.toggle("on", y === a || y === b));
    if (!a || !b) return;
    const good = L(q.w[a.dataset.l][1]) === L(q.o[b.dataset.r]), two = [a, b]; a = b = null;
    two.forEach(y => { y.classList.remove("on"); y.classList.add(good ? "good" : "bad"); y.disabled = good; if (!good) setTimeout(() => y.classList.remove("bad"), 600); });
    if (!good) miss++; else if (!--left) {
      if (miss < 2) R.ok++;
      R.i++; save();
      $("#fb").innerHTML = `<div class="fb good"><p><b>${t("right")}</b></p><button class="btn" id="on">${t("go")}</button></div>`;
      $("#on").onclick = drawQ; $("#on").focus({preventScroll: true});
    }
  };
  $$("[data-l]").forEach(x => x.onclick = () => tap(x, 0)); $$("[data-r]").forEach(x => x.onclick = () => tap(x, 1));
}
function drawSpeak(R, q) {
  const az = q.k === "speakaz";
  shell(R, "q" + q.k, `<p class="ask">${esc(L(q.m))}</p><div id="shown"></div>`, `<div class="foot"><button class="btn" id="reveal">${t("reveal")}</button></div>`);
  $("#reveal").focus({preventScroll: true});
  $("#reveal").onclick = () => {
    $("#shown").innerHTML = `<div class="flash">${az ? "" : say(q.tr)}<b class="${az ? "azb" : ""}" lang="${az ? "az" : "tr"}">${esc(q.a)}</b>${az ? `<small>${t("reads")} ${esc(L(readAz(q.a)))}</small>` : ""}</div>`;
    if (!az) Sound.say(q.tr, S.slow);
    $("#fb").innerHTML = `<div class="foot"><button class="btn quiet" id="no">${t("notyet")}</button><button class="btn" id="yes">${t("said")}</button></div>`;
    const end = good => { score(q, good, q.a); drawQ(); };
    $("#yes").onclick = () => end(true); $("#no").onclick = () => end(false);
  };
}
function drawQ() {
  const R = S.run, q = R.q[R.i];
  if (!q) return endRun();
  if (CARDS.includes(q.k)) return drawCard(R, q);
  if (q.k === "pair") return drawPairs(R, q);
  const M = Array.isArray(q.o?.[0]), opts = o => `<div class="opts">${o.map((x, i) => `<button class="opt" data-i="${i}">${esc(x)}</button>`).join("")}</div>`;
  const tip = q.tip ? `<p class="hint">${t("tip")} <b lang="tr">${esc(q.a[0])}</b>, ${S.lang ? `${t("letters")} ${norm(q.a).replace(/ /g, "").length}` : `${norm(q.a).replace(/ /g, "").length} ${t("letters")}`}</p>` : "";
  const typing = `${tip}<form id="f"><input id="answer" lang="tr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${t("qtype")}"><div class="keys">${LETTERS.map(c => `<button type="button" data-key="${c}">${c}</button>`).join("")}</div></form>`;
  const dont = `<button type="button" class="btn quiet" id="dont">${t("dont")}</button>`;
  const foot = q.k === "write" ? `<div class="foot"><button type="button" class="btn quiet" id="dont">${t("model")}</button><button class="btn" form="f">${t("check")}</button></div>` : q.k === "type" || q.k === "form" ? `<div class="foot">${dont}<button class="btn" form="f">${t("check")}</button></div>` : q.k === "order" ? `<div class="foot">${dont}<button class="btn" id="ok" disabled>${t("check")}</button></div>` : "";
  let h = "";
  if (q.k === "mean") h = `<p class="ask" lang="tr">${say(q.tr)}${esc(q.tr)}</p>${opts(q.o.map(L))}`;
  if (q.k === "catch") h = `<p class="ask">${say(q.tr)}</p>${opts(q.o.map(L))}`;
  if (q.k.startsWith("speak")) return drawSpeak(R, q);
  const scene = q.sit ? `<p class="sit">${esc(L(q.sit))}</p><div class="talk"><div class="bubble">${say(q.said)}<b lang="tr">${esc(q.said)}</b></div></div>` : "";
  if (q.k === "reply") h = scene + opts(q.o);
  if (q.k === "write") h = `${scene}<p class="hint">${t("enough")}</p>${typing}`;
  if (q.k === "read") h = `<p class="ask" lang="tr">${esc(q.tr)}</p>${opts(q.o)}`;
  if (q.k.startsWith("az")) h = `<p class="ask" lang="${q.k === "azto" ? "tr" : "az"}">${esc(q.s)}</p>${q.k === "azto" ? `<p class="hint">${esc(L(q.m))}</p>` : ""}${opts(M ? q.o.map(L) : q.o)}`;
  if (q.k === "hear") h = `<p class="ask">${say(q.tr)}</p>${opts(q.o)}`;
  if (q.k === "gap") h = `<p class="ask" lang="tr">${esc(q.s).replace("___", '<i class="gap"></i>')}</p><p class="hint">${esc(L(q.m))}</p>${opts(q.o)}`;
  if (q.k === "type") h = `<p class="ask">${esc(L(q.m))}</p>${typing}`;
  if (q.k === "form") h = `<p class="ask" lang="tr">${esc(q.p)} + ${esc(q.v)}</p><p class="hint">${esc(L(q.m))}</p>${typing}`;
  if (q.k === "order") h = `<p class="hint">${esc(L(q.m))}</p><div class="line" id="line" lang="tr"></div><div class="chips" id="chips" lang="tr"></div>`;
  shell(R, "q" + q.k, h, foot);
  if (q.k === "hear" || q.k === "catch") Sound.say(q.tr, S.slow);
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
      let r = check(v, q.a);
      if (r === "no" && q.k === "type" && synonym(v, BY[q.tr], WORDS)) r = "syn";
      $$("input,button", $("#f")).forEach(x => x.disabled = true); answer(r);
    };
    $("#f").onsubmit = e => { e.preventDefault(); if (inp.value.trim()) go(inp.value); else inp.focus(); };
    $("#dont").onclick = () => go("");
  }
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
const fullText = q => q.k === "write" ? q.a[0] : q.k === "read" ? `${q.tr} ${q.a}` : q.k === "azmean" ? `${q.s} = ${L(q.a)}` : q.k.startsWith("az") ? `${q.s} = ${Array.isArray(q.a) ? L(q.a) : q.a}` : q.k === "gap" ? q.s.replace("___", q.a === "—" ? "" : q.a) : q.tr || q.a;
/* Counts the first try, brings a missed question back later in the run, and moves the review schedule. */
function score(q, good, full) {
  const R = S.run, firstTry = !q.again;
  if (firstTry && good) R.ok++;
  if (!good) { if (firstTry) R.bad.push([full, q.m || q.a]); R.q.push({...q, again: 1}); }
  const card = q.tr && BY[q.tr];
  if (card && firstTry && (R.id === "review" || (!good && S.cards[q.tr]))) S.cards[q.tr] = grade(S.cards[q.tr], good);
  R.i++; save();
}
function answer(r, own) {
  const q = S.run.q[S.run.i], good = r !== "no", full = fullText(q);
  score(q, good, full);
  if (q.k === "write") {
    $("#fb").innerHTML = `<div class="fb ${good ? "good" : "bad"}"><p><b>${t(r === "ok" ? "right" : r === "almost" ? "almost" : r === "keys" ? "keys" : "models")}</b></p>${own && r !== "ok" ? `<p>${t("yours")} <i lang="tr">${esc(own)}</i></p>` : ""}${q.a.map(m => `<p class="full" lang="tr">${say(m)}${esc(m)}</p>`).join("")}<p>${esc(L(q.m))}</p><button class="btn" id="on">${t("go")}</button></div>`;
    Sound.say(full); $("#on").onclick = drawQ; $("#on").focus({preventScroll: true}); return;
  }
  const clean = !/[=→"]/.test(full);
  $("#fb").innerHTML = `<div class="fb ${good ? "good" : "bad"}"><p><b>${t(r === "ok" ? "right" : r === "almost" ? "almost" : r === "syn" ? "syn" : "wrong")}</b></p>
    <p class="full" lang="tr">${clean ? say(full) : ""}${esc(full)}</p>${q.k === "type" ? "" : `<p>${q.k === "aztrap" ? "" : esc(L(q.m || q.a))}</p>`}${q.why ? `<p>${esc(L(q.why))}</p>` : ""}<button class="btn" id="on">${t("go")}</button></div>`;
  if (clean && Sound.can(full) && (q.k !== "hear" || !good)) Sound.say(full);
  $("#on").onclick = drawQ; $("#on").focus({preventScroll: true});
}
function endRun() {
  const R = S.run, pc = Math.round(100 * R.ok / R.n), step4 = /^day-(\d+)-p(\d)$/.exec(R.id), day = /^day-\d+$/.test(R.id) ? +R.id.slice(4) : 0;
  studied(); document.body.className = ""; Sound.stop();
  if (step4) {
    const n = +step4[1], p = +step4[2];
    S.parts[n] = [...new Set([...(S.parts[n] || []), p])]; if (p === 7) for (const w of SAYINGS.filter(x => x.day === n)) S.cards[w.tr] ||= grade(null, true);
    S.run = null; save(); navDraw();
    const after = steps(n).slice(steps(n).indexOf(p) + 1), to = after.find(x => !partsDone(n).includes(x)) || after[0];
    view.innerHTML = `<div class="result"><h1>${t("partDone")}</h1><p>${R.ok} / ${R.n} ${t("first")}</p>${path(n)}<p class="tools"><button class="btn big" data-go="${n}-${to}">${t("partNext")} ${t("p" + to)}</button><a class="btn quiet" href="#course">${t("pause")}</a></p></div>`;
    scrollTo(0, 0); return;
  }
  let msg = "", links = `${R.id === "review" && nextDay() ? `<button class="btn big" data-go="${nextDay()}-${nextPart(nextDay())}">${t("partNext")} ${t("day")} ${nextDay()}</button>` : ""}${R.id === "talk" || R.id === "azquiz" ? `<a class="btn" href="#practice">${t("practice")}</a>` : ""}<a class="btn quiet" href="#course">${t("toCourse")}</a>`;
  if (day) {
    const old = S.days[day], pass = pc >= PASS;
    S.days[day] = {best: Math.max(pc, old?.best || 0), date: iso(new Date()), tries: (old?.tries || 0) + 1};
    if (pass) {
      const missed = new Set(R.bad.map(b => b[0]));
      for (const [w] of lines(COURSE[day - 1].words)) if (!S.cards[w]) S.cards[w] = grade(null, !missed.has(w));
    }
    msg = t(pass ? "passed" : "failed");
    links = pass && day < 30 ? `<button class="btn" data-go="${day + 1}-1">${t("nextDay")}</button><a class="btn quiet" href="#course">${t("toCourse")}</a>` : pass ? links : `<button class="btn" data-go="${day}-3">${t("p3")}</button><button class="btn quiet" data-go="${day}-5">${t("again")}</button>`;
  }
  S.run = null; save(); navDraw();
  scrollTo(0, 0);
  view.innerHTML = `<div class="result"><p class="score ${pc >= PASS ? "good" : ""}">${pc}%</p><p>${R.ok} / ${R.n} ${t("first")}</p><p><b>${msg}</b></p><p class="tools">${links}</p>
    ${R.bad.length ? `<h2>${t("missed")}</h2><ul class="examples">${R.bad.map(([a, m]) => `<li>${/[=→"]/.test(a) ? "" : say(a)}<div><b lang="tr">${esc(a)}</b><span class="mean">${esc(L(m))}</span></div></li>`).join("")}</ul>` : ""}</div>`;
}

/* ---------- review ---------- */
function startReview(d) {
  const ask = k => { const w = BY[k], b = S.cards[k].b; if (PHRASE.has(k)) return b >= 2 ? qSpeak(w, Math.random() < .5) : qPhrase(w); return b >= 2 ? qType(w) : b === 1 && Math.random() < .5 ? qHear(w, WORDS) : qMean(w, WORDS); };
  const cards = Object.keys(S.cards).filter(k => BY[k]);
  // Extra practice keeps the schedule untouched, so it runs under another id.
  startRun(d.length ? "review" : "extra", (d.length ? d.slice(0, 20) : pick(cards, 15)).map(ask));
}
function reviewPage() {
  const cards = Object.keys(S.cards).filter(k => BY[k]), d = due(S.cards).filter(k => BY[k]), r = S.run?.id === "review";
  view.innerHTML = `<h1>${t("review")}</h1><p>${t("rvHelp")}</p><div id="body"><ul class="stats"><li><b>${d.length}</b> ${t("dueNow")}</li><li><b>${cards.length}</b> ${t("known")}</li></ul>
    ${!cards.length ? `<p>${t("rvNone")}</p><button class="btn" data-go="${nextDay() || 1}-${nextPart(nextDay() || 1)}">${t("start")} ${nextDay() || 1}</button>` : `${d.length ? "" : `<p>${t("rvDone")}</p>`}<p class="tools">${r ? `<button class="btn" id="resume">${t("resume")}</button>` : ""}<button class="btn ${r ? "quiet" : ""}" id="begin">${t(d.length ? "rvStart" : "rvExtra")}</button></p>`}</div>`;
  if (r && $("#resume")) $("#resume").onclick = drawQ;
  if ($("#begin")) $("#begin").onclick = () => startReview(d);
}

/* ---------- tenses ---------- */
let verb = "gelmek", tense = "pres", drillSet = null;
const verbs = WORDS.filter(w => /m[ae]k$/.test(w.tr) && w.tr !== "ekmek");
const caps = s => s.replace(/^./, c => c.toLocaleUpperCase("tr"));
function tensesPage() {
  const C = COURSE, x = TENSES.find(a => a.id === tense);
  drillSet ||= TENSES.filter(a => done(a.day)).map(a => a.id);
  if (!drillSet.length) drillSet = ["pres"];
  view.innerHTML = `<h1>${t("tenses")}</h1><div id="body"><p>${t("tHelp")}</p>
    <div class="pickers"><label>${t("verb")}<select id="verb">${BY[verb] ? "" : `<option selected>${esc(verb)}</option>`}${verbs.map(w => `<option value="${w.tr}" ${w.tr === verb ? "selected" : ""}>${w.tr} · ${esc(L(w.m))}</option>`).join("")}</select></label>
    <label>${t("own")}<input id="own" lang="tr" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="kaydetmek"></label></div>
    <div class="tabs">${TENSES.map(a => `<button data-tense="${a.id}" aria-pressed="${a.id === tense}">${esc(L(a.t))}</button>`).join("")}</div>
    <section class="rule"><h2>${esc(L(x.t))} <small lang="tr">${x.name}</small></h2><p><code>${esc(x.f)}</code> ${esc(L(x.use))}</p><p>${t("signal")}: <i lang="tr">${x.signal}</i>. <a href="#day-${x.day}">${t("learnt")} ${x.day}</a></p>
    <div class="scroll"><table><thead><tr><th></th><th>${t("yes")}</th><th>${t("no")}</th>${x.id === "cond" ? "" : `<th>${t("quest")}</th>`}</tr></thead><tbody lang="tr">${Verbs.PERSONS.map((p, i) => `<tr><td>${p}</td>${["pos", "neg", ...(x.id === "cond" ? [] : ["q"])].map(m => { const f = Verbs.conjugate(verb, x.id, i, m); return `<td>${m === "q" ? caps(f) + "?" : f}</td>`; }).join("")}</tr>`).join("")}</tbody></table></div></section>
    <section class="drill"><h2>${t("drill")}</h2><p>${t("drillHelp")}</p><div class="ticks">${TENSES.map(a => `<label class="tick"><input type="checkbox" id="mix-${a.id}" data-mix="${a.id}" ${drillSet.includes(a.id) ? "checked" : ""}> ${esc(L(a.t))}</label>`).join("")}</div><button class="btn" id="drill">${t("drillStart")}</button></section>
    <section class="rule"><h2>${t("harm")}</h2>${table(C[1].grammar[0].t)}</section><section class="rule"><h2>${t("cases")}</h2>${table(C[13].grammar[0].t)}</section></div>`;
  $("#verb").onchange = e => { verb = e.target.value; tensesPage(); };
  $("#own").onchange = e => { const v = norm(e.target.value); if (/^([a-zçğıöşü]+ )?[a-zçğıöşü]*[aeıioöuü][a-zçğıöşü]*m[ae]k$/.test(v) || /^(de|ye)mek$/.test(v)) { verb = v; tensesPage(); } else if (v) note(t("own")); };
  $$("[data-tense]").forEach(b => b.onclick = () => { tense = b.dataset.tense; const y = scrollY; tensesPage(); scrollTo(0, y); });
  $$("[data-mix]").forEach(b => b.onchange = () => { drillSet = $$("[data-mix]:checked").map(i => i.dataset.mix); $("#drill").disabled = !drillSet.length; });
  $("#drill").onclick = () => startRun("drill", [...Array(12)].map(() => {
    const id = pick(drillSet, 1)[0], T = TENSES.find(a => a.id === id), w = pick(verbs, 1)[0], p = Math.floor(Math.random() * 6), m = pick(id === "cond" ? ["pos", "pos", "neg"] : ["pos", "pos", "neg", "q"], 1)[0];
    const mode = {pos: UI.yes, neg: UI.no, q: UI.quest}[m];
    return {k: "form", p: Verbs.PERSONS[p], v: w.tr, a: Verbs.conjugate(w.tr, id, p, m), m: [0, 1].map(l => `${w.m[l]} · ${T.t[l]} · ${mode[l].toLowerCase()}`), why: [`${T.f}: ${T.use[0]}`, `${T.f}: ${T.use[1]}`]};
  }));
}

/* ---------- words, phrases, Azerbaijani ---------- */
let query = "", wday = 0;
const fold = s => norm(s).replace(/ё/g, "е");
function wordRows() {
  const f = fold(query), r = WORDS.filter(w => (!wday || w.day === wday) && (!f || [w.tr, ...w.m, w.az].some(x => fold(x).includes(f))));
  $("#count").textContent = `${t("shown")} ${r.length}`;
  $("#list").innerHTML = r.map(w => `<li>${say(w.tr)}<div><b lang="tr">${esc(w.tr)}</b><span class="mean">${esc(L(w.m))}</span></div><span class="az" lang="az">${esc(w.az)}</span></li>`).join("");
}
function wordsPage() {
  view.innerHTML = `<h1>${t("words")}</h1><div class="pickers"><label>${t("find")}<input id="find" type="search" value="${esc(query)}"></label><label>${t("day")}<select id="wday"><option value="0">${t("allDays")}</option>${COURSE.map(d => `<option value="${d.n}" ${d.n === wday ? "selected" : ""}>${d.n}. ${esc(L(d.title))}</option>`).join("")}</select></label></div><p id="count"></p><ul class="wordlist" id="list"></ul>`;
  $("#find").oninput = e => { query = e.target.value; wordRows(); };
  $("#wday").onchange = e => { wday = +e.target.value; wordRows(); };
  wordRows();
}
function phrasesPage() {
  Sound.load("phrases");
  view.innerHTML = `<h1>${t("phrases")}</h1><p>${t("phHelp")}</p><p class="tools">${slowBox()}</p>${PHRASES.map(s => `<section class="rule"><h2>${esc(L(s.t))}</h2><ul class="wordlist">${lines(s.l).map(w => `<li>${say(w[0])}<div><b lang="tr">${esc(w[0])}</b><span class="mean">${esc(w[1 + S.lang])}</span></div><span class="az" lang="az">${esc(w[3])}</span></li>`).join("")}</ul></section>`).join("")}`;
  $("#slow").onchange = e => { S.slow = e.target.checked; save(); };
}
function azPage() {
  const head = (...k) => k.map(t).join("|");
  view.innerHTML = `<h1>${t("azerbaijani")}</h1><p>${t("azLead")}</p><section class="rule"><h2>${t("azLetters")}</h2><p>${fmt(t("azLet"))}</p></section>
    <section class="rule"><h2>${t("azFriends")}</h2>${table(`${t("words")}|${t("inTr")}|${t("inAz2")}\n` + AZ.friends.trim())}</section>
    <section class="rule"><h2>${t("azGram")}</h2>${table(head("meaning", "inTr", "inAz2") + "\n" + AZ.grammar.trim())}</section>
    <section class="rule"><h2>${t("azWords")}</h2>${table(head("inTr", "inAz2", "meaning") + "\n" + lines(AZ.words).map(w => `${w[0]}|${w[1]}|${w[2]}~${w[3]}`).join("\n"))}</section>`;
}

/* ---------- progress ---------- */
const pack = () => btoa(unescape(encodeURIComponent(JSON.stringify({v: 1, days: S.days, cards: S.cards, dates: S.dates}))));
function progressPage() {
  const res = Object.entries(S.days);
  view.innerHTML = `<h1>${t("progress")}</h1><ul class="stats"><li><b>${COURSE.filter(d => done(d.n)).length}</b> ${t("daysDone")}</li><li><b>${Object.keys(S.cards).length}</b> ${t("known")}</li><li><b>${S.dates.length}</b> ${t("streak")}</li></ul>
    <h2>${t("results")}</h2>${res.length ? `<ul class="bars">${res.map(([n, r]) => `<li><a href="#day-${n}">${t("day")} ${n}</a><span><i class="${r.best >= PASS ? "good" : ""}" style="width:${r.best}%"></i></span><b>${r.best}%</b></li>`).join("")}</ul>` : `<p>${t("noRes")}</p>`}
    <section class="rule"><p>${t("prHelp")}</p><p class="tools"><button class="btn" id="copy">${t("copy")}</button></p><label>${t("paste")}<textarea id="code" rows="3" spellcheck="false"></textarea></label><p class="tools"><button class="btn quiet" id="restore">${t("restore")}</button><button class="btn quiet danger" id="reset">${t("reset")}</button></p></section>`;
  $("#copy").onclick = async () => { try { await navigator.clipboard.writeText(pack()); note(t("copied")); } catch (e) { $("#code").value = pack(); $("#code").select(); } };
  $("#restore").onclick = () => {
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob($("#code").value.trim()))));
      if (d.v !== 1 || typeof d.days !== "object" || typeof d.cards !== "object" || !Array.isArray(d.dates)) throw 0;
      const days = {}, cards = {};
      for (const n in d.days) if (COURSE[n - 1]) days[n] = {best: Math.max(0, Math.min(100, +d.days[n].best || 0)), date: String(d.days[n].date), tries: +d.days[n].tries || 1};
      for (const k in d.cards) if (BY[k] && /^\d{4}-\d\d-\d\d$/.test(d.cards[k].d)) cards[k] = {b: Math.max(0, Math.min(6, d.cards[k].b | 0)), d: d.cards[k].d};
      Object.assign(S, {days, cards, dates: d.dates.map(String), parts: {}, run: null}); save(); route(); note(t("restored"));
    } catch (e) { note(t("bad")); }
  };
  $("#reset").onclick = e => { if (e.target.dataset.sure) { S = {...blank(), lang: S.lang}; save(); route(); } else { e.target.dataset.sure = 1; e.target.textContent = t("sure"); } };
}

/* ---------- navigation ---------- */
function morePage() {
  view.innerHTML = `<h1>${t("more")}</h1><p>${t("moreHelp")}</p><ul class="more">${[["practice", "mPractice"], ["tenses", "mTenses"], ["words", "mWords"], ["azerbaijani", "mAz"], ["progress", "mProg"]].map(([k, m]) => `<li><a href="#${k}"><b>${t(k)}</b><span>${t(m)}</span></a></li>`).join("")}</ul>`;
}
function practicePage() {
  view.innerHTML = `<h1>${t("practice")}</h1><section class="rule"><h2>${t("sits")}</h2><p>${t("siHelp")}</p><button class="btn" id="sits">${t("startNow")}</button></section>
    <section class="rule"><h2>${t("azq")}</h2><p>${t("azqHelp")}</p><button class="btn" id="azq">${t("startNow")}</button></section>
    <section class="rule"><h2>${t("stories")}</h2><p>${t("stHelp")}</p><ul class="more">${STORIES.map(s => `<li><button data-go="${s.n}-6"><b>${esc(L(s.t))}</b><span>${t("day")} ${s.n}</span></button></li>`).join("")}</ul></section>`;
  const upTo = Math.max(3, ...COURSE.filter(d => done(d.n)).map(d => d.n));
  $("#sits").onclick = () => startRun("talk", talks(COURSE.map(d => d.n).filter(n => n <= upTo), 8));
  $("#azq").onclick = () => startRun("azquiz", azQuiz());
}
const TABS = ["course", "review", "phrases", "more"];
const PAGES = {more: morePage, practice: practicePage, course: coursePage, review: reviewPage, tenses: tensesPage, words: wordsPage, phrases: phrasesPage, azerbaijani: azPage, progress: progressPage};
let here = "";
function navDraw() {
  const n = due(S.cards).length;
  $("#nav").innerHTML = TABS.map(k => `<a href="#${k}" ${k === here || (k === "more" && !TABS.includes(here) && !here.startsWith("day-")) || (k === "course" && here.startsWith("day-")) ? 'aria-current="page"' : ""}>${t(k)}${k === "review" && n ? ` <b>${n}</b>` : ""}</a>`).join("");
  const cur = $("#nav [aria-current]"); if (cur) $("#nav").scrollLeft = cur.offsetLeft - $("#nav").offsetLeft - 60;
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.lang === S.lang));
  document.documentElement.lang = S.lang ? "ru" : "en";
}
function route() {
  playing = false; Sound.stop(); document.body.className = "";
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
  if (g) return openPart(...g.dataset.go.split("-").map(Number));
  if (s) Sound.say(s.dataset.say, S.slow);
  if (st && here.startsWith("day-")) { step = +st.dataset.step; playing = false; lessonBody(COURSE[+here.slice(4) - 1]); }
  if (l) { S.lang = +l.dataset.lang; save(); route(); }
});
addEventListener("hashchange", route);
addEventListener("claude:export", e => { if (here === "words") e.detail.setRows("#list", WORDS.map(w => ({Day: w.day, Turkish: w.tr, English: w.m[0], Russian: w.m[1], Azerbaijani: w.az}))); });
route();
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {}
}
