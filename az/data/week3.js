DAY({
n: 15, title: ["I have", "У меня есть"],
goal: ["Say what you have and don't have, and whose things are.", "Говорить, что у вас есть и чего нет, и чьи это вещи."],
words: `
maşın|car|машина|araba
iş yeri|workplace|место работы|iş yeri
vaxt|time (free time)|время (свободное)|vakit, zaman
sual|question|вопрос|soru
problem|problem|проблема|sorun
nömrə|number|номер|numara
kömək|help|помощь|yardım
rəng|colour|цвет|renk
ağ|white|белый|beyaz
qara|black|чёрный|siyah
qırmızı|red|красный|kırmızı
göy|blue|синий, голубой|mavi`,
grammar: [
{h: ["My car exists: maşınım var", "«Моя машина есть»: maşınım var"],
p: ["There is no verb to have. Say **my … exists**: Maşın**ım var**, I have a car. **Yoxdur** makes it negative: Maşın**ım yoxdur**.",
"Глагола «иметь» нет. Говорят **моя … есть**: Maşın**ım var**, у меня есть машина. Отрицание с **yoxdur**: Maşın**ım yoxdur**."],
t: `Who~У кого|I have time~есть время|no time~нет времени
mənim|vaxtım var|vaxtım yoxdur
sənin|vaxtın var|vaxtın yoxdur
onun|vaxtı var|vaxtı yoxdur
bizim|vaxtımız var|vaxtımız yoxdur
sizin|vaxtınız var|vaxtınız yoxdur`,
ex: `Mənim bir sualım var.|I have a question.|У меня есть вопрос.
Vaxtınız var?|Do you have time?|У вас есть время?
Maşınımız yoxdur.|We don't have a car.|У нас нет машины.
Problem yoxdur.|No problem.|Нет проблем.`},
{h: ["Leyla's car: two endings", "Машина Лейлы: два окончания"],
p: ["Both words get an ending: Leyla**nın** maşın**ı**. The owner takes **-ın, -in, -un, -ün**, after a vowel **-nın**. The thing takes **-ı** or after a vowel **-sı**.",
"Окончание получают оба слова: Leyla**nın** maşın**ı**. Хозяин получает **-ın, -in, -un, -ün**, после гласной **-nın**. Вещь получает **-ı**, а после гласной **-sı**."],
ex: `Leylanın maşını ağdır.|Leyla's car is white.|Машина Лейлы белая.
Evin qapısı bağlıdır.|The door of the house is closed.|Дверь дома закрыта.
Qardaşımın nömrəsi yoxdur.|I don't have my brother's number.|У меня нет номера брата.
Bu rəngin adı nədir?|What is this colour called?|Как называется этот цвет?`}],
dialog: {t: ["Do you have a minute?", "Есть минутка?"], l: `
A|Salam, vaxtın var?|Hi, do you have time?|Привет, у тебя есть время?
B|Bir az var. Nə olub?|A little. What happened?|Немного есть. Что случилось?
A|Bir sualım var. Rəşadın nömrəsi səndə var?|I have a question. Do you have Rashad's number?|У меня вопрос. У тебя есть номер Рашада?
B|Hə, məndə var. Niyə?|Yes, I have it. Why?|Да, есть. А что?
A|Onun qara maşını bizim qapıdadır.|His black car is at our door.|Его чёрная машина стоит у нашей двери.
B|Problem yoxdur, indi zəng edirəm.|No problem, I'm calling now.|Нет проблем, сейчас позвоню.`},
note: ["**Məndə var** means I have it **on me**, right now: Açar məndədir, I've got the key. **Mənim açarım var** means I own a key. Shops say **Bizdə var** or **Bizdə yoxdur**.",
"**Məndə var** значит «у меня **при себе**»: Açar məndədir, ключ у меня. **Mənim açarım var** значит «у меня есть свой ключ». В магазине говорят **Bizdə var** или **Bizdə yoxdur**."],
quiz: `
Mənim vaxt___ yoxdur.|ım,ın,ı|I don't have time.|У меня нет времени.|My: -ım.|Мой: -ım.
Leyla___ maşını ağdır.|nın,ın,nı|Leyla's car is white.|Машина Лейлы белая.|The owner after a vowel: -nın.|Хозяин после гласной: -nın.
Evin qapı___ qırmızıdır.|sı,ı,nı|The door of the house is red.|Дверь дома красная.|The thing after a vowel: -sı.|Вещь после гласной: -sı.
Sizin sual___ var?|ınız,ımız,ın|Do you have a question?|У вас есть вопрос?|Your, polite: -ınız.|Ваш: -ınız.
Bizim maşınımız ___.|yoxdur,deyil,yoxuq|We don't have a car.|У нас нет машины.|Not to have: yoxdur.|Нет чего-то: yoxdur.
Açar mən___dir.|də,ə,i|I've got the key.|Ключ у меня.|On me: məndə.|У меня: məndə.`,
talk: `
c|A colleague comes to you with a paper.|Коллега подходит к вам с бумагой.|Vaxtınız var?|Hə, buyurun.|Yes, go ahead.|Да, слушаю.|Hə, evliyəm.|Saat yoxdur.
w|In an office. Say that you have a question.|Вы в учреждении. Скажите, что у вас есть вопрос.|Buyurun, eşidirəm.|Bir sualım var. / Mənim bir sualım var. / Sualım var.|I have a question.|У меня есть вопрос.|sualim,var`,
say: `
Bir sualım var.|I have a question.|У меня есть вопрос.|Bir sorum var.|1
Problem yoxdur.|No problem.|Нет проблем.|Sorun yok.|2
Telefon nömrəniz neçədir?|What is your phone number?|Какой у вас номер телефона?|Telefon numaranız kaç?|0`,
hear: `
Vaxtın var?|Vaxtın varmı?|Do you have time?|У тебя есть время?
Sənə sözüm var.|Sənə sözüm var.|I have something to tell you.|Мне надо тебе кое-что сказать.`
});

DAY({
n: 16, title: ["Past tense: I did", "Прошедшее время: я сделал"],
goal: ["Say what happened yesterday.", "Рассказать, что было вчера."],
words: `
dünən|yesterday|вчера|dün
keçən həftə|last week|на прошлой неделе|geçen hafta
əvvəl|ago, before|назад, раньше|önce
görmək|to see|видеть|görmek
demək|to say|сказать|demek
tapmaq|to find|находить|bulmak
itirmək|to lose|терять|kaybetmek
satmaq|to sell|продавать|satmak
açmaq|to open|открывать|açmak
bağlamaq|to close|закрывать|kapatmak
başlamaq|to begin|начинать|başlamak
film|film|фильм|film`,
grammar: [
{h: ["Stem + dı + person", "Основа + dı + лицо"],
p: ["Add **-dı, -di, -du, -dü**: gəl**di**m, I came. The d never becomes t: get**di**m, iç**di**m. This tense has its own short endings: **-m, -n, nothing, -q or -k, -nız, -lar**.",
"Добавьте **-dı, -di, -du, -dü**: gəl**di**m, я пришёл. Буква d никогда не становится t: get**di**m, iç**di**m. У этого времени свои короткие окончания: **-m, -n, без окончания, -q или -k, -nız, -lar**."],
t: `Who~Кто|gəlmək|almaq|görmək
mən|gəldim|aldım|gördüm
sən|gəldin|aldın|gördün
o|gəldi|aldı|gördü
biz|gəldik|aldıq|gördük
siz|gəldiniz|aldınız|gördünüz
onlar|gəldilər|aldılar|gördülər`,
ex: `Dünən bazara getdim.|Yesterday I went to the market.|Вчера я ходил на базар.
Yeni telefon aldıq.|We bought a new phone.|Мы купили новый телефон.
Açarı tapdın?|Did you find the key?|Ты нашёл ключ?
O, mənə heç nə demədi.|He said nothing to me.|Он мне ничего не сказал.`},
{h: ["When: two days ago", "Когда: два дня назад"],
p: ["**İki gün əvvəl** is two days ago. **Keçən** is last: keçən həftə, last week, keçən il, last year.",
"**İki gün əvvəl** значит «два дня назад». **Keçən** значит «прошлый»: keçən həftə, на прошлой неделе, keçən il, в прошлом году."],
ex: `İki gün əvvəl onu gördüm.|I saw him two days ago.|Я видел его два дня назад.
Keçən həftə işə başladım.|I started work last week.|На прошлой неделе я начал работать.`}],
dialog: {t: ["How was yesterday?", "Как прошёл вчерашний день?"], l: `
A|Dünən nə etdin?|What did you do yesterday?|Что ты делал вчера?
B|Dostumla filmə baxdım. Bəs sən?|I watched a film with my friend. And you?|Смотрел фильм с другом. А ты?
A|Mən bazara getdim, sonra telefonu itirdim!|I went to the market, then I lost my phone!|Я ходил на базар, а потом потерял телефон!
B|Vay! Tapdın?|Oh no! Did you find it?|Ой! Нашёл?
A|Hə, bir qadın tapdı və mənə verdi.|Yes, a woman found it and gave it to me.|Да, одна женщина нашла и отдала мне.
B|Çox yaxşı!|Very good!|Очень хорошо!`},
note: ["In speech **etdim** often sounds like **eddim**, and **elədim** is just as common: Nə elədin? What did you do? **Vay!** is the general word for surprise, good or bad.",
"В речи **etdim** часто звучит как **eddim**, и так же часто говорят **elədim**: Nə elədin? Что ты сделал? **Vay!** говорят при любом удивлении, хорошем и плохом."],
quiz: `
Dünən mən bazara get___.|dim,tim,dum|Yesterday I went to the market.|Вчера я ходил на базар.|Always d, never t.|Всегда d, никогда не t.
Biz yeni ev al___.|dıq,dik,dım|We bought a new house.|Мы купили новый дом.|We, after a: -dıq.|Мы, после a: -dıq.
Sən onu gör___?|dün,din,düm|Did you see him?|Ты его видел?|You, after ö: -dün.|Ты, после ö: -dün.
O, qapını aç___.|dı,di,tı|She opened the door.|Она открыла дверь.|After a comes -dı.|После a идёт -dı.
Siz nə vaxt gəl___?|diniz,dınız,din|When did you come?|Когда вы приехали?|You, polite: -diniz.|Вы: -diniz.
Üç gün ___ işə başladım.|əvvəl,sonra,qədər|I started work three days ago.|Я начал работать три дня назад.|Ago: əvvəl.|Назад: əvvəl.`,
talk: `
c|A friend asks about your evening.|Друг спрашивает о вашем вечере.|Dünən axşam nə etdin?|Filmə baxdım.|I watched a film.|Смотрел фильм.|Filmə baxıram.|Sabah gəlirəm.
w|Someone asks where you went yesterday. Say to the market.|Вас спрашивают, куда вы ходили вчера. Скажите, что на базар.|Dünən hara getdiniz?|Bazara getdim. / Dünən bazara getdim.|I went to the market.|Я ходил на базар.|bazara,getdim`,
say: `
Nə oldu?|What happened?|Что случилось?|Ne oldu?|0
Telefonumu itirdim.|I lost my phone.|Я потерял телефон.|Telefonumu kaybettim.|8
Mən azmışam.|I'm lost.|Я заблудился.|Kayboldum.|8`,
hear: `
Nolub?|Nə olub?|What has happened?|Что случилось?
Nə vaxt gəldiz?|Nə vaxt gəldiniz?|When did you arrive?|Когда вы приехали?`
});

DAY({
n: 17, title: ["I didn't, and telling a story", "Я не делал, и рассказ о прошлом"],
goal: ["Say what did not happen and tell a short story in order.", "Говорить, чего не было, и рассказывать по порядку."],
words: `
səfər|trip, journey|поездка|yolculuk, gezi
dəniz|sea|море|deniz
dağ|mountain|гора|dağ
hava|weather, air|погода, воздух|hava
isti|hot, warm|жаркий, тёплый|sıcak
soyuq|cold|холодный|soğuk
yağış|rain|дождь|yağmur
otel|hotel|гостиница, отель|otel
qalmaq|to stay|оставаться|kalmak
qayıtmaq|to return|возвращаться|dönmek
əvvəlcə|first of all|сначала|önce, ilk olarak
axırda|in the end|в конце|sonunda`,
grammar: [
{h: ["Did not: -ma or -mə before -dı", "Не делал: -ma или -mə перед -dı"],
p: ["Put **-ma** or **-mə** after the stem: gəl**mə**dim, I didn't come, al**ma**dım, I didn't buy. This little syllable means no in almost every tense.",
"После основы вставьте **-ma** или **-mə**: gəl**mə**dim, не пришёл, al**ma**dım, не купил. Этот слог означает отрицание почти во всех временах."],
t: `Who~Кто|görmək|qalmaq
mən|görmədim|qalmadım
sən|görmədin|qalmadın
o|görmədi|qalmadı
biz|görmədik|qalmadıq
siz|görmədiniz|qalmadınız
onlar|görmədilər|qalmadılar`,
ex: `Başa düşmədim.|I didn't understand.|Я не понял.
Biz oteldə qalmadıq.|We didn't stay at a hotel.|Мы не жили в гостинице.
Dünən yağış yağmadı.|It didn't rain yesterday.|Вчера дождя не было.
Niyə gəlmədiniz?|Why didn't you come?|Почему вы не пришли?`},
{h: ["First, then, in the end", "Сначала, потом, в конце"],
p: ["Three words hold a story together: **əvvəlcə**, **sonra**, **axırda**. Put them first in the sentence.",
"Рассказ держится на трёх словах: **əvvəlcə**, **sonra**, **axırda**. Ставьте их в начало предложения."],
ex: `Əvvəlcə dənizə getdik.|First we went to the sea.|Сначала мы поехали на море.
Sonra dağa çıxdıq.|Then we went up the mountain.|Потом мы поднялись на гору.
Axırda evə qayıtdıq.|In the end we returned home.|В конце мы вернулись домой.`}],
dialog: {t: ["A trip to Quba", "Поездка в Губу"], l: `
A|Qubaya getdiniz? Necə oldu?|Did you go to Quba? How was it?|Вы ездили в Губу? Как прошло?
B|Çox gözəl! Dağlar, təmiz hava…|Very nice! Mountains, clean air…|Прекрасно! Горы, чистый воздух…
A|Hava soyuq oldu?|Was the weather cold?|Погода была холодная?
B|Yox, isti oldu. Yağış yağmadı.|No, it was warm. It didn't rain.|Нет, было тепло. Дождя не было.
A|Oteldə qaldınız?|Did you stay at a hotel?|Вы жили в гостинице?
B|Yox, dostumuzun evində qaldıq.|No, we stayed at our friend's house.|Нет, мы жили у друга.`},
note: ["**Necə oldu?** How was it? is the best question to keep someone talking. Then listen for the words you know. You don't need to catch everything.",
"**Necə oldu?** Как прошло? Лучший вопрос, чтобы человек рассказывал дальше. Слушайте знакомые слова. Понимать всё необязательно."],
quiz: `
Mən başa düş___.|mədim,madım,mirdim|I didn't understand.|Я не понял.|After ü comes -mə.|После ü идёт -mə.
Biz oteldə qal___.|madıq,mədik,madım|We didn't stay at a hotel.|Мы не жили в гостинице.|After a comes -ma, we: -dıq.|После a идёт -ma, мы: -dıq.
O, dünən evə qayıt___.|madı,mədi,mır|He didn't return home yesterday.|Вчера он не вернулся домой.|After ı comes -ma.|После ı идёт -ma.
Siz niyə gəl___?|mədiniz,madınız,mədin|Why didn't you come?|Почему вы не пришли?|You, polite: -diniz.|Вы: -diniz.
___ dənizə getdik, sonra dağa.|Əvvəlcə,Axırda,Heç vaxt|First we went to the sea, then to the mountains.|Сначала мы поехали на море, потом в горы.|First: əvvəlcə.|Сначала: əvvəlcə.
Hava isti ol___.|du,dı,di|The weather was warm.|Погода была тёплая.|After o comes -du.|После o идёт -du.`,
talk: `
c|A friend asks about your trip.|Друг спрашивает о поездке.|Səfər necə oldu?|Çox yaxşı oldu, sağ ol.|It went very well, thanks.|Очень хорошо, спасибо.|Səfər uzaqdır.|Səfərə gedirəm.
w|A friend waited for you yesterday. Say sorry, you didn't come because of the rain, or just that you didn't come.|Друг ждал вас вчера. Извинитесь и скажите, что вы не пришли.|Dünən niyə gəlmədin?|Bağışla, yağış yağdı, gəlmədim. / Bağışla, gəlmədim. / Yağış yağdı.|Sorry, it rained, I didn't come.|Извини, шёл дождь, я не пришёл.|gelmedim~yagis`,
say: `
Bir də deyin, zəhmət olmasa.|Say it once more, please.|Скажите ещё раз, пожалуйста.|Bir daha söyleyin, lütfen.|1
Bu gün hava çox istidir.|It's very hot today.|Сегодня очень жарко.|Bugün hava çok sıcak.|0
Çox xoşuma gəldi.|I liked it very much.|Мне очень понравилось.|Çok hoşuma gitti.|2`,
hear: `
Harda qaldın?|Harada qaldın?|Where did you get to?|Куда ты пропал?
Yemək yemisən?|Yemək yemisənmi?|Have you eaten?|Ты поел?`
});

DAY({
n: 18, title: ["Clock, days and months", "Часы, дни и месяцы"],
goal: ["Tell the time, make an appointment, name the day.", "Называть время, договариваться о встрече, называть день."],
words: `
saat|hour, clock|час, часы|saat
dəqiqə|minute|минута|dakika
yarım|half|половина|yarım, buçuk
sabah|tomorrow|завтра|yarın
həftə|week|неделя|hafta
ay|month, moon|месяц, луна|ay
il|year|год|yıl
bazar ertəsi|Monday|понедельник|pazartesi
cümə|Friday|пятница|cuma
şənbə|Saturday|суббота|cumartesi
görüş|meeting|встреча|görüşme, buluşma
gec|late|поздно|geç`,
grammar: [
{h: ["What time is it?", "Который час?"],
p: ["Full hours are easy: **Saat üçdür**. For half, name the hour that is **coming**: **dördün yarısı** is half past three, half of the fourth hour. **At** a time takes -da: saat üç**də**.",
"Целые часы просты: **Saat üçdür**. Половину, как в русском, считают от **следующего** часа: **dördün yarısı**, половина четвёртого. «Во сколько» требует -da: saat üç**də**."],
t: `Time~Время|Say~Говорят
3:00|saat üçdür
3:10|dördə on dəqiqə işləyib
3:30|dördün yarısıdır
3:45|dördə on beş dəqiqə qalıb
at 3~в 3|saat üçdə`,
ex: `Saat neçədir?|What time is it?|Который час?
Saat beşdir.|It is five o'clock.|Пять часов.
Saat neçədə gəlirsən?|What time are you coming?|Во сколько ты придёшь?
Altının yarısıdır.|It is half past five.|Половина шестого.`},
{h: ["Days of the week", "Дни недели"],
p: ["Monday is the day **after the market day**: bazar ertəsi. For on Monday just say **bazar ertəsi** or add **günü**: şənbə günü, on Saturday.",
"Понедельник это день **после базарного дня**: bazar ertəsi. «В понедельник» просто **bazar ertəsi** или с **günü**: şənbə günü, в субботу."],
t: `Day~День|Azerbaijani~По-азербайджански
Monday~понедельник|bazar ertəsi
Tuesday~вторник|çərşənbə axşamı
Wednesday~среда|çərşənbə
Thursday~четверг|cümə axşamı
Friday~пятница|cümə
Saturday~суббота|şənbə
Sunday~воскресенье|bazar`,
ex: `Cümə günü görüşümüz var.|We have a meeting on Friday.|В пятницу у нас встреча.
Şənbə işləyirsiniz?|Do you work on Saturday?|Вы работаете в субботу?`}],
dialog: {t: ["Making an appointment", "Запись на приём"], l: `
A|Salam! Sabah həkimin vaxtı var?|Hello! Does the doctor have time tomorrow?|Здравствуйте! У врача завтра есть время?
B|Sabah yoxdur. Cümə günü olar?|Not tomorrow. Is Friday all right?|Завтра нет. В пятницу можно?
A|Olar. Saat neçədə?|Yes. At what time?|Можно. Во сколько?
B|Saat onda, ya da on birin yarısında.|At ten or at half past ten.|В десять или в половине одиннадцатого.
A|Saat onda yaxşıdır.|Ten is good.|В десять хорошо.
B|Yaxşı, cümə günü saat onda. Gözləyirik.|All right, Friday at ten. We'll be waiting.|Хорошо, в пятницу в десять. Ждём.`},
note: ["Careful with Turkish: **sabah** is **tomorrow** here. Morning is **səhər**. **Sabah səhər** is tomorrow morning. This one word causes many missed meetings.",
"Осторожно, если вы знаете турецкий: здесь **sabah** это **завтра**. Утро это **səhər**. **Sabah səhər** значит «завтра утром». Из-за этого слова пропускают встречи."],
quiz: `
Saat neçə___?|dir,də,dən|What time is it?|Который час?|It is: -dir.|Который: -dir.
Görüş saat üç___dir.|də,dən,ə|The meeting is at three.|Встреча в три.|At a time: -də.|Во сколько: -də.
Beşin yarı___.|sıdır,sı,ıdır|It is half past four.|Половина пятого.|Half of the fifth hour: yarısıdır.|Половина пятого: yarısıdır.
___ görüşərik, bu gün yox.|Sabah,Səhər,Dünən|See you tomorrow, not today.|Увидимся завтра, не сегодня.|sabah = tomorrow, səhər = morning.|sabah = завтра, səhər = утро.
Cümə gün___ işləmirəm.|ü,u,i|I don't work on Friday.|В пятницу я не работаю.|gün gives günü.|gün даёт günü.
Dördə on dəqiqə ___.|qalıb,var,gəlib|It is ten to four.|Без десяти четыре.|Ten minutes are left: qalıb.|Осталось десять минут: qalıb.`,
talk: `
c|Someone in the street asks you the time. It is five.|На улице вас спрашивают, который час. Сейчас пять.|Bağışlayın, saat neçədir?|Saat beşdir.|It's five o'clock.|Пять часов.|Beş manatdır.|Beş nəfərik.
w|A friend asks when you will meet. Say tomorrow at six.|Друг спрашивает, когда встретимся. Скажите: завтра в шесть.|Nə vaxt görüşürük?|Sabah saat altıda. / Sabah altıda.|Tomorrow at six.|Завтра в шесть.|sabah,altida`,
say: `
Saat neçədir?|What time is it?|Который час?|Saat kaç?|4
Sabah görüşərik.|See you tomorrow.|Увидимся завтра.|Yarın görüşürüz.|2
Saat neçəyə qədər açıqsınız?|Until what time are you open?|До скольких вы работаете?|Saat kaça kadar açıksınız?|3`,
hear: `
Saat neçədi?|Saat neçədir?|What time is it?|Сколько времени?
Sabah açığıq.|Sabah açığıq.|We are open tomorrow.|Завтра мы работаем.`
});

DAY({
n: 19, title: ["Future: I will", "Будущее: я сделаю"],
goal: ["Talk about plans and ask others about theirs.", "Говорить о планах и спрашивать о них."],
words: `
gələn həftə|next week|на следующей неделе|gelecek hafta
tezliklə|soon|скоро|yakında
zəng etmək|to call, to phone|звонить|aramak, telefon etmek
köçmək|to move (home)|переезжать|taşınmak
hazırlamaq|to prepare|готовить (заранее)|hazırlamak
göndərmək|to send|отправлять|göndermek
gətirmək|to bring|приносить, привозить|getirmek
aparmaq|to take away|уносить, отвозить|götürmek
plan|plan|план|plan
bilet|ticket|билет|bilet
təyyarə|plane|самолёт|uçak
qatar|train|поезд|tren`,
grammar: [
{h: ["Stem + acaq or əcək", "Основа + acaq или əcək"],
p: ["Add **-acaq** or **-əcək**, after a vowel **-yacaq** or **-yəcək**. With mən and biz the last q or k gets soft: gələcə**y**əm, alaca**ğ**am.",
"Добавьте **-acaq** или **-əcək**, после гласной **-yacaq** или **-yəcək**. Для mən и biz последняя q или k смягчается: gələcə**y**əm, alaca**ğ**am."],
t: `Who~Кто|gəlmək|almaq|başlamaq
mən|gələcəyəm|alacağam|başlayacağam
sən|gələcəksən|alacaqsan|başlayacaqsan
o|gələcək|alacaq|başlayacaq
biz|gələcəyik|alacağıq|başlayacağıq
siz|gələcəksiniz|alacaqsınız|başlayacaqsınız
onlar|gələcəklər|alacaqlar|başlayacaqlar`,
ex: `Sabah zəng edəcəyəm.|I will call tomorrow.|Завтра я позвоню.
Gələn həftə köçəcəyik.|We will move next week.|На следующей неделе мы переедем.
Nə vaxt qayıdacaqsan?|When will you return?|Когда ты вернёшься?
Qatar tezliklə gələcək.|The train will come soon.|Поезд скоро придёт.`},
{h: ["Will not: -mayacaq", "Не буду: -mayacaq"],
p: ["Put in **-ma** or **-mə**, then y: gəl**məy**əcəyəm, I won't come. It is long, so say it slowly at first.",
"Вставьте **-ma** или **-mə**, затем y: gəl**məy**əcəyəm, я не приду. Слово длинное, сначала говорите медленно."],
ex: `Bu gün işləməyəcəyəm.|I won't work today.|Сегодня я не буду работать.
Onlar gəlməyəcəklər.|They won't come.|Они не придут.`}],
dialog: {t: ["Plans for summer", "Планы на лето"], l: `
A|Yayda nə edəcəksiniz?|What will you do in summer?|Что вы будете делать летом?
B|Gəncəyə gedəcəyik. Bəs siz?|We will go to Ganja. And you?|Поедем в Гянджу. А вы?
A|Biz Bakıda qalacağıq. Yeni evə köçəcəyik.|We will stay in Baku. We will move to a new home.|Мы останемся в Баку. Переедем в новый дом.
B|Təbrik edirəm! Kömək lazımdır?|Congratulations! Do you need help?|Поздравляю! Помощь нужна?
A|Sağ olun, qardaşım maşın gətirəcək.|Thank you, my brother will bring a car.|Спасибо, брат приедет на машине.`},
note: ["For something soon people often use the present: **Sabah gəlirəm**, I'm coming tomorrow. In speech mən and biz forms get shorter: **gələcəm**, **gedəcəm**, **alacam**. You will hear these far more often than the full ones.",
"О ближайшем будущем часто говорят настоящим временем: **Sabah gəlirəm**, завтра приду. В речи формы для «я» короче: **gələcəm**, **gedəcəm**, **alacam**. Их вы услышите гораздо чаще полных."],
quiz: `
Sabah sənə zəng ed___.|əcəyəm,əcəkəm,acağam|I will call you tomorrow.|Завтра я тебе позвоню.|With mən, k becomes y.|Для mən буква k становится y.
Biz yeni maşın al___.|acağıq,acaqıq,əcəyik|We will buy a new car.|Мы купим новую машину.|With biz, q becomes ğ.|Для biz буква q становится ğ.
Sən nə vaxt gəl___?|əcəksən,acaqsan,əcək|When will you come?|Когда ты придёшь?|After ə comes -əcək.|После ə идёт -əcək.
O, işə sabah başla___.|yacaq,acaq,yəcək|He will start work tomorrow.|Он начнёт работать завтра.|After a vowel comes y.|После гласной вставляется y.
Onlar bu gün gəl___.|məyəcəklər,mayacaqlar,mirlər|They won't come today.|Сегодня они не придут.|No in the future: -məyəcək.|Отрицание в будущем: -məyəcək.
Gələn ___ Gəncəyə gedəcəyik.|həftə,dünən,saatda|Next week we will go to Ganja.|На следующей неделе мы поедем в Гянджу.|Next week: gələn həftə.|На следующей неделе: gələn həftə.`,
talk: `
c|Your boss asks when the work will be ready.|Начальник спрашивает, когда работа будет готова.|Nə vaxt hazır olacaq?|Sabah hazır olacaq.|It will be ready tomorrow.|Завтра будет готово.|Dünən hazır olacaq.|Mən hazırlaşıram, sağ olun.
w|A friend asks what you will do tomorrow. Say you will work, or stay at home.|Друг спрашивает, что вы будете делать завтра. Скажите, что будете работать или останетесь дома.|Sabah nə edəcəksən?|Sabah işləyəcəyəm. / Evdə qalacağam. / Sabah evdə qalacağam.|I will work tomorrow.|Завтра я буду работать.|isleyec~qalaca`,
say: `
Sizə zəng edəcəyəm.|I will call you.|Я вам позвоню.|Sizi arayacağım.|0
Nə vaxt hazır olacaq?|When will it be ready?|Когда будет готово?|Ne zaman hazır olacak?|7
Təbrik edirəm!|Congratulations!|Поздравляю!|Tebrik ederim!|9`,
hear: `
Nə vaxt gələcəksiz?|Nə vaxt gələcəksiniz?|When will you come?|Когда вы придёте?
Sabah zəng eləyəcəm.|Sabah zəng edəcəyəm.|I will call tomorrow.|Завтра позвоню.`
});

DAY({
n: 20, title: ["Asking and telling people to do things", "Просьбы и указания"],
goal: ["Ask politely, give simple instructions, say don't.", "Вежливо просить, давать простые указания, говорить «не надо»."],
words: `
kömək etmək|to help|помогать|yardım etmek
xahiş etmək|to request|просить|rica etmek
dayanmaq|to stop, to stand still|останавливаться|durmak
keçmək|to pass, to cross|проходить, переходить|geçmek
göstərmək|to show|показывать|göstermek
təkrar etmək|to repeat|повторять|tekrar etmek
yavaş|slow, slowly|медленный, медленно|yavaş
tez|quick, quickly|быстрый, быстро|çabuk, hızlı
sakit|quiet, calm|тихий, спокойный|sessiz, sakin
diqqət|attention|внимание|dikkat
növbə|queue, turn|очередь|sıra
sənəd|document|документ|belge`,
grammar: [
{h: ["Do it! Don't!", "Сделай! Не делай!"],
p: ["To a friend the stem is enough: **Gəl!** Come! To siz add **-ın, -in, -un, -ün**: Gəl**in**! No is **-ma** or **-mə**: Get**mə**! Don't go! Get**məyin**!",
"Другу достаточно основы: **Gəl!** Иди сюда! Для siz добавьте **-ın, -in, -un, -ün**: Gəl**in**! Отрицание **-ma** или **-mə**: Get**mə**! Не уходи! Get**məyin**!"],
t: `Verb~Глагол|to sən|to siz|don't (siz)~не… (вы)
gəlmək|gəl|gəlin|gəlməyin
baxmaq|bax|baxın|baxmayın
oturmaq|otur|oturun|oturmayın
gözləmək|gözlə|gözləyin|gözləməyin
demək|de|deyin|deməyin`,
ex: `Bir dəqiqə gözləyin.|Wait a minute.|Подождите минуту.
Mənə göstərin, zəhmət olmasa.|Show me, please.|Покажите мне, пожалуйста.
Buraya baxın.|Look here.|Посмотрите сюда.
Qorxma, hər şey yaxşıdır.|Don't be afraid, everything is fine.|Не бойся, всё хорошо.`},
{h: ["Softer: could you?", "Мягче: не могли бы вы?"],
p: ["**-a bilərsiniz** or **-ə bilərsiniz** makes a polite question: Göstər**ə bilərsiniz**? Could you show me? You can use it with strangers everywhere.",
"**-a bilərsiniz** или **-ə bilərsiniz** делает просьбу вежливой: Göstər**ə bilərsiniz**? Не могли бы вы показать? Так можно говорить с незнакомыми везде."],
ex: `Kömək edə bilərsiniz?|Could you help?|Не могли бы вы помочь?
Təkrar edə bilərsiniz?|Could you repeat that?|Не могли бы вы повторить?
Yavaş danışa bilərsiniz?|Could you speak slowly?|Не могли бы вы говорить медленнее?`}],
dialog: {t: ["In a public office", "В учреждении"], l: `
A|Bağışlayın, növbə haradadır?|Excuse me, where is the queue?|Извините, где очередь?
B|Buradadır. Nömrə götürün və gözləyin.|It's here. Take a number and wait.|Здесь. Возьмите номер и ждите.
A|Yavaş danışa bilərsiniz?|Could you speak slowly?|Не могли бы вы говорить медленнее?
B|Əlbəttə. Nömrə götürün. Sonra gözləyin.|Of course. Take a number. Then wait.|Конечно. Возьмите номер. Потом ждите.
A|Başa düşdüm. Hansı sənəd lazımdır?|I understand. Which document is needed?|Понял. Какой документ нужен?
B|Pasportunuzu göstərin.|Show your passport.|Покажите паспорт.`},
note: ["To get attention say **Bağışlayın** or **Olar?** To a man your age: **Qardaş, bir dəqiqə**. A bare **Gəl!** to a stranger sounds rude, **Gəlin** is fine.",
"Чтобы обратиться, скажите **Bağışlayın** или **Olar?** К ровеснику: **Qardaş, bir dəqiqə**. Просто **Gəl!** незнакомому звучит грубо, **Gəlin** нормально."],
quiz: `
Bir dəqiqə gözlə___, zəhmət olmasa.|yin,in,yun|Wait a minute, please.|Подождите минуту, пожалуйста.|After a vowel comes y.|После гласной вставляется y.
Buraya otur___.|un,ın,in|Sit here. (polite)|Садитесь сюда.|After u comes -un.|После u идёт -un.
Get___! Burada qal.|mə,ma,mir|Don't go! Stay here.|Не уходи! Останься здесь.|After e comes -mə.|После e идёт -mə.
Mənə göstər___ bilərsiniz?|ə,a,in|Could you show me?|Не могли бы вы мне показать?|After ə comes ə.|После ə идёт ə.
Zəhmət olmasa, yavaş danış___.|ın,in,un|Please speak slowly.|Пожалуйста, говорите медленно.|After ı comes -ın.|После ı идёт -ın.
Pəncərəni aç___, soyuqdur.|mayın,məyin,madı|Don't open the window, it's cold.|Не открывайте окно, холодно.|After a comes -mayın.|После a идёт -mayın.`,
talk: `
c|Someone speaks much too fast.|Человек говорит слишком быстро.|Əvvəlcə ərizə yazın, sonra növbəyə durun.|Yavaş danışa bilərsiniz?|Could you speak slowly?|Не могли бы вы говорить медленнее?|Nuş olsun!|Mən ərizəyəm.
w|You can't find the way. Ask a passer-by politely to help you.|Вы не можете найти дорогу. Вежливо попросите прохожего помочь.|Buyurun?|Mənə kömək edə bilərsiniz? / Bağışlayın, kömək edə bilərsiniz? / Kömək edin, zəhmət olmasa.|Could you help me?|Не могли бы вы мне помочь?|komek`,
say: `
Kömək edə bilərsiniz?|Could you help me?|Не могли бы вы помочь?|Yardım edebilir misiniz?|2
Təkrar edə bilərsiniz?|Could you repeat that?|Не могли бы вы повторить?|Tekrar edebilir misiniz?|1
Bunu yaza bilərsiniz?|Could you write this down?|Не могли бы вы это написать?|Bunu yazabilir misiniz?|1`,
hear: `
Bir dəqiqə gözləyin.|Bir dəqiqə gözləyin.|Wait a minute.|Подождите минуту.
Növbəyə durun.|Növbəyə durun.|Join the queue.|Встаньте в очередь.`
});

DAY({
n: 21, test: 1, title: ["Week 3 test", "Тест недели 3"],
goal: ["Move freely between past, present and future.", "Свободно переходить между прошлым, настоящим и будущим."],
words: `
həyat|life|жизнь|hayat
xəbər|news|новость|haber
yadda saxlamaq|to remember, to keep in mind|запоминать|aklında tutmak
unutmaq|to forget|забывать|unutmak
çətin|difficult|трудный|zor
asan|easy|лёгкий|kolay
artıq|already|уже|artık
hələ|still, yet|ещё, пока|hâlâ, henüz`,
grammar: [
{h: ["Three times on one page", "Три времени на одной странице"],
p: ["Same stem, three endings. Take any verb you know and say the whole line with it. Two minutes of this a day is worth more than an hour of reading.",
"Одна основа, три окончания. Возьмите любой знакомый глагол и скажите с ним всю строку. Две минуты в день полезнее часа чтения."],
t: `Who~Кто|Past~Вчера|Now~Сейчас|Future~Завтра
mən|getdim|gedirəm|gedəcəyəm
sən|getdin|gedirsən|gedəcəksən
o|getdi|gedir|gedəcək
biz|getdik|gedirik|gedəcəyik
siz|getdiniz|gedirsiniz|gedəcəksiniz
no (mən)~нет (mən)|getmədim|getmirəm|getməyəcəyəm`,
ex: `Dünən çətin idi, bu gün asandır.|Yesterday it was difficult, today it is easy.|Вчера было трудно, сегодня легко.
Artıq çox söz bilirəm.|I already know many words.|Я уже знаю много слов.
Hələ hər şeyi başa düşmürəm.|I don't understand everything yet.|Я пока понимаю не всё.
Bu sözü unutmayacağam.|I won't forget this word.|Я не забуду это слово.`}],
dialog: {t: ["How is your Azerbaijani?", "Как ваш азербайджанский?"], l: `
A|Azərbaycanca yaxşı danışırsınız!|You speak Azerbaijani well!|Вы хорошо говорите по-азербайджански!
B|Sağ olun, üç həftə əvvəl başladım.|Thank you, I started three weeks ago.|Спасибо, я начал три недели назад.
A|Doğrudan? Çətindir?|Really? Is it difficult?|Правда? Трудно?
B|Bir az. Sözləri tez unuduram.|A little. I forget words quickly.|Немного. Быстро забываю слова.
A|Eybi yoxdur, hər gün danışın.|Never mind, speak every day.|Ничего страшного, говорите каждый день.
B|Yaxşı, sizinlə danışacağam!|All right, I will speak with you!|Хорошо, буду говорить с вами!`},
note: ["**Eybi yoxdur**, never mind, is the kindest phrase in the language. You will hear it when you make a mistake, and you can say it yourself.",
"**Eybi yoxdur**, ничего страшного, самая добрая фраза в языке. Вы услышите её, когда ошибётесь, и можете говорить её сами."],
quiz: `
Dünən bazara get___, sabah da gedəcəyəm.|dim,irəm,əcəyəm|I went to the market yesterday, and I'll go tomorrow too.|Вчера я ходил на базар и завтра тоже пойду.|Yesterday needs the past.|Вчера требует прошедшего.
İndi nə ed___?|irsən,din,əcəksən|What are you doing now?|Что ты сейчас делаешь?|Now needs the present.|Сейчас требует настоящего.
Gələn həftə köç___.|əcəyik,dük,ürük|We will move next week.|На следующей неделе мы переедем.|Next week needs the future.|На следующей неделе требует будущего.
Mən bu sözü unut___.|madım,mədim,muram|I didn't forget this word.|Я не забыл это слово.|Past, no, after u: -madım.|Прошедшее, отрицание, после u: -madım.
Sizin bir sual___ var?|ınız,ın,ım|Do you have a question?|У вас есть вопрос?|Your, polite: -ınız.|Ваш: -ınız.
Görüş saat dörd___dir.|də,ə,dən|The meeting is at four.|Встреча в четыре.|At a time: -də.|Во сколько: -də.`,
talk: `
c|You mixed up two words and people smile.|Вы перепутали два слова, и люди улыбаются.|Eybi yoxdur!|Bağışlayın, hələ öyrənirəm.|Sorry, I'm still learning.|Извините, я ещё учусь.|Sabahınız xeyir!|Çox bahadır.
w|A neighbour asks how long ago you came. Say one month ago.|Сосед спрашивает, когда вы приехали. Скажите: месяц назад.|Nə vaxt gəldiniz?|Bir ay əvvəl gəldim. / Bir ay əvvəl.|I came one month ago.|Я приехал месяц назад.|ay,evvel`,
say: `
Eybi yoxdur.|Never mind.|Ничего страшного.|Önemli değil.|2
Hələ öyrənirəm.|I'm still learning.|Я ещё учусь.|Hâlâ öğreniyorum.|1
Səhv etdim, bağışlayın.|I made a mistake, sorry.|Я ошибся, извините.|Hata yaptım, affedersiniz.|2`,
hear: `
Narahat olma.|Narahat olma.|Don't worry.|Не беспокойся.
Fikir vermə.|Fikir vermə.|Don't mind it.|Не обращай внимания.`,
story: {t: ["The lost phone", "Потерянный телефон"], l: `
Dünən Murad avtobusda telefonunu itirdi.|Yesterday Murad lost his phone on the bus.|Вчера Мурад потерял телефон в автобусе.
Evə gəldi, amma telefon yox idi.|He came home, but the phone was not there.|Он пришёл домой, а телефона не было.
Qardaşı onun nömrəsinə zəng etdi.|His brother called his number.|Брат позвонил на его номер.
Bir qadın cavab verdi.|A woman answered.|Ответила какая-то женщина.
O dedi: telefon məndədir, narahat olmayın.|She said: I have the phone, don't worry.|Она сказала: телефон у меня, не беспокойтесь.
Sabah Murad onun yanına gedəcək.|Tomorrow Murad will go to her.|Завтра Мурад поедет к ней.
Ona gül və şirniyyat aparacaq.|He will take her flowers and sweets.|Он отвезёт ей цветы и сладости.`, q: `
Murad telefonu harada itirdi?|avtobusda|evdə|bazarda|Where did Murad lose the phone?|Где Мурад потерял телефон?
Telefona kim cavab verdi?|bir qadın|qardaşı|sürücü|Who answered the phone?|Кто ответил по телефону?
Murad ona nə aparacaq?|gül və şirniyyat|pul|kitab|What will Murad take to her?|Что Мурад ей отвезёт?`}
});
