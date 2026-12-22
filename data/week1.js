/* Lesson format (see README): lines are split on "|", bilingual table cells on "~" (English~Russian).
   words:   Turkish|English|Russian|Azerbaijani
   ex:      Turkish|English|Russian
   dialog:  speaker|Turkish|English|Russian
   quiz:    sentence with ___|correct,wrong,wrong|English|Russian|why (English)|why (Russian) */
DAY({
n: 1, title: ["Sounds and greetings", "Звуки и приветствия"],
goal: ["Read any Turkish word aloud and greet people.", "Читать вслух любое турецкое слово и здороваться."],
words: `
merhaba|hello|привет, здравствуйте|salam
günaydın|good morning|доброе утро|sabahınız xeyir
iyi günler|good day, have a nice day|добрый день, хорошего дня|günortanız xeyir
iyi akşamlar|good evening|добрый вечер|axşamınız xeyir
iyi geceler|good night|спокойной ночи|gecəniz xeyrə qalsın
hoşça kal|goodbye (you say it when leaving)|пока, счастливо оставаться|sağ ol, hələlik
görüşürüz|see you|увидимся|görüşərik
evet|yes|да|bəli, hə
hayır|no|нет|xeyr, yox
teşekkür ederim|thank you|спасибо, благодарю|təşəkkür edirəm
sağ ol|thanks (informal)|спасибо (на «ты»)|sağ ol
rica ederim|you're welcome|пожалуйста, не за что|dəyməz
lütfen|please|пожалуйста (просьба)|zəhmət olmasa
özür dilerim|I'm sorry|прошу прощения|üzr istəyirəm
nasılsın?|how are you? (informal)|как ты?|necəsən?
iyiyim|I'm fine|у меня всё хорошо|yaxşıyam`,
grammar: [
{h: ["Turkish is read exactly as it is written", "По-турецки читается ровно так, как написано"],
p: ["Each letter always has the same sound, so once you know the 29 letters you can read everything. Most are like English. Learn these ones, because they are different:",
"Каждая буква всегда читается одинаково. Выучите 29 букв, и вы сможете прочитать всё. Вот буквы, на которых ошибаются чаще всего:"],
t: `Letter~Буква|Sound~Звук|Example~Пример
c|j in "jam"~дж|cam
ç|ch in "chair"~ч|çay
ş|sh in "shop"~ш (мягче)|şeker
ğ|silent: makes the vowel before it longer~не читается, удлиняет гласную перед собой|dağ
ı|like the "e" in "taken", no dot!~ы|kapı
i|ee in "see"~и|iki
ö|like German ö: say "e" with round lips~как «ё» в «Лёва», без «й»|göz
ü|like German ü: say "ee" with round lips~как «ю» в «люк», без «й»|gün
j|s in "measure"~ж|garaj
y|y in "yes"~й|yol
h|always pronounced, also at the end~лёгкий выдох, слышен всегда|sabah`},
{h: ["ı and i are two different letters", "ı и i: две разные буквы"],
p: ["The dot is part of the letter. **ı** (capital **I**) and **i** (capital **İ**) can change the meaning: **sınır** is a border, **sinir** is a nerve or anger. When you type an answer in this app, use the letter buttons under the box.",
"Точка является частью буквы. **ı** (заглавная **I**) и **i** (заглавная **İ**) меняют смысл: **sınır** это граница, а **sinir** это нерв или злость. Когда пишете ответ, пользуйтесь кнопками с буквами под полем."],
ex: `Kapı açık.|The door is open.|Дверь открыта.
Çay sıcak.|The tea is hot.|Чай горячий.
Dağ yüksek.|The mountain is high.|Гора высокая.
Bugün hava güzel.|The weather is nice today.|Сегодня хорошая погода.`},
{h: ["Sen or siz: two ways to say \"you\"", "Sen и siz: «ты» и «вы»"],
p: ["Use **sen** with friends, family and children. Use **siz** with strangers, older people and officials, and also for several people. So \"How are you?\" is **Nasılsın?** to a friend and **Nasılsınız?** to a stranger.",
"**Sen** это «ты», **siz** это «вы»: всё как в русском. Другу говорят **Nasılsın?**, незнакомому или старшему говорят **Nasılsınız?**"],
ex: `Merhaba, nasılsınız?|Hello, how are you? (polite)|Здравствуйте, как вы?
İyiyim, teşekkür ederim.|I'm fine, thank you.|Хорошо, спасибо.`}],
dialog: {t: ["Two neighbours meet in the morning", "Два соседа встречаются утром"], l: `
A|Günaydın!|Good morning!|Доброе утро!
B|Günaydın! Nasılsınız?|Good morning! How are you?|Доброе утро! Как вы?
A|İyiyim, teşekkür ederim. Siz nasılsınız?|I'm fine, thank you. How are you?|Хорошо, спасибо. А вы как?
B|Ben de iyiyim, sağ olun.|I'm fine too, thanks.|У меня тоже всё хорошо, спасибо.
A|İyi günler!|Have a nice day!|Хорошего дня!
B|Görüşürüz!|See you!|Увидимся!`},
az: ["Azerbaijani uses almost the same alphabet plus three letters: **ə** (like \"a\" in \"cat\"), **x** (like \"ch\" in \"loch\") and **q** (a hard g). In Azerbaijan greet people with **Salam**. Everyone will also understand **Merhaba**.",
"В азербайджанском почти тот же алфавит и ещё три буквы: **ə** (как «я» в «мять»), **x** (как русское «х») и **q** (твёрдое «г»). В Азербайджане здороваются словом **Salam**, но и **Merhaba** поймут все."],
quiz: `
___, nasılsınız?|Merhaba,Hoşça kal,İyi geceler|Hello, how are you?|Здравствуйте, как вы?|Merhaba opens a conversation. The other two end it.|Merhaba начинает разговор, остальные два его заканчивают.
Teşekkür ederim. — ___|Rica ederim,Özür dilerim,Günaydın|Thank you. — You're welcome.|Спасибо. — Пожалуйста.|Rica ederim answers a thank-you. Lütfen is for requests.|Rica ederim отвечает на «спасибо». Lütfen говорят, когда просят.
Bir çay ___.|lütfen,rica ederim,evet|One tea, please.|Один чай, пожалуйста.|Lütfen is the "please" of a request.|Lütfen это «пожалуйста» в просьбе.
Doktor Bey, ___?|nasılsınız,nasılsın,iyiyim|Doctor, how are you?|Доктор, как вы?|With a doctor you use the polite siz form: nasılsınız.|С врачом говорят на «вы»: nasılsınız.
[дж] = ___|c,ç,j|Which letter has the sound "j" in "jam"?|Какая буква читается как «дж»?|c is "j" as in jam, ç is "ch", and Turkish j is the soft sound in "measure".|c это «дж», ç это «ч», а турецкая j это «ж».`
});

DAY({
n: 2, title: ["Vowel harmony and \"I am\"", "Гармония гласных и «я есть»"],
goal: ["Say who you are and understand why Turkish endings change.", "Сказать, кто вы, и понять, почему меняются турецкие окончания."],
words: `
ben|I|я|mən
sen|you (informal)|ты|sən
o|he, she, it|он, она, оно|o
biz|we|мы|biz
siz|you (polite or plural)|вы|siz
onlar|they|они|onlar
öğretmen|teacher|учитель|müəllim
öğrenci|student|ученик, студент|tələbə, şagird
doktor|doctor|врач|həkim
mühendis|engineer|инженер|mühəndis
ev hanımı|housewife|домохозяйка|evdar qadın
isim|name|имя|ad
yeni|new|новый|yeni
yorgun|tired|уставший|yorğun
mutlu|happy|счастливый|xoşbəxt
hasta|ill, sick|больной|xəstə`,
grammar: [
{h: ["Vowel harmony: the most important rule in Turkish", "Гармония гласных: главное правило турецкого"],
p: ["Turkish adds endings to words, and the vowel of the ending copies the **last vowel** of the word. There are only two patterns. Endings with **a/e** have two versions. Endings with **ı/i/u/ü** have four versions. In grammar books they are written **A** and **I**, and we do the same.",
"В турецком к словам добавляются окончания, и гласная окончания подстраивается под **последнюю гласную** слова. Есть всего две схемы. У окончаний с **a/e** два варианта. У окончаний с **ı/i/u/ü** четыре. В учебниках их обозначают **A** и **I**, и здесь тоже."],
t: `Last vowel~Последняя гласная|Type A~Тип A|Type I~Тип I|Example~Пример
a, ı|a|ı|kitap → kitaplar, kitabım
e, i|e|i|ev → evler, evim
o, u|a|u|okul → okullar, okulum
ö, ü|e|ü|gün → günler, günüm`},
{h: ["\"To be\" is an ending", "Глагол «быть» это окончание"],
p: ["Turkish has no separate word for \"am\" or \"are\". You add an ending to the noun or adjective. For he, she and it there is usually nothing at all. If the word ends in a vowel, **y** goes before the **I** and **we** endings: öğrenci**y**im.",
"Вместо «есть» к существительному или прилагательному добавляют окончание. В русском «Я врач» окончания нет, а в турецком оно **обязательно**: doktor**um**. У он/она обычно ничего не добавляют. Если слово кончается на гласную, перед окончаниями «я» и «мы» вставляется **y**: öğrenci**y**im."],
t: `Person~Лицо|Ending~Окончание|öğretmen|doktor|hasta
ben|-(y)Im|öğretmenim|doktorum|hastayım
sen|-sIn|öğretmensin|doktorsun|hastasın
o|—|öğretmen|doktor|hasta
biz|-(y)Iz|öğretmeniz|doktoruz|hastayız
siz|-sInIz|öğretmensiniz|doktorsunuz|hastasınız
onlar|-(lAr)|öğretmenler|doktorlar|hastalar`,
ex: `Ben öğrenciyim.|I am a student.|Я студент.
Sen çok yorgunsun.|You are very tired.|Ты очень устал.
Biz mutluyuz.|We are happy.|Мы счастливы.
O mühendis.|He is an engineer.|Он инженер.
Siz doktorsunuz.|You are a doctor.|Вы врач.`},
{h: ["Leave out ben, sen, biz", "Местоимения можно не говорить"],
p: ["The ending already shows the person, so people normally say **Yorgunum**, not **Ben yorgunum**. Add the pronoun only to stress it: **Ben** yorgunum = It's me who is tired.",
"Окончание уже показывает лицо, поэтому обычно говорят **Yorgunum**, а не **Ben yorgunum**. Местоимение добавляют, чтобы подчеркнуть: **Ben** yorgunum = Это я устал."],
ex: `Benim adım Leyla.|My name is Leyla.|Меня зовут Лейла.
Memnun oldum.|Nice to meet you.|Очень приятно.`}],
dialog: {t: ["Meeting a new person", "Знакомство"], l: `
A|Merhaba, benim adım Kemal.|Hello, my name is Kemal.|Здравствуйте, меня зовут Кемаль.
B|Merhaba, ben Anna. Memnun oldum.|Hello, I'm Anna. Nice to meet you.|Здравствуйте, я Анна. Очень приятно.
A|Ben de memnun oldum. Ben mühendisim.|Nice to meet you too. I'm an engineer.|Мне тоже очень приятно. Я инженер.
B|Ben öğretmenim.|I'm a teacher.|Я учитель.
A|Çok güzel!|Very nice!|Отлично!`},
az: ["The endings are nearly the same: **-am/-əm** for \"I\" and **-san/-sən** for \"you\". Turkish öğretmen**im** = Azerbaijani müəlliməm. For he or she Azerbaijani adds **-dır/-dir**: O həkim**dir** (He is a doctor).",
"Окончания почти те же: **-am/-əm** для «я» и **-san/-sən** для «ты». Турецкое öğretmen**im** = азербайджанское müəlliməm. Для он/она в азербайджанском добавляют **-dır/-dir**: O həkim**dir** (Он врач)."],
quiz: `
Ben doktor___.|um,im,ım|I am a doctor.|Я врач.|The last vowel of doktor is o, so type I becomes u.|Последняя гласная в doktor это o, поэтому окончание с u.
Sen öğrenci___.|sin,sın,sun|You are a student.|Ты студент.|After i the ending has i: -sin.|После i в окончании тоже i: -sin.
Biz hasta___.|yız,yiz,ız|We are ill.|Мы больны.|hasta ends in a vowel, so add y. After a comes ı.|hasta кончается на гласную, поэтому нужна y. После a идёт ı.
Siz yorgun___.|sunuz,sınız,siniz|You are tired.|Вы устали.|The last vowel is u, so both vowels in the ending are u.|Последняя гласная u, поэтому обе гласные в окончании u.
O mutlu___.|—,yum,sun|She is happy.|Она счастлива.|He, she and it take no ending.|Для он/она окончания нет.
Ben mutlu___.|yum,um,yım|I am happy.|Я счастлив.|mutlu ends in a vowel, so y is needed, and u copies u.|mutlu кончается на гласную: нужна y, а u повторяет u.`
});

DAY({
n: 3, title: ["Questions and \"not\"", "Вопросы и отрицание"],
goal: ["Ask yes/no questions, say \"I am not\", say where you are from.", "Задавать вопросы, говорить «я не…» и откуда вы."],
words: `
kim|who|кто|kim
ne|what|что|nə
nerede|where (at)|где|harada
nereli|from where (origin)|откуда родом|haralı
neden|why|почему|niyə, nə üçün
değil|not (with nouns and adjectives)|не (с именами и прилагательными)|deyil
Türk|Turkish (person)|турок, турчанка|türk
Rus|Russian (person)|русский, русская|rus
Azerbaycanlı|Azerbaijani (person)|азербайджанец|azərbaycanlı
Türkçe|Turkish (language)|турецкий язык|türk dili, türkcə
arkadaş|friend|друг|dost
komşu|neighbour|сосед|qonşu
evli|married|женатый, замужем|evli
bekâr|single, not married|холостой, не замужем|subay
aç|hungry|голодный|ac
hazır|ready|готовый|hazır`,
grammar: [
{h: ["Not: değil + ending", "Отрицание: değil + окончание"],
p: ["With nouns and adjectives, \"not\" is **değil**. It comes after the word, and the personal ending moves onto it.",
"С существительными и прилагательными «не» это **değil**. Оно стоит **после** слова, а личное окончание переходит на него."],
t: `Yes~Да|No~Нет
Yorgunum.|Yorgun değilim.
Hazırsın.|Hazır değilsin.
O evli.|O evli değil.
Türk'üz.|Türk değiliz.
Açsınız.|Aç değilsiniz.`,
ex: `Ben Türk değilim.|I am not Turkish.|Я не турок.
Biz hazır değiliz.|We are not ready.|Мы не готовы.`},
{h: ["Yes/no questions: mı, mi, mu, mü", "Вопросы «да или нет»: mı, mi, mu, mü"],
p: ["Put the little word **mI** after the thing you are asking about. It is written **separately** but it still follows vowel harmony. For ben, sen, biz and siz the personal ending joins **mI**, not the noun.",
"После слова, о котором спрашивают, ставится частица **mI**. Она похожа на русское «ли». Пишется **отдельно**, но подчиняется гармонии гласных. Личное окончание присоединяется к **mI**, а не к слову."],
t: `Person~Лицо|Question~Вопрос
ben|Hasta mıyım?
sen|Hasta mısın?
o|Hasta mı?
biz|Hasta mıyız?
siz|Hasta mısınız?
onlar|Hastalar mı?`,
ex: `Sen öğrenci misin?|Are you a student?|Ты студент?
O doktor mu?|Is he a doctor?|Он врач?
Yorgun musunuz?|Are you tired?|Вы устали?`},
{h: ["Question words stay in place", "Вопросительные слова"],
p: ["With **kim, ne, nerede, nereli** you do **not** use mI. The question word stands where the answer would stand.",
"С **kim, ne, nerede, nereli** частица mI **не нужна**. Вопросительное слово стоит там, где будет ответ."],
ex: `Bu kim?|Who is this?|Кто это?
Nerelisiniz?|Where are you from?|Откуда вы?
Bakülüyüm.|I am from Baku.|Я из Баку.
Neden yorgunsun?|Why are you tired?|Почему ты устал?`}],
dialog: {t: ["Where are you from?", "Откуда вы?"], l: `
A|Siz Türk müsünüz?|Are you Turkish?|Вы турок?
B|Hayır, Türk değilim. Siz nerelisiniz?|No, I'm not Turkish. Where are you from?|Нет, я не турок. А вы откуда?
A|Ben Azerbaycanlıyım. Bakülüyüm.|I'm Azerbaijani. I'm from Baku.|Я азербайджанец. Я из Баку.
B|Evli misiniz?|Are you married?|Вы женаты?
A|Evet, evliyim. Siz?|Yes, I'm married. And you?|Да, женат. А вы?
B|Ben bekârım.|I'm single.|Я не женат.`},
az: ["**değil** = **deyil**. In spoken Azerbaijani a yes/no question is often made with the voice alone: Sən tələbəsən? Careful: Azerbaijani **subay** means \"single\", but in Turkish **subay** is an army officer!",
"**değil** = **deyil**. В разговорном азербайджанском вопрос часто задают одной интонацией: Sən tələbəsən? Осторожно: азербайджанское **subay** значит «холостой», а в турецком **subay** это офицер!"],
quiz: `
Ben yorgun ___.|değilim,değil,değilsin|I am not tired.|Я не устал.|The "I" ending goes on değil: değilim.|Окончание «я» идёт на değil: değilim.
Sen hazır ___?|mısın,misin,musun|Are you ready?|Ты готов?|The last vowel of hazır is ı: mısın.|Последняя гласная в hazır это ı: mısın.
O doktor ___?|mu,mı,mü|Is he a doctor?|Он врач?|After o, the particle is mu.|После o частица mu.
Bu ___? — Bu, Ali.|kim,ne,nerede|Who is this? — This is Ali.|Кто это? — Это Али.|Ali is a person, so ask kim (who).|Али человек, поэтому kim (кто).
Türk ___? — Hayır, değilim.|müsünüz,mısınız,musunuz|Are you Turkish? — No.|Вы турок? — Нет.|After ü every vowel becomes ü: müsünüz.|После ü все гласные ü: müsünüz.
Siz ___? — Bakülüyüm.|nerelisiniz,nerelisiniz mi,kimsiniz mi|Where are you from? — From Baku.|Откуда вы? — Из Баку.|A question word never needs mi.|С вопросительным словом mi не нужна.`
});

DAY({
n: 4, title: ["This, that and plurals", "Это, то и множественное число"],
goal: ["Point at things, ask what they are, talk about more than one.", "Показывать на предметы, спрашивать, что это, говорить о нескольких предметах."],
words: `
bu|this|это, этот|bu
şu|that (the one I point at)|вон тот (на который показываю)|o, bu
ev|house, home|дом|ev
kapı|door|дверь|qapı
pencere|window|окно|pəncərə
masa|table|стол|masa, stol
sandalye|chair|стул|stul
kitap|book|книга|kitab
kalem|pen, pencil|ручка, карандаш|qələm
telefon|phone|телефон|telefon
anahtar|key|ключ|açar
çanta|bag|сумка|çanta
araba|car|машина|maşın
çocuk|child|ребёнок|uşaq
büyük|big|большой|böyük
küçük|small|маленький|kiçik`,
grammar: [
{h: ["Plural: -lar or -ler", "Множественное число: -lar или -ler"],
p: ["This is a type A ending. After a, ı, o, u use **-lar**. After e, i, ö, ü use **-ler**. That is the whole rule.",
"Это окончание типа A. После a, ı, o, u ставим **-lar**. После e, i, ö, ü ставим **-ler**. Это всё правило."],
t: `-lar|-ler
kapı → kapılar|ev → evler
masa → masalar|kalem → kalemler
çocuk → çocuklar|pencere → pencereler
telefon → telefonlar|göz → gözler`},
{h: ["Bu, şu, o", "Bu, şu, o"],
p: ["**bu** = near me. **şu** = the one I am pointing at. **o** = far away, or already mentioned. Before a noun they never change: **bu evler** = these houses. Alone, the plural is **bunlar, şunlar, onlar**.",
"**bu** = рядом со мной. **şu** = вон тот, на который показываю. **o** = далеко или уже известный. Перед существительным они не меняются: **bu evler** = эти дома. Отдельно множественное число: **bunlar, şunlar, onlar**."],
ex: `Bu ne?|What is this?|Что это?
Bu bir anahtar.|This is a key.|Это ключ.
Bunlar kitap.|These are books.|Это книги.
Şu araba yeni.|That car is new.|Вон та машина новая.
O ev çok büyük.|That house is very big.|Тот дом очень большой.`},
{h: ["Adjectives do not change", "Прилагательные не меняются"],
p: ["There is no gender in Turkish, and adjectives never change. The adjective goes **before** the noun. **bir** means \"a\" and goes between them: **büyük bir ev** = a big house. After the noun, the adjective makes a sentence: **Ev büyük** = The house is big.",
"В турецком нет рода, и прилагательные никогда не меняются. Прилагательное стоит **перед** существительным, а **bir** («один, какой-то») между ними: **büyük bir ev** = большой дом. После существительного получается предложение: **Ev büyük** = Дом большой."],
ex: `Küçük bir çanta.|A small bag.|Маленькая сумка.
Çanta küçük.|The bag is small.|Сумка маленькая.
Yeni telefonlar güzel.|New phones are nice.|Новые телефоны красивые.`}],
dialog: {t: ["What is this?", "Что это?"], l: `
A|Bu ne?|What is this?|Что это?
B|Bu bir anahtar.|It's a key.|Это ключ.
A|Şu büyük çanta kimin?|Whose is that big bag?|Чья вон та большая сумка?
B|O benim çantam.|That's my bag.|Это моя сумка.
A|Bunlar kitap mı?|Are these books?|Это книги?
B|Hayır, bunlar kitap değil, defter.|No, these aren't books, they're notebooks.|Нет, это не книги, это тетради.`},
az: ["The plural is the same: **-lar/-lər**. False friend: Azerbaijani **uşaq** is a child, but Turkish **uşak** is a servant. For a child in Turkish say **çocuk**. Many Azerbaijani words have **q** where Turkish has **k**: qapı/kapı, qələm/kalem.",
"Множественное число такое же: **-lar/-lər**. Ложный друг: азербайджанское **uşaq** это ребёнок, а турецкое **uşak** это слуга. Ребёнок по-турецки **çocuk**. Там, где в турецком **k**, в азербайджанском часто **q**: kapı/qapı, kalem/qələm."],
quiz: `
kapı → kapı___|lar,ler,lır|doors|двери|The last vowel is ı, so -lar.|Последняя гласная ı, значит -lar.
pencere → pencere___|ler,lar,lır|windows|окна|The last vowel is e, so -ler.|Последняя гласная e, значит -ler.
___ evler yeni.|Bu,Bunlar,Onlar|These houses are new.|Эти дома новые.|Before a noun use bu, even in the plural.|Перед существительным только bu, даже во множественном числе.
___ anahtar.|Bunlar,Bu bir,Şu bir|These are keys.|Это ключи.|Without a noun after it, "these" is bunlar.|Без существительного «эти» это bunlar.
Bu ___ araba.|yeni bir,yeniler bir,yeniler|This is a new car.|Это новая машина.|Adjective + bir + noun. Adjectives take no plural.|Прилагательное + bir + существительное. Прилагательное не меняется.
telefon → telefon___|lar,ler,lor|phones|телефоны|After o the A-type vowel is a.|После o гласная типа A это a.`
});

DAY({
n: 5, title: ["Numbers and shopping", "Числа и покупки"],
goal: ["Count to a million, ask prices, buy things.", "Считать до миллиона, спрашивать цену, покупать."],
words: `
bir|one|один|bir
iki|two|два|iki
üç|three|три|üç
dört|four|четыре|dörd
beş|five|пять|beş
altı|six|шесть|altı
yedi|seven|семь|yeddi
sekiz|eight|восемь|səkkiz
dokuz|nine|девять|doqquz
on|ten|десять|on
yirmi|twenty|двадцать|iyirmi
elli|fifty|пятьдесят|əlli
yüz|hundred|сто|yüz
bin|thousand|тысяча|min
kaç|how many|сколько (штук)|neçə
ne kadar|how much|сколько (цена, количество)|nə qədər, neçəyə
para|money|деньги|pul
ucuz|cheap|дешёвый|ucuz
pahalı|expensive|дорогой|bahalı`,
grammar: [
{h: ["Building any number", "Как составить любое число"],
p: ["Say the parts from big to small with nothing between them. 11 = **on bir** (ten one), 25 = **yirmi beş**, 348 = **üç yüz kırk sekiz**. 100 is just **yüz** and 1000 is just **bin**, without bir. A million is **bir milyon**.",
"Называйте части от большей к меньшей, без союзов. 11 = **on bir** (десять один), 25 = **yirmi beş**, 348 = **üç yüz kırk sekiz**. 100 это просто **yüz**, 1000 просто **bin**, без bir. Миллион это **bir milyon**."],
t: `10|20|30|40|50
on|yirmi|otuz|kırk|elli
60|70|80|90|100
altmış|yetmiş|seksen|doksan|yüz`,
ex: `on dokuz|nineteen|девятнадцать
otuz altı|thirty-six|тридцать шесть
yüz yetmiş dört|one hundred seventy-four|сто семьдесят четыре
iki bin yirmi yedi|two thousand twenty-seven|две тысячи двадцать семь`},
{h: ["No plural after a number", "После числа нет множественного"],
p: ["After a number, or after kaç and çok, the noun stays **singular**: **üç kitap**, not üç kitaplar. The number already shows that there is more than one.",
"После числа, а также после kaç и çok существительное стоит в **единственном** числе: **üç kitap**, не üç kitaplar. Число и так показывает количество."],
ex: `Beş çocuk.|Five children.|Пятеро детей.
Kaç kitap?|How many books?|Сколько книг?
İki çay, lütfen.|Two teas, please.|Два чая, пожалуйста.`},
{h: ["In a shop", "В магазине"],
p: ["**kaç** counts things, **ne kadar** asks the amount or price. **tane** means \"piece\": **iki tane** = two of them. **kilo** and **paket** work the same way.",
"**kaç** спрашивает о количестве штук, **ne kadar** о цене или объёме. **tane** значит «штука»: **iki tane** = две штуки. Так же работают **kilo** и **paket**."],
ex: `Bu ne kadar?|How much is this?|Сколько это стоит?
Yirmi beş lira.|Twenty-five lira.|Двадцать пять лир.
Bir kilo elma, lütfen.|One kilo of apples, please.|Килограмм яблок, пожалуйста.
Bu çok pahalı.|This is very expensive.|Это очень дорого.
Buyurun.|Here you are. / How can I help?|Вот, пожалуйста. / Слушаю вас.`}],
dialog: {t: ["At the market", "На рынке"], l: `
A|Buyurun!|Yes, how can I help?|Слушаю вас!
B|Merhaba. Elma ne kadar?|Hello. How much are the apples?|Здравствуйте. Сколько стоят яблоки?
A|Kilosu otuz lira.|Thirty lira a kilo.|Тридцать лир за кило.
B|Çok pahalı! Yirmi beş olur mu?|Too expensive! Is twenty-five OK?|Очень дорого! Двадцать пять пойдёт?
A|Tamam, olur. Kaç kilo?|OK, fine. How many kilos?|Хорошо, пойдёт. Сколько кило?
B|İki kilo, lütfen.|Two kilos, please.|Два кило, пожалуйста.
A|Elli lira. Teşekkürler.|Fifty lira. Thanks.|Пятьдесят лир. Спасибо.`},
az: ["Numbers are almost the same, but **bin** (1000) is **min** in Azerbaijani. In Azerbaijan the money is **manat** and money itself is **pul**. In Turkish **pul** is a postage stamp! \"How much is it?\" is **Neçəyədir?**",
"Числа почти одинаковые, но **bin** (1000) по-азербайджански **min**. Валюта в Азербайджане **manat**, а деньги **pul**. В турецком **pul** это почтовая марка! «Сколько стоит?» будет **Neçəyədir?**"],
quiz: `
üç ___|kitap,kitaplar,kitapler|three books|три книги|After a number the noun is singular.|После числа существительное в единственном числе.
45 = ___|kırk beş,elli dört,otuz beş|forty-five|сорок пять|kırk = 40, beş = 5.|kırk = 40, beş = 5.
100 = ___|yüz,bir yüz,on on|one hundred|сто|Yüz alone is 100. Do not add bir.|Просто yüz, без bir.
Bu telefon ___? — Bin lira.|ne kadar,kaç tane,nerede|How much is this phone? — A thousand lira.|Сколько стоит этот телефон? — Тысяча лир.|For a price ask ne kadar.|О цене спрашивают ne kadar.
Evde ___ sandalye var? — Dört.|kaç,ne kadar,kim|How many chairs at home? — Four.|Сколько стульев дома? — Четыре.|Counting things: kaç.|Считаем предметы: kaç.
78 = ___|yetmiş sekiz,seksen yedi,altmış sekiz|seventy-eight|семьдесят восемь|yetmiş = 70, sekiz = 8.|yetmiş = 70, sekiz = 8.`
});

DAY({
n: 6, title: ["There is, there isn't, where", "Есть, нет и где"],
goal: ["Say what exists and where things are.", "Говорить, что есть, чего нет и где что находится."],
words: `
var|there is, there are|есть, имеется|var
yok|there isn't, there aren't|нет, не имеется|yoxdur
burada|here|здесь|burada
orada|there|там|orada
oda|room|комната|otaq
mutfak|kitchen|кухня|mətbəx
banyo|bathroom|ванная|hamam otağı
okul|school|школа|məktəb
hastane|hospital|больница|xəstəxana
eczane|pharmacy|аптека|aptek
market|supermarket|супермаркет|market
sokak|street|улица|küçə
şehir|city|город|şəhər
yakın|near|близкий, близко|yaxın
uzak|far|далёкий, далеко|uzaq
şimdi|now|сейчас|indi`,
grammar: [
{h: ["-da, -de, -ta, -te: in, on, at", "-da, -de, -ta, -te: в, на, у"],
p: ["One ending covers \"in\", \"on\" and \"at\". It is type A: **-da** or **-de**. After the hard consonants **f s t k ç ş h p** the d becomes t: **-ta** or **-te**. Names get an apostrophe: **Bakü'de**.",
"Одно окончание заменяет «в», «на» и «у» (где?). Это тип A: **-da** или **-de**. После глухих **f s t k ç ş h p** буква d становится t: **-ta** или **-te**. С именами собственными ставят апостроф: **Bakü'de**."],
t: `Word~Слово|Where?~Где?
ev|evde
oda|odada
okul|okulda
market|markette
sokak|sokakta
Türkiye|Türkiye'de`,
ex: `Çocuklar okulda.|The children are at school.|Дети в школе.
Ben evdeyim.|I am at home.|Я дома.
Telefon masada.|The phone is on the table.|Телефон на столе.
Neredesin?|Where are you?|Где ты?`},
{h: ["Var and yok", "Var и yok"],
p: ["**var** = there is, **yok** = there isn't. They come at the **end**. The place comes first. To ask, add **mı**: **Var mı?** This is the best sentence to know in a shop.",
"**var** = есть, **yok** = нет. Они стоят в **конце**, а место в начале. Для вопроса добавьте **mı**: **Var mı?** Это самая полезная фраза в магазине."],
ex: `Evde ekmek yok.|There is no bread at home.|Дома нет хлеба.
Burada eczane var mı?|Is there a pharmacy here?|Здесь есть аптека?
Sokakta çok araba var.|There are many cars in the street.|На улице много машин.
Su var mı?|Is there any water?|Вода есть?`},
{h: ["Yok or değil?", "Yok или değil?"],
p: ["Use **yok** for \"there isn't\". Use **değil** for \"is not\". **Ali evde değil** = Ali is not at home. **Evde su yok** = There is no water at home.",
"**yok** это «нет, не имеется». **değil** это «не является, не находится». **Ali evde değil** = Али не дома. **Evde su yok** = Дома нет воды."],
ex: `Hastane uzak değil.|The hospital is not far.|Больница недалеко.
Bugün okul yok.|There is no school today.|Сегодня нет школы.`}],
dialog: {t: ["Looking for a pharmacy", "Ищем аптеку"], l: `
A|Affedersiniz, burada eczane var mı?|Excuse me, is there a pharmacy here?|Извините, здесь есть аптека?
B|Evet, var. Şu sokakta.|Yes, there is. In that street.|Да, есть. Вон на той улице.
A|Uzak mı?|Is it far?|Далеко?
B|Hayır, çok yakın.|No, it's very near.|Нет, очень близко.
A|Şimdi açık mı?|Is it open now?|Она сейчас открыта?
B|Evet, açık.|Yes, it's open.|Да, открыта.
A|Çok teşekkür ederim.|Thank you very much.|Большое спасибо.`},
az: ["**-da/-də** works the same but never becomes -ta: Turkish sokak**ta**, Azerbaijani küçə**də**. **yok** = **yoxdur**. In shops in Azerbaijan ask **Su var?** Buildings end in **-xana** where Turkish has **-hane**: xəstəxana/hastane.",
"**-da/-də** работает так же, но никогда не становится -ta: турецкое sokak**ta**, азербайджанское küçə**də**. **yok** = **yoxdur**. В магазине в Азербайджане спрашивают **Su var?** Где в турецком **-hane**, там в азербайджанском **-xana**: hastane/xəstəxana."],
quiz: `
Ali okul___.|da,de,ta|Ali is at school.|Али в школе.|l is a soft consonant and the last vowel is u: -da.|l звонкая, последняя гласная u: -da.
Market___ süt var.|te,de,ta|There is milk in the supermarket.|В супермаркете есть молоко.|After t, d becomes t; the last vowel is e: -te.|После t вместо d идёт t; последняя гласная e: -te.
Evde su ___.|yok,değil,yokum|There is no water at home.|Дома нет воды.|"There isn't" is yok.|«Нет, не имеется» это yok.
Ali evde ___.|değil,yok mu,var|Ali is not at home.|Али не дома.|"Is not" somewhere: değil.|«Не находится» это değil.
Burada market ___?|var mı,var mi,mı var|Is there a supermarket here?|Здесь есть супермаркет?|mı comes after var and follows its vowel a.|mı стоит после var и повторяет гласную a.
Ben sokak___yım.|ta,da,te|I am in the street.|Я на улице.|k is hard, so t; a gives a: sokaktayım.|k глухая, поэтому t; a даёт a: sokaktayım.`
});

DAY({
n: 7, test: 1, title: ["Week 1 review", "Повторение 1-й недели"],
goal: ["Check everything from days 1–6 and add a few connecting words.", "Проверить всё из дней 1–6 и добавить слова-связки."],
words: `
ve|and|и|və
ama|but|но|amma
veya|or|или|və ya
de|also, too (separate word)|тоже, также (отдельное слово)|də, da
çok|very, much, many|очень, много|çox
az|few, little|мало|az
bugün|today|сегодня|bu gün
yarın|tomorrow|завтра|sabah
dün|yesterday|вчера|dünən
her zaman|always|всегда|həmişə`,
grammar: [
{h: ["What you can do now", "Что вы уже умеете"],
p: ["Read this table aloud. If a line feels unclear, open that day again before you take the test.",
"Прочитайте таблицу вслух. Если какая-то строка непонятна, вернитесь к тому дню перед тестом."],
t: `Day~День|Pattern~Схема|Example~Пример
2|noun + (y)Im~имя + (y)Im|Öğretmenim.
3|değil + ending~değil + окончание|Hazır değilim.
3|mI + ending~mI + окончание|Hazır mısın?
4|-lAr|evler, arabalar
5|number + singular~число + ед. число|üç çocuk
6|-DA|evde, sokakta
6|var, yok|Su var mı?`},
{h: ["de/da: also", "de/da: тоже"],
p: ["**de/da** written separately means \"also\" and follows the word it belongs to: **Ben de** = me too. Written together, **-de/-da** means \"in, at\". Compare **ev de** (the house too) and **evde** (at home).",
"**de/da** отдельно значит «тоже» и стоит после своего слова: **Ben de** = я тоже. Слитно **-de/-da** значит «в, на». Сравните **ev de** (дом тоже) и **evde** (дома)."],
ex: `Ben de yorgunum.|I am tired too.|Я тоже устал.
Ev küçük ama güzel.|The house is small but nice.|Дом маленький, но красивый.
Ali ve Leyla evde.|Ali and Leyla are at home.|Али и Лейла дома.
Yarın okul var mı?|Is there school tomorrow?|Завтра есть школа?
Bugün hava çok sıcak.|It is very hot today.|Сегодня очень жарко.`}],
dialog: {t: ["A visit", "В гостях"], l: `
A|Hoş geldiniz!|Welcome!|Добро пожаловать!
B|Hoş bulduk! Eviniz çok güzel.|Thank you! Your home is very nice.|Спасибо! У вас очень красивый дом.
A|Teşekkür ederim. Çay var, kahve de var.|Thank you. There's tea, and coffee too.|Спасибо. Есть чай, и кофе тоже есть.
B|Bir çay, lütfen. Çocuklar nerede?|A tea, please. Where are the children?|Чай, пожалуйста. Где дети?
A|Odadalar. Siz aç mısınız?|They're in the room. Are you hungry?|Они в комнате. Вы голодны?
B|Hayır, aç değilim, sağ olun.|No, I'm not hungry, thank you.|Нет, я не голоден, спасибо.`},
az: ["Very important: in Azerbaijani **sabah** means **tomorrow**, but in Turkish **sabah** means **morning**. Turkish tomorrow is **yarın**. In Azerbaijani, morning is **səhər**. This mix-up causes many missed meetings!",
"Очень важно: в азербайджанском **sabah** это **завтра**, а в турецком **sabah** это **утро**. «Завтра» по-турецки **yarın**, а «утро» по-азербайджански **səhər**. Из-за этого часто путают встречи!"],
quiz: `
Ben ___ öğrenciyim.|de,da,te|I am a student too.|Я тоже студент.|"Also" is a separate word; after e it is de.|«Тоже» пишется отдельно; после e это de.
Oda küçük ___ güzel.|ama,veya,de|The room is small but nice.|Комната маленькая, но красивая.|ama = but.|ama = но.
Hastane___ kaç doktor var?|de,da,te|How many doctors are there in the hospital?|Сколько врачей в больнице?|hastane ends in e: -de.|hastane кончается на e: -de.
Siz mühendis ___?|misiniz,musunuz,mısınız|Are you an engineer?|Вы инженер?|After i: misiniz.|После i: misiniz.
Bunlar yeni ___.|değil,yok,değilim|These are not new.|Это не новые.|"Are not" = değil, and "they" needs no ending.|«Не являются» = değil, для «они» окончание не нужно.`
});
