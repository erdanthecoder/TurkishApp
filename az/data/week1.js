/* Lessons of the Azerbaijani course. Every text is [English, Russian]. Line formats:
   words   Azerbaijani|English|Russian|Turkish (for comparison)
   t       table, first line is the head, "English~Russian" inside a cell
   ex      Azerbaijani|English|Russian
   dialog  speaker|Azerbaijani|English|Russian
   note    how people really speak
   quiz    sentence with ___|right,wrong,wrong|English|Russian|why English|why Russian
   talk    c|situation EN|RU|they say|right reply|EN|RU|wrong|wrong      or
           w|situation EN|RU|they say|model / other models|EN|RU|key words (without special letters, "~" = or)
   say     sentence to speak|English|Russian|Turkish|topic (see extra.js)
   hear    what people say|how a book writes it|English|Russian */
DAY({
n: 1, title: ["Sounds and greetings", "Звуки и приветствия"],
goal: ["Read any Azerbaijani word aloud, say hello and thank you.", "Читать вслух любое азербайджанское слово, здороваться и благодарить."],
words: `
salam|hello, hi|здравствуйте, привет|merhaba, selam
bəli|yes|да|evet
xeyr|no (polite)|нет (вежливо)|hayır
yaxşı|good, well|хороший, хорошо|iyi
zəhmət olmasa|please|пожалуйста (просьба)|lütfen
təşəkkür edirəm|thank you|спасибо, благодарю|teşekkür ederim
sağ ol|thanks (to a friend)|спасибо (другу)|sağ ol
bağışlayın|sorry, excuse me|извините, простите|affedersiniz
sabahınız xeyir|good morning|доброе утро|günaydın
xudahafiz|goodbye|до свидания|hoşça kalın
çay|tea|чай|çay
su|water|вода|su`,
grammar: [
{h: ["Every letter has one sound", "Каждая буква читается одинаково"],
p: ["Azerbaijani is written as it is spoken. Learn these letters once and you can read everything. The most important one is **ə**: open your mouth wide and say the a in **cat**.",
"Азербайджанский пишется так, как говорится. Выучите эти буквы один раз и сможете читать всё. Самая важная **ə**: это широкое, открытое «э», почти «я» в слове **мять**."],
t: `Letter~Буква|Sounds like~Звучит как|Word~Слово
ə|a in cat~открытое «э»|gəl (come~иди)
x|ch in loch~х|yaxşı (good~хорошо)
q|g in go~твёрдое г|qapı (door~дверь)
ğ|a soft, long g~мягкое г, как в «ага»|dağ (mountain~гора)
c|j in jam~дж|can (soul~душа)
ç|ch in chair~ч|çay (tea~чай)
ş|sh in shop~ш|şəhər (city~город)
ı|i in cousin~ы|qız (girl~девочка)
ö|ur in burn, lips round~ё в «мёд»|göz (eye~глаз)
ü|u in French tu~ю в «люк»|üç (three~три)
j|s in pleasure~ж|jurnal (magazine~журнал)`,
ex: `Salam!|Hello!|Здравствуйте!
Bəli, zəhmət olmasa.|Yes, please.|Да, пожалуйста.
Xeyr, təşəkkür edirəm.|No, thank you.|Нет, спасибо.`},
{h: ["You: sən or siz", "«Ты» или «вы»: sən или siz"],
p: ["**Sən** is for one friend or a child. **Siz** is for a stranger, an older person or several people. The ending changes with it: Necə**sən**? to a friend, Necə**siniz**? to everyone else. When in doubt, use siz.",
"**Sən** говорят другу или ребёнку. **Siz** говорят незнакомому, старшему или нескольким людям. Меняется и окончание: Necə**sən**? другу, Necə**siniz**? всем остальным. Если сомневаетесь, говорите siz."],
ex: `Necəsən?|How are you? (to a friend)|Как ты?
Necəsiniz?|How are you? (polite)|Как вы?
Yaxşıyam, sağ olun.|I'm fine, thank you.|Хорошо, спасибо.`}],
dialog: {t: ["In the morning", "Утром"], l: `
A|Sabahınız xeyir!|Good morning!|Доброе утро!
B|Salam! Necəsiniz?|Hello! How are you?|Здравствуйте! Как вы?
A|Yaxşıyam, sağ olun. Siz necəsiniz?|I'm fine, thank you. How are you?|Хорошо, спасибо. А вы как?
B|Mən də yaxşıyam. Çay?|I'm fine too. Tea?|Я тоже хорошо. Чаю?
A|Bəli, zəhmət olmasa.|Yes, please.|Да, пожалуйста.`},
note: ["**Sağ ol** and **sağ olun** mean both thank you and goodbye. In the street people say **hə** for yes and **yox** for no. **Bəli** and **xeyr** are the polite forms: use them with strangers.",
"**Sağ ol** и **sağ olun** значат и «спасибо», и «до свидания». В обычной речи вместо «да» говорят **hə**, вместо «нет» **yox**. **Bəli** и **xeyr** вежливые: говорите их незнакомым."],
quiz: `
Salam, necə___?|siniz,sən,yəm|Hello, how are you? (to an older neighbour)|Здравствуйте, как вы? (пожилому соседу)|Siz goes with -siniz.|К siz подходит -siniz.
Yaxşı___, sağ olun.|yam,siniz,sən|I'm fine, thank you.|Хорошо, спасибо.|About yourself: -yam.|О себе: -yam.
Bəli, zəhmət ___.|olmasa,edirəm,xeyir|Yes, please.|Да, пожалуйста.|zəhmət olmasa = please.|zəhmət olmasa = пожалуйста.
Xeyr, təşəkkür ___.|edirəm,olmasa,olun|No, thank you.|Нет, спасибо.|təşəkkür edirəm = thank you.|təşəkkür edirəm = спасибо.
Sabahınız ___!|xeyir,yaxşı,salam|Good morning!|Доброе утро!|This greeting is always the same.|Это приветствие не меняется.
Salam, Leyla! Necə___?|sən,siniz,yəm|Hi Leyla! How are you? (a friend)|Привет, Лейла! Как ты?|A friend is sən.|Другу говорят sən.`,
talk: `
c|A neighbour greets you in the morning.|Утром с вами здоровается сосед.|Sabahınız xeyir!|Sabahınız xeyir!|Good morning!|Доброе утро!|Xudahafiz!|Bağışlayın!
w|Someone asks how you are. Say you are fine and thank them.|Вас спрашивают, как дела. Скажите, что хорошо, и поблагодарите.|Necəsiniz?|Yaxşıyam, sağ olun. / Yaxşıyam, təşəkkür edirəm.|I'm fine, thank you.|Хорошо, спасибо.|yaxsi,sag ol~tesekkur`,
say: `
Salam, necəsiniz?|Hello, how are you?|Здравствуйте, как вы?|Merhaba, nasılsınız?|0
Yaxşıyam, sağ olun.|I'm fine, thank you.|Хорошо, спасибо.|İyiyim, sağ olun.|0
Başa düşmədim.|I didn't understand.|Я не понял.|Anlamadım.|1`,
hear: `
Salam, buyurun.|Salam, buyurun.|Hello, how can I help you?|Здравствуйте, слушаю вас.
Necəsən, yaxşısan?|Necəsən, yaxşısanmı?|How are you, are you well?|Как ты, всё хорошо?`
});

DAY({
n: 2, title: ["Who I am", "Кто я"],
goal: ["Say your name, where you are from and who you are.", "Назвать своё имя, откуда вы и кто вы."],
words: `
mən|I|я|ben
sən|you (friend)|ты|sen
o|he, she, it|он, она, оно|o
biz|we|мы|biz
siz|you (polite or many)|вы|siz
ad|name|имя|ad, isim
müəllim|teacher|учитель|öğretmen
tələbə|student|студент|öğrenci
həkim|doctor|врач|doktor, hekim
dost|friend|друг|arkadaş, dost
yeni|new|новый|yeni
xoş|pleasant, nice|приятный|hoş`,
grammar: [
{h: ["Vowel harmony: the one big rule", "Гармония гласных: главное правило"],
p: ["Endings change their vowel to match the **last vowel** of the word. Small endings have two forms: **a** or **ə**. Others have four: **ı, i, u, ü**. You will soon hear it by yourself.",
"Гласная окончания подстраивается под **последнюю гласную** слова. У одних окончаний две формы: **a** или **ə**. У других четыре: **ı, i, u, ü**. Скоро вы будете слышать это сами."],
t: `Last vowel~Последняя гласная|2 forms~2 формы|4 forms~4 формы
a, ı|a|ı
o, u|a|u
e, ə, i|ə|i
ö, ü|ə|ü`},
{h: ["I am, you are, he is", "Я есть, ты есть, он есть"],
p: ["There is no separate word for **am** or **is**. An ending does it: həkim**əm**, I am a doctor. After a vowel a **y** comes in: tələbə**yəm**. The word mən can be left out.",
"Отдельного слова «есть» нет, его заменяет окончание: həkim**əm**, я врач. После гласной вставляется **y**: tələbə**yəm**. Слово mən можно не говорить."],
t: `Who~Кто|həkim|dost|tələbə
mən|həkiməm|dostam|tələbəyəm
sən|həkimsən|dostsan|tələbəsən
o|həkimdir|dostdur|tələbədir
biz|həkimik|dostuq|tələbəyik
siz|həkimsiniz|dostsunuz|tələbəsiniz
onlar|həkimdirlər|dostdurlar|tələbədirlər`,
ex: `Mən tələbəyəm.|I am a student.|Я студент.
Siz həkimsiniz?|Are you a doctor?|Вы врач?
Biz dostuq.|We are friends.|Мы друзья.
O, yeni müəllimdir.|He is the new teacher.|Он новый учитель.`},
{h: ["My name is…", "Меня зовут…"],
p: ["Say **Mənim adım** and your name. To ask, say **Adınız nədir?** or to a friend **Adın nədir?**",
"Скажите **Mənim adım** и своё имя. Чтобы спросить: **Adınız nədir?**, другу **Adın nədir?**"],
ex: `Mənim adım Annadır.|My name is Anna.|Меня зовут Анна.
Sizin adınız nədir?|What is your name?|Как вас зовут?
Çox xoşdur.|Nice to meet you.|Очень приятно.`}],
dialog: {t: ["A new neighbour", "Новая соседка"], l: `
A|Salam! Mən Rəşadam. Sizin adınız nədir?|Hello! I'm Rashad. What is your name?|Здравствуйте! Я Рашад. Как вас зовут?
B|Mənim adım Annadır.|My name is Anna.|Меня зовут Анна.
A|Çox xoşdur, Anna. Siz müəllimsiniz?|Nice to meet you, Anna. Are you a teacher?|Очень приятно, Анна. Вы учитель?
B|Xeyr, mən həkiməm. Bəs siz?|No, I am a doctor. And you?|Нет, я врач. А вы?
A|Mən tələbəyəm.|I am a student.|Я студент.`},
note: ["The ending **-dır, -dir, -dur, -dür** often loses its r in speech: Adın nə**di**? It is also left out when the meaning is clear: O, həkim.",
"Окончание **-dır, -dir, -dur, -dür** в разговоре часто теряет r: Adın nə**di**? Его и вовсе опускают, если и так понятно: O, həkim."],
quiz: `
Mən həkim___.|əm,am,yəm|I am a doctor.|Я врач.|Last vowel i, so ə.|Последняя гласная i, значит ə.
Mən tələbə___.|yəm,əm,yam|I am a student.|Я студент.|After a vowel comes y.|После гласной вставляется y.
Biz dost___.|uq,ik,ıq|We are friends.|Мы друзья.|After o comes u.|После o идёт u.
Siz müəllim___?|siniz,sunuz,sən|Are you a teacher?|Вы учитель?|Siz takes -siniz after i.|Для siz после i идёт -siniz.
Mənim ad___ Leyladır.|ım,ın,ınız|My name is Leyla.|Меня зовут Лейла.|My: -ım.|Мой: -ım.
Sizin ad___ nədir?|ınız,ım,ın|What is your name?|Как вас зовут?|Your, polite: -ınız.|Ваш: -ınız.`,
talk: `
c|Someone tells you his name. Be polite.|Человек назвал своё имя. Ответьте вежливо.|Mənim adım Rəşaddır.|Çox xoşdur.|Nice to meet you.|Очень приятно.|Xudahafiz.|Bağışlayın.
w|Someone asks your name. Tell them.|Вас спрашивают, как вас зовут. Ответьте.|Sizin adınız nədir?|Mənim adım Annadır. / Adım Annadır. / Mən Annayam.|My name is Anna.|Меня зовут Анна.|adim~men`,
say: `
Mənim adım Annadır.|My name is Anna.|Меня зовут Анна.|Benim adım Anna.|0
Sizin adınız nədir?|What is your name?|Как вас зовут?|Sizin adınız ne?|0
Çox xoşdur.|Nice to meet you.|Очень приятно.|Memnun oldum.|2`,
hear: `
Adın nədi?|Adın nədir?|What's your name?|Как тебя зовут?
Buyur, əyləş.|Buyur, əyləş.|Please, have a seat.|Пожалуйста, садись.`
});

DAY({
n: 3, title: ["Not, and yes or no questions", "«Не» и вопросы «да или нет»"],
goal: ["Say what you are not, ask simple questions, say where you are from.", "Говорить «я не…», задавать простые вопросы, говорить, откуда вы."],
words: `
deyil|not (is not)|не (не является)|değil
hə|yes (everyday)|да (разговорное)|evet
yox|no; there is not|нет; нету|yok, hayır
haralı|from where|откуда родом|nereli
azərbaycanca|in Azerbaijani|по-азербайджански|Azerice
türk|Turkish, a Turk|турецкий, турок|Türk
rus|Russian|русский|Rus
yorğun|tired|усталый|yorgun
xəstə|ill, sick|больной|hasta
hazır|ready|готовый|hazır
bir az|a little|немного|biraz
çox|very, much, many|очень, много|çok`,
grammar: [
{h: ["deyil means not", "deyil значит «не»"],
p: ["Put **deyil** after the word. The personal ending moves to deyil: hazır**am**, I'm ready, but hazır deyil**əm**, I'm not ready.",
"Поставьте **deyil** после слова. Личное окончание переходит на deyil: hazır**am**, я готов, но hazır deyil**əm**, я не готов."],
t: `Who~Кто|Yes~Да|No~Нет
mən|yorğunam|yorğun deyiləm
sən|yorğunsan|yorğun deyilsən
o|yorğundur|yorğun deyil
biz|yorğunuq|yorğun deyilik
siz|yorğunsunuz|yorğun deyilsiniz`,
ex: `Mən hazır deyiləm.|I am not ready.|Я не готов.
O, xəstə deyil.|She is not ill.|Она не больна.
Biz yorğun deyilik.|We are not tired.|Мы не устали.`},
{h: ["Questions: just raise your voice", "Вопрос: просто поднимите голос"],
p: ["A yes or no question has the same words as the answer. Only your voice goes up at the end. In books you also see the small word **mı, mi, mu, mü**, but in speech it is rare.",
"В вопросе «да или нет» те же слова, что и в ответе, только голос в конце идёт вверх. В книгах есть ещё частица **mı, mi, mu, mü**, но в разговоре она редка."],
ex: `Siz türksünüz?|Are you Turkish?|Вы турок?
Sən hazırsan?|Are you ready?|Ты готов?
Bu, çaydır?|Is this tea?|Это чай?`},
{h: ["From a place: -lı", "Из города: -lı"],
p: ["Add **-lı, -li, -lu, -lü** to a place: Bakı**lı**, someone from Baku. Haralı**sınız**? asks where you are from.",
"Добавьте к месту **-lı, -li, -lu, -lü**: Bakı**lı**, бакинец. Haralı**sınız**? спрашивает, откуда вы."],
ex: `Haralısınız?|Where are you from?|Откуда вы?
Mən bakılı deyiləm.|I am not from Baku.|Я не из Баку.`}],
dialog: {t: ["In a taxi", "В такси"], l: `
A|Siz türksünüz?|Are you Turkish?|Вы турок?
B|Yox, türk deyiləm.|No, I'm not Turkish.|Нет, я не турок.
A|Bəs haralısınız?|So where are you from?|А откуда вы?
B|Mən moskvalıyam. Bəs siz?|I'm from Moscow. And you?|Я из Москвы. А вы?
A|Mən gəncəliyəm. Azərbaycancanız yaxşıdır!|I'm from Ganja. Your Azerbaijani is good!|Я из Гянджи. Вы хорошо говорите по-азербайджански!
B|Sağ olun, bir az.|Thank you, a little.|Спасибо, немного.`},
note: ["**Bəs** opens a question back: Bəs siz? And you? You will hear it all day. **Hə** can sound short for a man you know, so say **bəli** to officials and older people.",
"**Bəs** начинает встречный вопрос: Bəs siz? А вы? Вы услышите его сто раз в день. **Hə** говорят своим, а чиновникам и старшим лучше **bəli**."],
quiz: `
Mən hazır ___.|deyiləm,deyil,yoxam|I am not ready.|Я не готов.|The ending -əm goes on deyil.|Окончание -əm стоит на deyil.
O, xəstə ___.|deyil,deyiləm,deyilsən|He is not ill.|Он не болен.|He or she: deyil without an ending.|Он или она: deyil без окончания.
Siz haralı___?|sınız,san,yam|Where are you from? (polite)|Откуда вы?|Siz takes -sınız after ı.|Для siz после ı идёт -sınız.
Sən yorğun___?|san,sınız,am|Are you tired? (a friend)|Ты устал?|Sən takes -san after u.|Для sən после u идёт -san.
Mən bakı___yam.|lı,li,lu|I am from Baku.|Я из Баку.|After ı comes -lı.|После ı идёт -lı.
Biz türk ___.|deyilik,deyilsiniz,deyiləm|We are not Turks.|Мы не турки.|We: deyilik.|Мы: deyilik.`,
talk: `
c|A shop assistant asks where you are from.|Продавец спрашивает, откуда вы.|Haralısınız?|Mən bakılıyam.|I'm from Baku.|Я из Баку.|Yaxşıyam, sağ olun.|Mən hazıram.
w|A friend asks if you are tired. Say no, you are not.|Друг спрашивает, устали ли вы. Скажите, что нет.|Yorğunsan?|Yox, yorğun deyiləm. / Xeyr, yorğun deyiləm. / Yox, deyiləm.|No, I'm not tired.|Нет, я не устал.|yox~xeyr,deyilem`,
say: `
Mən azərbaycanca bir az bilirəm.|I know a little Azerbaijani.|Я немного знаю азербайджанский.|Biraz Azerice biliyorum.|1
Haralısınız?|Where are you from?|Откуда вы?|Nerelisiniz?|0
Bağışlayın.|Excuse me. / Sorry.|Извините.|Affedersiniz.|2`,
hear: `
Haralısan?|Haralısan?|Where are you from?|Откуда ты?
Azərbaycanca bilirsiz?|Azərbaycanca bilirsinizmi?|Do you know Azerbaijani?|Вы знаете азербайджанский?`
});

DAY({
n: 4, title: ["What is this?", "Что это?"],
goal: ["Ask what things are called, describe them, talk about several things.", "Спрашивать, как что называется, описывать вещи, говорить о нескольких предметах."],
words: `
bu|this|это, этот|bu
nə|what|что|ne
kim|who|кто|kim
ev|house, home|дом|ev
qapı|door|дверь|kapı
açar|key|ключ|anahtar
telefon|phone|телефон|telefon
çanta|bag|сумка|çanta
kitab|book|книга|kitap
böyük|big|большой|büyük
kiçik|small|маленький|küçük
gözəl|beautiful|красивый|güzel`,
grammar: [
{h: ["This is, that is", "Это, то"],
p: ["**Bu** is near you, **o** is far away. For a clear sentence add **-dır**: Bu, kitab**dır**. There is no word for **a** or **the**.",
"**Bu** рядом с вами, **o** далеко. В полном предложении добавьте **-dır**: Bu, kitab**dır**."],
ex: `Bu nədir?|What is this?|Что это?
Bu, açardır.|This is a key.|Это ключ.
O kimdir?|Who is that?|Кто это?
Bu ev böyükdür.|This house is big.|Этот дом большой.`},
{h: ["The describing word never changes", "Прилагательное не меняется"],
p: ["It stands before the thing, just like in English: **böyük ev**, a big house, **böyük evlər**, big houses.",
"Оно стоит перед предметом и не меняется ни по родам, ни по числам: **böyük ev**, большой дом, **böyük evlər**, большие дома."],
ex: `Bu, gözəl çantadır.|This is a beautiful bag.|Это красивая сумка.
Yeni telefon kiçikdir.|The new phone is small.|Новый телефон маленький.`},
{h: ["More than one: -lar or -lər", "Много: -lar или -lər"],
p: ["After a, ı, o, u say **-lar**: kitab**lar**. After e, ə, i, ö, ü say **-lər**: ev**lər**. After a number there is no plural: **iki kitab**, two books.",
"После a, ı, o, u говорите **-lar**: kitab**lar**. После e, ə, i, ö, ü говорите **-lər**: ev**lər**. После числа множественное не нужно: **iki kitab**, две книги."],
ex: `Açarlar hazırdır.|The keys are ready.|Ключи готовы.
Bu evlər yenidir.|These houses are new.|Эти дома новые.
Kitablar gözəldir.|The books are beautiful.|Книги красивые.`}],
dialog: {t: ["Whose bag is it?", "Чья это сумка?"], l: `
A|Bağışlayın, bu nədir?|Excuse me, what is this?|Извините, что это?
B|Bu, çantadır.|This is a bag.|Это сумка.
A|Bu, sizin çantanızdır?|Is this your bag?|Это ваша сумка?
B|Yox, mənim çantam kiçikdir.|No, my bag is small.|Нет, моя сумка маленькая.
A|Bəs açarlar?|And the keys?|А ключи?
B|Hə, açarlar mənimdir. Sağ olun!|Yes, the keys are mine. Thank you!|Да, ключи мои. Спасибо!`},
note: ["If you don't know a word, point and ask **Bu nədir?** or **Buna nə deyirlər?** People like to help. In fast speech it becomes **Bu nədi?**",
"Не знаете слово? Покажите и спросите **Bu nədir?** или **Buna nə deyirlər?** Люди любят помогать. В быстрой речи это звучит как **Bu nədi?**"],
quiz: `
Bu ___dir?|nə,kim,o|What is this?|Что это?|A thing: nə. A person: kim.|О вещи: nə. О человеке: kim.
Kitab___ yenidir.|lar,lər,ler|The books are new.|Книги новые.|After a comes -lar.|После a идёт -lar.
Ev___ böyükdür.|lər,lar,i|The houses are big.|Дома большие.|After e comes -lər.|После e идёт -lər.
Bu, açar___.|dır,dir,dur|This is a key.|Это ключ.|After a comes -dır.|После a идёт -dır.
O ___dir?|kim,nə,bu|Who is that?|Кто это?|A person: kim.|О человеке: kim.
Bu telefon kiçik___.|dir,dır,dür|This phone is small.|Этот телефон маленький.|After i comes -dir.|После i идёт -dir.`,
talk: `
c|A child points at your bag.|Ребёнок показывает на вашу сумку.|Bu nədir?|Bu, çantadır.|This is a bag.|Это сумка.|O, həkimdir.|Mən yorğunam.
w|Someone holds up a key and asks what it is.|Вам показывают ключ и спрашивают, что это.|Bu nədir?|Bu, açardır. / Açardır. / Açar.|This is a key.|Это ключ.|acar`,
say: `
Bu nədir?|What is this?|Что это?|Bu nedir?|1
Buna azərbaycanca nə deyirlər?|What is this called in Azerbaijani?|Как это называется по-азербайджански?|Azericede buna ne denir?|1
Çox gözəldir!|It's very beautiful!|Очень красиво!|Çok güzel!|2`,
hear: `
Bu kimindi?|Bu kimindir?|Whose is this?|Чьё это?
Nə lazımdı?|Nə lazımdır?|What do you need?|Что вам нужно?`
});

DAY({
n: 5, title: ["Numbers and prices", "Числа и цены"],
goal: ["Count, ask the price and understand the answer.", "Считать, спрашивать цену и понимать ответ."],
words: `
bir|one|один|bir
iki|two|два|iki
üç|three|три|üç
dörd|four|четыре|dört
beş|five|пять|beş
on|ten|десять|on
iyirmi|twenty|двадцать|yirmi
yüz|hundred|сто|yüz
manat|manat (money)|манат|manat
neçə|how many|сколько (штук)|kaç
ucuz|cheap|дешёвый|ucuz
baha|expensive|дорогой|pahalı`,
grammar: [
{h: ["Count to ninety-nine", "Счёт до девяноста девяти"],
p: ["Say the ten, then the one: **iyirmi beş** is 25. Nothing else changes. Learn the two columns by heart, aloud.",
"Сначала десяток, потом единица: **iyirmi beş** это 25. Больше ничего не меняется. Выучите оба столбца вслух."],
t: `1 to 10~от 1 до 10|Tens~Десятки
1 bir|10 on
2 iki|20 iyirmi
3 üç|30 otuz
4 dörd|40 qırx
5 beş|50 əlli
6 altı|60 altmış
7 yeddi|70 yetmiş
8 səkkiz|80 səksən
9 doqquz|90 doxsan`,
ex: `İyirmi beş manat.|Twenty-five manats.|Двадцать пять манатов.
Əlli iki.|Fifty-two.|Пятьдесят два.
Yüz otuz manat.|A hundred and thirty manats.|Сто тридцать манатов.`},
{h: ["How much is it?", "Сколько это стоит?"],
p: ["**Neçəyədir?** asks the price. **Neçə** asks how many, and the thing stays singular: neçə **kitab**, how many books. One manat has a hundred **qəpik**.",
"**Neçəyədir?** спрашивает цену. **Neçə** спрашивает «сколько штук», и предмет остаётся в единственном числе: neçə **kitab**, сколько книг. В одном манате сто **qəpik**."],
ex: `Bu neçəyədir?|How much is this?|Сколько это стоит?
Üç manat əlli qəpik.|Three manats fifty.|Три маната пятьдесят копеек.
Bu çox bahadır.|This is very expensive.|Это очень дорого.
Çay ucuzdur.|Tea is cheap.|Чай дешёвый.`}],
dialog: {t: ["A phone case", "Чехол для телефона"], l: `
A|Salam! Bu neçəyədir?|Hello! How much is this?|Здравствуйте! Сколько это стоит?
B|İyirmi manat.|Twenty manats.|Двадцать манатов.
A|Çox bahadır. On beş?|That's very expensive. Fifteen?|Очень дорого. Пятнадцать?
B|Yaxşı, on səkkiz manat.|All right, eighteen manats.|Хорошо, восемнадцать манатов.
A|Yaxşı, sağ olun.|All right, thank you.|Хорошо, спасибо.`},
note: ["At a market you may ask for a lower price. In a shop with price tags you may not. In speech prices are short: **iyirmi beşə**, for twenty-five.",
"На базаре можно торговаться, в магазине с ценниками нет. В разговоре цены короткие: **iyirmi beşə**, за двадцать пять."],
quiz: `
Bu neçə___dir?|yə,də,dən|How much is this?|Сколько это стоит?|Neçəyədir is one question to learn whole.|Neçəyədir учите целиком.
İyirmi ___ manat.|beş,on,yüz|Twenty-five manats.|Двадцать пять манатов.|5 is beş.|5 это beş.
Neçə ___?|kitab,kitablar,kitabdır|How many books?|Сколько книг?|No plural after neçə.|После neçə нет множественного.
Bu çox baha___.|dır,dir,dur|This is very expensive.|Это очень дорого.|After a comes -dır.|После a идёт -dır.
Üç ___.|açar,açarlar,açarlı|Three keys.|Три ключа.|No plural after a number.|После числа нет множественного.
Çay ucuz___.|dur,dır,dür|Tea is cheap.|Чай дешёвый.|After u comes -dur.|После u идёт -dur.`,
talk: `
c|You like a bag and want to know the price.|Вам понравилась сумка, вы хотите узнать цену.|Salam, buyurun.|Bu neçəyədir?|How much is this?|Сколько это стоит?|Bu kimdir?|Mən hazıram.
w|The seller asks for fifty manats. Say it is very expensive.|Продавец просит пятьдесят манатов. Скажите, что это очень дорого.|Əlli manat.|Çox bahadır. / Bu çox bahadır. / Bahadır.|It's very expensive.|Очень дорого.|baha`,
say: `
Bu neçəyədir?|How much is this?|Сколько это стоит?|Bu ne kadar?|3
Çox bahadır.|It's very expensive.|Очень дорого.|Çok pahalı.|3
Endirim var?|Is there a discount?|Есть скидка?|İndirim var mı?|3`,
hear: `
Neçə dənə?|Neçə dənə?|How many pieces?|Сколько штук?
Xırda pulun var?|Xırda pulunuz varmı?|Do you have small change?|Есть мелочь?`
});

DAY({
n: 6, title: ["There is, there isn't, where", "Есть, нет, где"],
goal: ["Ask if something is there and where it is.", "Спрашивать, есть ли что-то и где оно."],
words: `
var|there is|есть, имеется|var
harada|where|где|nerede
burada|here|здесь|burada
orada|there|там|orada
masa|table|стол|masa
otaq|room|комната|oda
küçə|street|улица|sokak
mağaza|shop|магазин|mağaza, dükkân
tualet|toilet|туалет|tuvalet
yaxın|near|близкий, близко|yakın
uzaq|far|далёкий, далеко|uzak
indi|now|сейчас|şimdi`,
grammar: [
{h: ["var and yoxdur", "var и yoxdur"],
p: ["**Var** means there is, **yoxdur** or short **yox** means there is not. Both stand at the end. To ask, raise your voice: Su **var**?",
"**Var** значит «есть», **yoxdur** или коротко **yox** значит «нет». Оба стоят в конце. Чтобы спросить, поднимите голос: Su **var**?"],
ex: `Burada mağaza var?|Is there a shop here?|Здесь есть магазин?
İndi su yoxdur.|There is no water now.|Сейчас нет воды.
Orada iki otaq var.|There are two rooms there.|Там две комнаты.`},
{h: ["In, at, on: -da or -də", "В, на: -da или -də"],
p: ["One ending for all three: ev**də**, at home, masa**da**, on the table, Bakı**da**, in Baku. After a, ı, o, u say **-da**, after e, ə, i, ö, ü say **-də**. After bu and o an n comes in: bu**nda**, o**nda**.",
"Одно окончание на все случаи: ev**də**, дома, masa**da**, на столе, Bakı**da**, в Баку. После a, ı, o, u говорите **-da**, после e, ə, i, ö, ü говорите **-də**. После bu и o вставляется n: bu**nda**, o**nda**."],
t: `Word~Слово|Where~Где
ev|evdə
küçə|küçədə
otaq|otaqda
masa|masada
Bakı|Bakıda`,
ex: `Telefon masadadır.|The phone is on the table.|Телефон на столе.
Mən evdəyəm.|I am at home.|Я дома.
Tualet haradadır?|Where is the toilet?|Где туалет?
Onlar küçədədir.|They are in the street.|Они на улице.`}],
dialog: {t: ["Looking for a shop", "Где магазин?"], l: `
A|Bağışlayın, burada mağaza var?|Excuse me, is there a shop here?|Извините, здесь есть магазин?
B|Hə, var.|Yes, there is.|Да, есть.
A|Haradadır? Uzaqdır?|Where is it? Is it far?|Где он? Далеко?
B|Yox, çox yaxındır. O küçədədir.|No, it's very near. It is in that street.|Нет, очень близко. На той улице.
A|Çox sağ olun!|Thank you very much!|Большое спасибо!`},
note: ["In speech **harada, burada, orada** lose a vowel: **harda, burda, orda**. Learn to hear both. **Yoxdur** becomes **yoxdu** or just **yox**.",
"В разговоре **harada, burada, orada** теряют гласную: **harda, burda, orda**. Учитесь слышать обе формы. **Yoxdur** превращается в **yoxdu** или просто **yox**."],
quiz: `
Telefon masa___dır.|da,də,ta|The phone is on the table.|Телефон на столе.|After a comes -da.|После a идёт -da.
Mən ev___yəm.|də,da,di|I am at home.|Я дома.|After e comes -də.|После e идёт -də.
Burada su ___.|yoxdur,deyil,yoxam|There is no water here.|Здесь нет воды.|There is not: yoxdur.|Нет (не имеется): yoxdur.
Tualet ___dır?|harada,orada,nə|Where is the toilet?|Где туалет?|Where: harada.|Где: harada.
Orada mağaza ___?|var,dır,deyil|Is there a shop there?|Там есть магазин?|There is: var.|Есть: var.
Uşaqlar küçə___dir.|də,da,yə|The children are in the street.|Дети на улице.|After ə comes -də.|После ə идёт -də.`,
talk: `
c|A friend phones and asks where you are.|Друг звонит и спрашивает, где вы.|Haradasan?|Evdəyəm.|I'm at home.|Я дома.|Ev var.|Uzaq deyil.
w|You need a shop. Ask a passer-by if there is one here.|Вам нужен магазин. Спросите прохожего, есть ли он здесь.|Bəli, buyurun.|Burada mağaza var? / Bağışlayın, burada mağaza var? / Mağaza haradadır?|Is there a shop here?|Здесь есть магазин?|magaza,var~harada`,
say: `
Tualet haradadır?|Where is the toilet?|Где туалет?|Tuvalet nerede?|4
Bu yaxınlıqda mağaza var?|Is there a shop nearby?|Рядом есть магазин?|Yakında bir mağaza var mı?|4
Mən evdəyəm.|I'm at home.|Я дома.|Evdeyim.|0`,
hear: `
Bura gəl.|Buraya gəl.|Come here.|Иди сюда.
Hardasan?|Haradasan?|Where are you?|Ты где?`
});

DAY({
n: 7, test: 1, title: ["Week 1 test", "Тест недели 1"],
goal: ["Use everything from the first week in a shop.", "Применить всё из первой недели в магазине."],
words: `
çörək|bread|хлеб|ekmek
süd|milk|молоко|süt
pul|money|деньги|para
kart|card|карта|kart
paket|carrier bag|пакет|poşet
açıq|open|открытый|açık
bağlı|closed|закрытый|kapalı
bu gün|today|сегодня|bugün`,
grammar: [
{h: ["Your first week on one page", "Первая неделя на одной странице"],
p: ["You can already build hundreds of sentences. Read each line aloud, then change one word in it.",
"Вы уже можете составить сотни предложений. Прочитайте каждую строку вслух, потом замените в ней одно слово."],
t: `You want to say~Вы хотите сказать|Azerbaijani~По-азербайджански
I am~я есть|yorğunam, tələbəyəm
I am not~я не|yorğun deyiləm
there is~есть|su var
there is not~нет|su yoxdur
where~где|haradadır?
how much~сколько стоит|neçəyədir?
on, in, at~на, в|masada, evdə`,
ex: `Bu gün mağaza bağlıdır.|The shop is closed today.|Сегодня магазин закрыт.
Çörək var, süd yoxdur.|There is bread, there is no milk.|Хлеб есть, молока нет.
Pul çantadadır.|The money is in the bag.|Деньги в сумке.
Mağaza açıqdır?|Is the shop open?|Магазин открыт?`}],
dialog: {t: ["In a small shop", "В маленьком магазине"], l: `
A|Salam! Çörək var?|Hello! Is there any bread?|Здравствуйте! Хлеб есть?
B|Salam! Hə, var. Buyurun.|Hello! Yes, there is. Here you are.|Здравствуйте! Да, есть. Пожалуйста.
A|Bir süd də, zəhmət olmasa. Neçəyədir?|A milk too, please. How much is it?|И одно молоко, пожалуйста. Сколько стоит?
B|Üç manat iyirmi qəpik. Paket lazımdır?|Three manats twenty. Do you need a bag?|Три маната двадцать копеек. Пакет нужен?
A|Yox, sağ olun. Kart olar?|No, thank you. Can I pay by card?|Нет, спасибо. Картой можно?
B|Əlbəttə.|Of course.|Конечно.`},
note: ["**Olar?** is a magic word: point at something and ask **Olar?** It means may I, is it possible. The answer is **olar** or **olmaz**.",
"**Olar?** волшебное слово: покажите на что-нибудь и спросите **Olar?** Это «можно?». Ответ будет **olar** или **olmaz**."],
quiz: `
Bu gün mağaza bağlı___.|dır,dir,dur|The shop is closed today.|Сегодня магазин закрыт.|After ı comes -dır.|После ı идёт -dır.
Süd ___, çörək yoxdur.|var,yox,deyil|There is milk, there is no bread.|Молоко есть, хлеба нет.|There is: var.|Есть: var.
Pul çanta___dır.|da,də,dan|The money is in the bag.|Деньги в сумке.|After a comes -da.|После a идёт -da.
Mən yorğun ___.|deyiləm,deyil,yoxdur|I am not tired.|Я не устал.|I am not: deyiləm.|Я не: deyiləm.
Siz hazır___?|sınız,siniz,san|Are you ready? (polite)|Вы готовы?|After ı comes -sınız.|После ı идёт -sınız.
Bu, yeni kart___.|dır,dir,dur|This is a new card.|Это новая карта.|After a comes -dır.|После a идёт -dır.`,
talk: `
c|You are at the till with a full basket.|Вы на кассе с полной корзиной.|Paket lazımdır?|Yox, sağ olun.|No, thank you.|Нет, спасибо.|Mən paketəm.|Haradadır?
w|You are in a small shop. Ask if there is milk.|Вы в маленьком магазине. Спросите, есть ли молоко.|Salam, buyurun.|Süd var? / Salam, süd var? / Sizdə süd var?|Is there any milk?|Молоко есть?|sud,var`,
say: `
Kartla olar?|Can I pay by card?|Картой можно?|Kartla olur mu?|3
Paket lazım deyil.|I don't need a bag.|Пакет не нужен.|Poşet lazım değil.|3
Olar?|May I?|Можно?|Olur mu?|2`,
hear: `
Nağd, yoxsa kart?|Nağd, yoxsa kart?|Cash or card?|Наличными или картой?
Paket lazımdı?|Paket lazımdır?|Do you need a bag?|Пакет нужен?`,
story: {t: ["Leyla's new home", "Новый дом Лейлы"], l: `
Mən Leylayam, bakılı deyiləm.|I'm Leyla, I'm not from Baku.|Я Лейла, я не из Баку.
İndi mən Bakıdayam.|Now I am in Baku.|Сейчас я в Баку.
Bu, yeni evdir.|This is the new home.|Это новый дом.
Ev kiçikdir, amma gözəldir.|The home is small but beautiful.|Дом маленький, но красивый.
Orada üç otaq var.|There are three rooms there.|Там три комнаты.
Mağaza çox yaxındır.|The shop is very near.|Магазин очень близко.
Bu gün mən yorğunam, amma yaxşıyam!|Today I am tired, but I'm fine!|Сегодня я устала, но мне хорошо!`, q: `
Leyla haralıdır?|bakılı deyil|bakılıdır|həkimdir|Where is Leyla from?|Откуда Лейла?
Evdə neçə otaq var?|üç|iki|beş|How many rooms are there?|Сколько комнат в доме?
Mağaza haradadır?|yaxında|uzaqda|evdə|Where is the shop?|Где магазин?`}
});
