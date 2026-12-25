DAY({
n: 8, title: ["Present tense: I do, I am doing", "Настоящее время: я делаю"],
goal: ["Say what you are doing now and what you do every day.", "Говорить, что вы делаете сейчас и каждый день."],
words: `
etmək|to do|делать|yapmak, etmek
gəlmək|to come|приходить, приезжать|gelmek
getmək|to go|идти, ехать, уходить|gitmek
bilmək|to know|знать|bilmek
danışmaq|to speak, to talk|говорить, разговаривать|konuşmak
öyrənmək|to learn|учить, узнавать|öğrenmek
oxumaq|to read, to study|читать, учиться|okumak
yazmaq|to write|писать|yazmak
yemək|to eat|есть, кушать|yemek
içmək|to drink|пить|içmek
işləmək|to work|работать|çalışmak
başa düşmək|to understand|понимать|anlamak`,
grammar: [
{h: ["Cut off -maq or -mək", "Уберите -maq или -mək"],
p: ["Every verb in the dictionary ends in **-maq** or **-mək**. Without it you have the stem: gəl-, oxu-. The verb stands at the **end** of the sentence.",
"Все глаголы в словаре кончаются на **-maq** или **-mək**. Без этого остаётся основа: gəl-, oxu-. Глагол стоит в **конце** предложения."]},
{h: ["Stem + ır + person", "Основа + ır + лицо"],
p: ["Add **-ır, -ir, -ur, -ür** and then who does it. After a vowel put in **y**: oxu**y**uram. In **getmək** and **etmək** the t becomes **d**: ge**d**irəm, e**d**irəm.",
"Добавьте **-ır, -ir, -ur, -ür**, а затем лицо. После гласной вставьте **y**: oxu**y**uram. В **getmək** и **etmək** буква t становится **d**: ge**d**irəm, e**d**irəm."],
t: `Who~Кто|gəlmək|yazmaq|oxumaq
mən|gəlirəm|yazıram|oxuyuram
sən|gəlirsən|yazırsan|oxuyursan
o|gəlir|yazır|oxuyur
biz|gəlirik|yazırıq|oxuyuruq
siz|gəlirsiniz|yazırsınız|oxuyursunuz
onlar|gəlirlər|yazırlar|oxuyurlar`,
ex: `Mən azərbaycanca öyrənirəm.|I am learning Azerbaijani.|Я учу азербайджанский.
Nə edirsən?|What are you doing?|Что ты делаешь?
Biz çay içirik.|We are drinking tea.|Мы пьём чай.
O, evdə işləyir.|She works at home.|Она работает дома.
Başa düşürəm.|I understand.|Я понимаю.`}],
dialog: {t: ["On the phone", "По телефону"], l: `
A|Salam! Nə edirsən?|Hi! What are you doing?|Привет! Что делаешь?
B|Kitab oxuyuram. Sən nə edirsən?|I'm reading a book. What are you doing?|Читаю книгу. А ты что делаешь?
A|Mən çay içirəm. Gəlirsən?|I'm drinking tea. Are you coming?|Я пью чай. Придёшь?
B|Hə, indi gəlirəm.|Yes, I'm coming now.|Да, сейчас приду.
A|Çox yaxşı!|Very good!|Очень хорошо!`},
note: ["For **Nə edirsən?** friends say **Neynirsən?** In speech **-siniz** gets shorter: gəlir**siz**. And many people say **eləmək** instead of **etmək**: nə eləyirsən?",
"Вместо **Nə edirsən?** друзья говорят **Neynirsən?** Окончание **-siniz** в речи короче: gəlir**siz**. А вместо **etmək** многие говорят **eləmək**: nə eləyirsən?"],
quiz: `
Mən çay iç___.|irəm,ıram,ürəm|I am drinking tea.|Я пью чай.|After i comes i.|После i идёт i.
Sən nə yaz___?|ırsan,irsən,ursan|What are you writing?|Что ты пишешь?|After a comes ı.|После a идёт ı.
Biz kitab oxu___.|yuruq,uruq,yırıq|We are reading a book.|Мы читаем книгу.|After a vowel comes y.|После гласной вставляется y.
O, evə ___.|gedir,getir,gedır|He is going home.|Он идёт домой.|t becomes d before a vowel.|t перед гласной становится d.
Siz azərbaycanca danış___.|ırsınız,irsiniz,ırsan|You speak Azerbaijani.|Вы говорите по-азербайджански.|After ı comes ı, and siz takes -sınız.|После ı идёт ı, а для siz окончание -sınız.
Onlar burada işlə___.|yirlər,irlər,yırlar|They work here.|Они работают здесь.|After a vowel comes y.|После гласной вставляется y.`,
talk: `
c|A friend calls and asks what you are doing.|Друг звонит и спрашивает, что вы делаете.|Nə edirsən?|Kitab oxuyuram.|I'm reading a book.|Читаю книгу.|Bu, kitabdır.|Kitab yoxdur.
w|Someone asks if you are learning Azerbaijani. Say yes.|Вас спрашивают, учите ли вы азербайджанский. Скажите, что да.|Azərbaycanca öyrənirsiniz?|Bəli, azərbaycanca öyrənirəm. / Hə, öyrənirəm.|Yes, I am learning Azerbaijani.|Да, я учу азербайджанский.|oyrenirem`,
say: `
Mən azərbaycanca öyrənirəm.|I am learning Azerbaijani.|Я учу азербайджанский.|Azerice öğreniyorum.|1
Yavaş danışın, zəhmət olmasa.|Please speak slowly.|Говорите, пожалуйста, медленно.|Yavaş konuşun, lütfen.|1
Siz ingiliscə bilirsiniz?|Do you know English?|Вы знаете английский?|İngilizce biliyor musunuz?|1`,
hear: `
Neynirsən?|Nə edirsən?|What are you doing?|Что делаешь?
Başa düşürsən?|Başa düşürsənmi?|Do you understand?|Понимаешь?`
});

DAY({
n: 9, title: ["I don't, and my day", "Я не делаю, и мой день"],
goal: ["Say what you don't do and describe an ordinary day.", "Говорить, чего вы не делаете, и рассказать об обычном дне."],
words: `
səhər|morning, in the morning|утро, утром|sabah
axşam|evening, in the evening|вечер, вечером|akşam
gecə|night, at night|ночь, ночью|gece
hər gün|every day|каждый день|her gün
durmaq|to get up, to stand|вставать, стоять|kalkmak, durmak
yatmaq|to sleep, to go to bed|спать, ложиться|yatmak, uyumak
yaşamaq|to live|жить|yaşamak
baxmaq|to look, to watch|смотреть|bakmak, izlemek
istəmək|to want|хотеть|istemek
gözləmək|to wait|ждать|beklemek
sonra|then, later|потом, позже|sonra
heç vaxt|never|никогда|hiçbir zaman`,
grammar: [
{h: ["No: -mır instead of -ır", "Отрицание: -mır вместо -ır"],
p: ["Put an **m** in front: gəl**ir**əm, I come, gəl**mir**əm, I don't come. After a vowel there is no y: oxu**mur**am. The voice falls strongly just before the m.",
"Поставьте впереди **m**: gəl**ir**əm, прихожу, gəl**mir**əm, не прихожу. После гласной y не нужен: oxu**mur**am. Ударение падает прямо перед m."],
t: `Who~Кто|bilmək|oxumaq
mən|bilmirəm|oxumuram
sən|bilmirsən|oxumursan
o|bilmir|oxumur
biz|bilmirik|oxumuruq
siz|bilmirsiniz|oxumursunuz
onlar|bilmirlər|oxumurlar`,
ex: `Bilmirəm.|I don't know.|Я не знаю.
Mən ət yemirəm.|I don't eat meat.|Я не ем мясо.
Onlar burada yaşamırlar.|They don't live here.|Они здесь не живут.
O, heç vaxt gözləmir.|He never waits.|Он никогда не ждёт.`},
{h: ["When: just say the word", "Когда: просто скажите слово"],
p: ["**Səhər** is morning and also in the morning. The time word usually comes first: **Axşam** televizora baxıram.",
"**Səhər** значит и «утро», и «утром». Слово о времени обычно стоит первым: **Axşam** televizora baxıram."],
ex: `Səhər yeddidə dururam.|I get up at seven in the morning.|Утром я встаю в семь.
Hər gün işləyirəm.|I work every day.|Я работаю каждый день.
Gecə on birdə yatıram.|I go to bed at eleven at night.|Ночью я ложусь в одиннадцать.`}],
dialog: {t: ["Do you work every day?", "Вы работаете каждый день?"], l: `
A|Siz hər gün işləyirsiniz?|Do you work every day?|Вы работаете каждый день?
B|Yox, bazar günü işləmirəm.|No, I don't work on Sunday.|Нет, в воскресенье не работаю.
A|Bəs bazar günü nə edirsiniz?|And what do you do on Sunday?|А что вы делаете в воскресенье?
B|Səhər çox yatıram, sonra kitab oxuyuram.|In the morning I sleep a lot, then I read a book.|Утром долго сплю, потом читаю книгу.
A|Televizora baxmırsınız?|Don't you watch TV?|Телевизор не смотрите?
B|Heç vaxt!|Never!|Никогда!`},
note: ["**Bilmirəm** often sounds like **bilmirəm də**: the little **də** at the end adds a shrug.",
"**Bilmirəm** часто звучит как **bilmirəm də**: маленькое **də** в конце как пожатие плечами."],
quiz: `
Mən bil___.|mirəm,mıram,irəm|I don't know.|Я не знаю.|No: -mir after i.|Отрицание: -mir после i.
O, ət ye___.|mir,mır,yir|She doesn't eat meat.|Она не ест мясо.|No: -mir after e.|Отрицание: -mir после e.
Biz burada yaşa___.|mırıq,mirik,yırıq|We don't live here.|Мы здесь не живём.|After a comes -mır.|После a идёт -mır.
Sən nə istə___?|yirsən,irsən,yırsan|What do you want?|Чего ты хочешь?|After a vowel comes y.|После гласной вставляется y.
Mən hər gün oxu___.|yuram,uram,muram|I read every day.|Я читаю каждый день.|After a vowel comes y.|После гласной вставляется y.
Onlar heç vaxt gözlə___.|mirlər,yirlər,mırlar|They never wait.|Они никогда не ждут.|Never needs the verb with no.|С «никогда» глагол стоит в отрицании.`,
talk: `
c|Someone offers you a cigarette. You don't smoke.|Вам предлагают сигарету. Вы не курите.|Siqaret çəkirsiniz?|Yox, çəkmirəm.|No, I don't smoke.|Нет, не курю.|Yox, bilmirəm.|Hə, gəlmirəm.
w|Someone asks where the bank is. You don't know.|Вас спрашивают, где банк. Вы не знаете.|Bağışlayın, bank haradadır?|Bağışlayın, bilmirəm. / Bilmirəm.|Sorry, I don't know.|Извините, я не знаю.|bilmirem`,
say: `
Bilmirəm.|I don't know.|Я не знаю.|Bilmiyorum.|1
Mən burada yaşayıram.|I live here.|Я живу здесь.|Burada yaşıyorum.|0
İstəmirəm, sağ olun.|I don't want it, thank you.|Не хочу, спасибо.|İstemiyorum, sağ olun.|3`,
hear: `
Harda yaşayırsız?|Harada yaşayırsınız?|Where do you live?|Где вы живёте?
Harda işləyirsiz?|Harada işləyirsiniz?|Where do you work?|Где вы работаете?`
});

DAY({
n: 10, title: ["At the market: the exact thing", "На базаре: именно это"],
goal: ["Buy food and say exactly which thing you want.", "Покупать продукты и говорить, что именно вы хотите."],
words: `
alma|apple|яблоко|elma
pomidor|tomato|помидор|domates
xiyar|cucumber|огурец|salatalık
kartof|potato|картофель|patates
ət|meat|мясо|et
pendir|cheese|сыр|peynir
yumurta|egg|яйцо|yumurta
kilo|kilo|килограмм|kilo
almaq|to take, to buy|брать, покупать|almak
vermək|to give|давать|vermek
təzə|fresh|свежий|taze
hansı|which|какой, который|hangi`,
grammar: [
{h: ["The exact thing gets -ı or -nı", "Определённый предмет: -ı или -nı"],
p: ["Çay içirəm: I drink tea, any tea. Çay**ı** içirəm: I drink **the** tea, the one we know. Add **-ı, -i, -u, -ü**, after a vowel **-nı, -ni, -nu, -nü**. In Turkish it would be y, here it is **n**: alma**nı**.",
"Çay içirəm: пью чай, любой. Çay**ı** içirəm: пью **этот** чай. Добавьте **-ı, -i, -u, -ü**, а после гласной **-nı, -ni, -nu, -nü**. В турецком здесь был бы y, а тут **n**: alma**nı**."],
t: `Word~Слово|the exact one~именно этот
ət|əti
çörək|çörəyi
otaq|otağı
süd|südü
alma|almanı
bu|bunu
o|onu`,
ex: `Bunu istəyirəm.|I want this one.|Я хочу вот это.
Almanı yeyirəm.|I am eating the apple.|Я ем яблоко.
Çörəyi masaya qoyuram.|I am putting the bread on the table.|Я кладу хлеб на стол.
Hansını istəyirsiniz?|Which one do you want?|Какой вы хотите?`},
{h: ["Me, you, him", "Меня, тебя, его"],
p: ["The same ending works for people. These are used every minute, so learn them whole.",
"То же окончание и для людей. Эти слова нужны каждую минуту, выучите их целиком."],
t: `Who~Кто|Whom~Кого
mən|məni
sən|səni
o|onu
biz|bizi
siz|sizi
onlar|onları`,
ex: `Səni gözləyirəm.|I am waiting for you.|Я тебя жду.
Məni başa düşürsən?|Do you understand me?|Ты меня понимаешь?
Onu bilmirəm.|I don't know that.|Этого я не знаю.`}],
dialog: {t: ["At the market", "На базаре"], l: `
A|Salam! Pomidor təzədir?|Hello! Are the tomatoes fresh?|Здравствуйте! Помидоры свежие?
B|Əlbəttə, çox təzədir. Neçə kilo?|Of course, very fresh. How many kilos?|Конечно, очень свежие. Сколько кило?
A|İki kilo, zəhmət olmasa. Alma neçəyədir?|Two kilos, please. How much are the apples?|Два кило, пожалуйста. Почём яблоки?
B|Hansını istəyirsiniz? Bu iki manatdır.|Which ones do you want? These are two manats.|Какие хотите? Эти два маната.
A|Bunu istəyirəm. Bir kilo.|I want these. One kilo.|Вот эти хочу. Одно кило.
B|Buyurun, nuş olsun!|Here you are, enjoy!|Пожалуйста, на здоровье!`},
note: ["Sellers ask **Dadına baxın**: try it. It is normal to taste a grape or a piece of cheese before you buy. **Nuş olsun** is said for food that you eat, buy or cook.",
"Продавцы говорят **Dadına baxın**: попробуйте. Перед покупкой принято пробовать виноград или сыр. **Nuş olsun** говорят о еде, которую вы едите, покупаете или готовите."],
quiz: `
Bu___ istəyirəm.|nu,nı,yu|I want this one.|Я хочу вот это.|bu gives bunu.|bu даёт bunu.
Alma___ yeyirəm.|nı,yı,ı|I am eating the apple.|Я ем яблоко.|After a vowel comes n.|После гласной вставляется n.
Süd___ içirəm.|ü,i,u|I am drinking the milk.|Я пью молоко (то самое).|After ü comes ü.|После ü идёт ü.
Sən___ gözləyirəm.|i,ı,ni|I am waiting for you.|Я тебя жду.|sən gives səni.|sən даёт səni.
Çörə___ alıram.|yi,ki,ni|I am buying the bread.|Я покупаю хлеб (тот самый).|k between vowels becomes y.|k между гласными становится y.
___ istəyirsiniz?|Hansını,Hansı,Hansıda|Which one do you want?|Какой вы хотите?|The exact one: hansını.|Определённый предмет: hansını.`,
talk: `
c|The seller asks how much you want.|Продавец спрашивает, сколько вам нужно.|Neçə kilo?|İki kilo, zəhmət olmasa.|Two kilos, please.|Два кило, пожалуйста.|İki manat, sağ olun.|Saat ikidə.
w|You are at the market. Ask for a kilo of tomatoes.|Вы на базаре. Попросите кило помидоров.|Buyurun, nə istəyirsiniz?|Bir kilo pomidor, zəhmət olmasa. / Bir kilo pomidor istəyirəm.|A kilo of tomatoes, please.|Кило помидоров, пожалуйста.|kilo,pomidor`,
say: `
Bunu istəyirəm.|I want this one.|Я хочу вот это.|Bunu istiyorum.|3
Bir kilo pomidor, zəhmət olmasa.|A kilo of tomatoes, please.|Кило помидоров, пожалуйста.|Bir kilo domates, lütfen.|3
Təzədir?|Is it fresh?|Это свежее?|Taze mi?|3`,
hear: `
Başqa nə istəyirsiz?|Başqa nə istəyirsiniz?|What else would you like?|Что ещё хотите?
Dadına baxın.|Dadına baxın.|Taste it.|Попробуйте.`
});

DAY({
n: 11, title: ["Going to a place", "Идти и ехать куда-то"],
goal: ["Say where you are going and use the bus and metro.", "Говорить, куда вы едете, пользоваться автобусом и метро."],
words: `
hara|where to|куда|nereye
şəhər|city|город|şehir
bazar|market|базар|pazar
məktəb|school|школа|okul
iş|work, job|работа|iş
avtobus|bus|автобус|otobüs
metro|metro|метро|metro
yol|road, way|дорога, путь|yol
dayanacaq|bus stop|остановка|durak
minmək|to get on|садиться (в транспорт)|binmek
düşmək|to get off, to fall|выходить, падать|inmek, düşmek
sürücü|driver|водитель|sürücü`,
grammar: [
{h: ["To a place: -a or -ə", "Куда: -a или -ə"],
p: ["Add **-a** or **-ə** to the place. After a vowel comes **y**: Bakı**ya**, küçə**yə**. Final q and k get soft: otaq gives ota**ğa**. You also use it for giving **to** someone.",
"Добавьте к месту **-a** или **-ə**. После гласной вставляется **y**: Bakı**ya**, küçə**yə**. Конечные q и k смягчаются: otaq, ota**ğa**. Так же говорят, **кому** вы даёте."],
t: `Word~Слово|Where to~Куда|Where~Где
ev|evə|evdə
bazar|bazara|bazarda
məktəb|məktəbə|məktəbdə
Bakı|Bakıya|Bakıda
otaq|otağa|otaqda`,
ex: `Mən bazara gedirəm.|I am going to the market.|Я иду на базар.
Uşaqlar məktəbə gedirlər.|The children are going to school.|Дети идут в школу.
Bu avtobus şəhərə gedir?|Does this bus go to the city?|Этот автобус идёт в город?
Hara gedirsiniz?|Where are you going?|Куда вы идёте?`},
{h: ["To me, to you", "Мне, тебе"],
p: ["Learn these whole: **mənə, sənə, ona, bizə, sizə, onlara**. With **getmək**, bizə means to our place.",
"Выучите целиком: **mənə, sənə, ona, bizə, sizə, onlara**. С глаголом **gəlmək** слово bizə значит «к нам домой»."],
ex: `Mənə su verin, zəhmət olmasa.|Give me some water, please.|Дайте мне воды, пожалуйста.
Sənə baxıram.|I am looking at you.|Я смотрю на тебя.
Axşam bizə gəlirsən?|Are you coming to our place in the evening?|Вечером придёшь к нам?`}],
dialog: {t: ["At the bus stop", "На остановке"], l: `
A|Bağışlayın, bu avtobus metroya gedir?|Excuse me, does this bus go to the metro?|Извините, этот автобус идёт до метро?
B|Yox, bu, bazara gedir.|No, this one goes to the market.|Нет, этот идёт на базар.
A|Bəs metroya hansı avtobus gedir?|And which bus goes to the metro?|А какой автобус идёт до метро?
B|Beş nömrə. Siz hara gedirsiniz?|Number five. Where are you going?|Пятый. А вы куда едете?
A|İçərişəhərə gedirəm.|I'm going to the Old City.|Я еду в Ичеришехер.`},
note: ["In a Baku bus you pay when you get **off**, often with a card called **BakıKart**. To get off, say **Saxlayın, zəhmət olmasa**, please stop. **Hara** in speech means where to, and **harda** means where.",
"В бакинском автобусе часто платят на **выходе**, картой **BakıKart**. Чтобы выйти, скажите **Saxlayın, zəhmət olmasa**, остановите, пожалуйста. **Hara** это «куда», а **harda** «где»."],
quiz: `
Mən bazar___ gedirəm.|a,ə,da|I am going to the market.|Я иду на базар.|Where to, after a: -a.|Куда, после a: -a.
Biz Bakı___ gedirik.|ya,a,da|We are going to Baku.|Мы едем в Баку.|After a vowel comes y.|После гласной вставляется y.
Uşaqlar məktəb___ gedirlər.|ə,a,də|The children are going to school.|Дети идут в школу.|Where to, after ə: -ə.|Куда, после ə: -ə.
O, məktəb___ işləyir.|də,ə,da|She works at a school.|Она работает в школе.|Where, not where to: -də.|Где, а не куда: -də.
___ gedirsən?|Hara,Harada,Haralı|Where are you going?|Куда ты идёшь?|Where to: hara.|Куда: hara.
Mən___ su verin.|ə,i,də|Give me some water.|Дайте мне воды.|To me: mənə.|Мне: mənə.`,
talk: `
c|A friend sees you with a big bag.|Друг видит вас с большой сумкой.|Hara gedirsən?|Bazara gedirəm.|I'm going to the market.|Иду на базар.|Bazarda var.|Bazar gözəldir.
w|A bus arrives. Ask the driver if it goes to the metro.|Подъехал автобус. Спросите водителя, идёт ли он до метро.|Buyurun.|Bu avtobus metroya gedir? / Metroya gedir?|Does this bus go to the metro?|Этот автобус идёт до метро?|metro,gedir`,
say: `
Bu avtobus metroya gedir?|Does this bus go to the metro?|Этот автобус идёт до метро?|Bu otobüs metroya gidiyor mu?|4
Mənə kömək edin, zəhmət olmasa.|Please help me.|Помогите мне, пожалуйста.|Bana yardım edin, lütfen.|8
Saxlayın, zəhmət olmasa.|Please stop here.|Остановите, пожалуйста.|Durun, lütfen.|4`,
hear: `
Hara gedirsən?|Haraya gedirsən?|Where are you going?|Куда идёшь?
Düz gedin.|Düz gedin.|Go straight on.|Идите прямо.`
});

DAY({
n: 12, title: ["From a place, and directions", "Откуда, и как пройти"],
goal: ["Say where you come from and follow directions.", "Говорить, откуда вы идёте, и понимать дорогу."],
words: `
sağ|right|правый, правая сторона|sağ
sol|left|левый, левая сторона|sol
düz|straight, correct|прямо, правильно|düz
taksi|taxi|такси|taksi
ünvan|address|адрес|adres
xəstəxana|hospital|больница|hastane
aptek|pharmacy|аптека|eczane
bank|bank|банк|banka
çıxmaq|to go out, to leave|выходить|çıkmak
soruşmaq|to ask|спрашивать|sormak
qədər|until, as far as|до|kadar
piyada|on foot|пешком|yaya, yürüyerek`,
grammar: [
{h: ["From a place: -dan or -dən", "Откуда: -dan или -dən"],
p: ["Bakı**dan**, from Baku, ev**dən**, from home. You now have the full set: where to **-a**, where **-da**, from where **-dan**. You also ask and buy **from** someone: həkim**dən** soruşuram.",
"Bakı**dan**, из Баку, ev**dən**, из дома. Теперь у вас полный набор: куда **-a**, где **-da**, откуда **-dan**. Спрашивают и покупают тоже «от» кого-то: həkim**dən** soruşuram."],
t: `Word~Слово|To~Куда|In~Где|From~Откуда
Bakı|Bakıya|Bakıda|Bakıdan
ev|evə|evdə|evdən
iş|işə|işdə|işdən
mən|mənə|məndə|məndən`,
ex: `Mən işdən gəlirəm.|I am coming from work.|Я иду с работы.
Evdən saat səkkizdə çıxıram.|I leave home at eight.|Я выхожу из дома в восемь.
Buradan uzaqdır?|Is it far from here?|Это далеко отсюда?
Metrodan sola gedin.|From the metro go left.|От метро идите налево.`},
{h: ["As far as: -a qədər", "До: -a qədər"],
p: ["The place takes -a, then comes **qədər**: metro**ya qədər**, as far as the metro. With time it means until: saat beş**ə qədər**, until five.",
"Место получает -a, потом идёт **qədər**: metro**ya qədər**, до метро. Со временем то же самое: saat beş**ə qədər**, до пяти."],
ex: `Metroya qədər piyada gedirik.|We walk to the metro.|Мы идём до метро пешком.
Bank beşə qədər açıqdır.|The bank is open until five.|Банк открыт до пяти.`}],
dialog: {t: ["Where is the pharmacy?", "Где аптека?"], l: `
A|Bağışlayın, aptek haradadır?|Excuse me, where is the pharmacy?|Извините, где аптека?
B|Düz gedin, sonra sağa.|Go straight, then right.|Идите прямо, потом направо.
A|Buradan uzaqdır?|Is it far from here?|Это далеко отсюда?
B|Yox, piyada beş dəqiqədir.|No, it's five minutes on foot.|Нет, пешком пять минут.
A|Bankdan sonra, hə?|After the bank, right?|После банка, да?
B|Hə, bankdan sonra solda.|Yes, after the bank, on the left.|Да, после банка слева.`},
note: ["People rarely know street names. They show the way with places: **bankın yanında**, next to the bank, **metronun qabağında**, in front of the metro. For a taxi most people use an app, so you only need to say **Salam**.",
"Названия улиц знают редко. Дорогу показывают по местам: **bankın yanında**, рядом с банком, **metronun qabağında**, перед метро. Такси обычно вызывают через приложение, и достаточно сказать **Salam**."],
quiz: `
Mən iş___ gəlirəm.|dən,dan,də|I am coming from work.|Я иду с работы.|From, after i: -dən.|Откуда, после i: -dən.
O, Bakı___ gəlir.|dan,dən,ya|He comes from Baku.|Он едет из Баку.|From, after ı: -dan.|Откуда, после ı: -dan.
Metro___ qədər gedirik.|ya,da,dan|We are going as far as the metro.|Мы едем до метро.|Before qədər comes -a or -ya.|Перед qədər стоит -a или -ya.
Sonra sağ___ gedin.|a,da,ə|Then go right.|Потом идите направо.|Where to: sağa.|Куда: sağa.
Aptek sol___dır.|da,a,dan|The pharmacy is on the left.|Аптека слева.|Where: solda.|Где: solda.
Həkim___ soruşuram.|dən,ə,i|I am asking the doctor.|Я спрашиваю врача.|You ask from someone: -dən.|Спрашивают «от кого»: -dən.`,
talk: `
c|A man in the street explains the way to you.|Прохожий объясняет вам дорогу.|Düz gedin, sonra sola.|Çox sağ olun!|Thank you very much!|Большое спасибо!|Nuş olsun!|Sabahınız xeyir!
w|You need a pharmacy. Ask where it is.|Вам нужна аптека. Спросите, где она.|Bəli?|Aptek haradadır? / Bağışlayın, aptek haradadır? / Aptek hardadır?|Where is the pharmacy?|Где аптека?|aptek,har`,
say: `
Aptek haradadır?|Where is the pharmacy?|Где аптека?|Eczane nerede?|4
Bu ünvana gedirəm.|I am going to this address.|Я еду по этому адресу.|Bu adrese gidiyorum.|4
Buradan uzaqdır?|Is it far from here?|Это далеко отсюда?|Buradan uzak mı?|4`,
hear: `
Burda düşürsüz?|Burada düşürsünüz?|Are you getting off here?|Вы здесь выходите?
Harda saxlayım?|Harada saxlayım?|Where shall I stop?|Где остановить?`
});

DAY({
n: 13, title: ["My family", "Моя семья"],
goal: ["Talk about your family and say whose something is.", "Рассказывать о семье и говорить, чьё это."],
words: `
ana|mother|мама, мать|anne
ata|father|папа, отец|baba
qardaş|brother|брат|erkek kardeş
bacı|sister|сестра|kız kardeş
oğul|son|сын|oğul
qız|daughter, girl|дочь, девочка|kız
uşaq|child|ребёнок|çocuk
ər|husband|муж|koca
arvad|wife|жена|karı, eş
ailə|family|семья|aile
yaş|age|возраст|yaş
evli|married|женат, замужем|evli`,
grammar: [
{h: ["My, your, his: endings", "Мой, твой, его: окончания"],
p: ["The ending says whose it is: ana**m**, my mother, ana**n**, your mother, ana**sı**, his or her mother. **Mənim** or **sənin** in front makes it stronger, but you can leave it out.",
"Окончание показывает, чьё это: ana**m**, моя мама, ana**n**, твоя мама, ana**sı**, его или её мама. **Mənim** или **sənin** впереди усиливают, но их можно опустить."],
t: `Whose~Чей|ana|ev|uşaq
mənim|anam|evim|uşağım
sənin|anan|evin|uşağın
onun|anası|evi|uşağı
bizim|anamız|evimiz|uşağımız
sizin|ananız|eviniz|uşağınız
onların|anası|evi|uşağı`,
ex: `Bu, mənim qızımdır.|This is my daughter.|Это моя дочь.
Atam həkimdir.|My father is a doctor.|Мой папа врач.
Sizin uşağınız neçə yaşındadır?|How old is your child?|Сколько лет вашему ребёнку?
Onun adı Nigardır.|Her name is Nigar.|Её зовут Нигяр.`},
{h: ["Two small surprises", "Две маленькие неожиданности"],
p: ["**Oğul** loses a vowel: oğ**lum**, my son. **Su** takes y: su**yum**, my water. Age is said with **yaş**: Mənim on iki yaş**ım var**, I am twelve.",
"**Oğul** теряет гласную: oğ**lum**, мой сын. **Su** получает y: su**yum**, моя вода. Возраст: Mənim on iki yaş**ım var**, мне двенадцать лет."],
ex: `Oğlum məktəbdədir.|My son is at school.|Мой сын в школе.
Mənim otuz yaşım var.|I am thirty years old.|Мне тридцать лет.`}],
dialog: {t: ["Family photos", "Семейные фотографии"], l: `
A|Bu kimdir?|Who is this?|Кто это?
B|Bu, mənim qardaşımdır. Adı Muraddır.|This is my brother. His name is Murad.|Это мой брат. Его зовут Мурад.
A|O, evlidir?|Is he married?|Он женат?
B|Hə, iki uşağı var.|Yes, he has two children.|Да, у него двое детей.
A|Bəs bu, ananızdır?|And is this your mother?|А это ваша мама?
B|Hə, anam müəllimdir.|Yes, my mother is a teacher.|Да, моя мама учительница.`},
note: ["For wife say **həyat yoldaşı** or **xanım**: **arvad** can sound rude about someone else's wife. Strangers are called like family: **qardaş**, brother, **bacı**, sister, **xala**, aunt, **əmi**, uncle.",
"О жене вежливее **həyat yoldaşı** или **xanım**: **arvad** о чужой жене звучит грубо. Незнакомых зовут как родных: **qardaş**, брат, **bacı**, сестра, **xala**, тётя, **əmi**, дядя."],
quiz: `
Mənim ana___ müəllimdir.|m,n,sı|My mother is a teacher.|Моя мама учительница.|My: -m after a vowel.|Мой: -m после гласной.
Sənin ev___ haradadır?|in,im,i|Where is your home?|Где твой дом?|Your: -in.|Твой: -in.
Onun ata___ həkimdir.|sı,ı,m|His father is a doctor.|Его отец врач.|His, after a vowel: -sı.|Его, после гласной: -sı.
Bizim uşaq___ məktəbdədir.|larımız,larınız,ları|Our children are at school.|Наши дети в школе.|Our: -ımız after -lar.|Наш: -ımız после -lar.
Mənim iyirmi yaş___ var.|ım,ın,ı|I am twenty years old.|Мне двадцать лет.|My age: yaşım.|Мой возраст: yaşım.
Bu, mənim oğ___dur.|lum,ulum,lun|This is my son.|Это мой сын.|oğul loses its u: oğlum.|oğul теряет u: oğlum.`,
talk: `
c|A neighbour asks about your brother.|Сосед спрашивает о вашем брате.|Qardaşınız evlidir?|Hə, evlidir.|Yes, he is married.|Да, он женат.|Hə, evdədir.|Yox, mənim evimdir.
w|Someone asks how old you are. Say you are thirty.|Вас спрашивают, сколько вам лет. Скажите, что тридцать.|Neçə yaşınız var?|Mənim otuz yaşım var. / Otuz yaşım var.|I am thirty years old.|Мне тридцать лет.|otuz,yas`,
say: `
Bu, mənim ailəmdir.|This is my family.|Это моя семья.|Bu benim ailem.|0
Neçə yaşınız var?|How old are you?|Сколько вам лет?|Kaç yaşındasınız?|0
Uşaqlarınız var?|Do you have children?|У вас есть дети?|Çocuklarınız var mı?|0`,
hear: `
Evlisən?|Evlisənmi?|Are you married?|Ты женат (замужем)?
Ailə necədi?|Ailəniz necədir?|How is the family?|Как семья?`
});

DAY({
n: 14, test: 1, title: ["Week 2 test", "Тест недели 2"],
goal: ["Put cases, family and the present tense together.", "Соединить падежи, семью и настоящее время."],
words: `
qonaq|guest|гость|misafir, konuk
qonşu|neighbour|сосед|komşu
oturmaq|to sit|сидеть, садиться|oturmak
sevmək|to love|любить|sevmek
şəkər|sugar|сахар|şeker
mürəbbə|jam (with tea)|варенье|reçel
birlikdə|together|вместе|birlikte
həmişə|always|всегда|her zaman`,
grammar: [
{h: ["All the endings together", "Все окончания вместе"],
p: ["Six endings carry most of the grammar. If you hear the last syllable, you know what the word is doing.",
"На шести окончаниях держится почти вся грамматика. Услышали последний слог, и роль слова понятна."],
t: `Question~Вопрос|ev|Bakı|uşaq
what~что|ev|Bakı|uşaq
exactly what~что именно|evi|Bakını|uşağı
where to~куда|evə|Bakıya|uşağa
where~где|evdə|Bakıda|uşaqda
from where~откуда|evdən|Bakıdan|uşaqdan
whose~чей|evin|Bakının|uşağın`,
ex: `Qonşular bizə gəlirlər.|The neighbours are coming to our place.|Соседи идут к нам.
Biz birlikdə çay içirik.|We drink tea together.|Мы вместе пьём чай.
Mən bu şəhəri sevirəm.|I love this city.|Я люблю этот город.
Anam həmişə evdən çıxmır.|My mother doesn't always go out.|Мама не всегда выходит из дома.`}],
dialog: {t: ["A visit", "В гостях"], l: `
A|Salam, qonşu! Buyurun, içəri keçin.|Hello, neighbour! Please come in.|Здравствуйте, сосед! Пожалуйста, проходите.
B|Çox sağ olun. Eviniz çox gözəldir!|Thank you very much. Your home is very beautiful!|Большое спасибо. У вас очень красивый дом!
A|Oturun, zəhmət olmasa. Çay içirsiniz?|Please sit down. Will you have tea?|Садитесь, пожалуйста. Чай будете?
B|Məmnuniyyətlə.|With pleasure.|С удовольствием.
A|Şəkər istəyirsiniz, yoxsa mürəbbə?|Would you like sugar or jam?|Хотите сахар или варенье?
B|Mürəbbə, zəhmət olmasa.|Jam, please.|Варенье, пожалуйста.`},
note: ["Tea comes in a small pear-shaped glass, the **armudu**, with jam or sugar on the side. If you empty it, someone fills it again. To stop, put the spoon across the glass or say **Sağ olun, bəsdir**.",
"Чай подают в маленьком стакане-груше, **armudu**, с вареньем или сахаром. Допили, и вам нальют ещё. Чтобы остановить, положите ложку поперёк стакана или скажите **Sağ olun, bəsdir**."],
quiz: `
Qonaqlar Bakı___ gəlirlər.|dan,da,nı|The guests are coming from Baku.|Гости едут из Баку.|From where: -dan.|Откуда: -dan.
Mən bu ev___ sevirəm.|i,ə,də|I love this house.|Я люблю этот дом.|The exact thing: -i.|Определённый предмет: -i.
Qonşu___ adı Muraddır.|nun,nu,ya|The neighbour's name is Murad.|Соседа зовут Мурад.|Whose, after a vowel: -nun.|Чей, после гласной: -nun.
Biz birlikdə otur___.|uruq,ırıq,muruq|We are sitting together.|Мы сидим вместе.|After u comes u.|После u идёт u.
Uşaqlar otaq___dır.|da,a,dan|The children are in the room.|Дети в комнате.|Where: -da.|Где: -da.
O, mənim qona___.|ğımdır,ğındır,ğıdır|He is my guest.|Он мой гость.|My: -ım, and q becomes ğ.|Мой: -ım, а q становится ğ.`,
talk: `
c|You are a guest and the host asks about tea.|Вы в гостях, хозяйка предлагает чай.|Çay içirsiniz?|Məmnuniyyətlə, sağ olun.|With pleasure, thank you.|С удовольствием, спасибо.|Mən çayam.|Çay haradadır?
w|A guest is at your door. Ask them to come in or sit down.|К вам пришёл гость. Пригласите его войти или сесть.|Salam! Olar?|Buyurun, içəri keçin. / Salam, buyurun! / Buyurun, oturun.|Please come in.|Пожалуйста, проходите.|buyurun~kecin~oturun`,
say: `
İçəri keçin, zəhmət olmasa.|Please come in.|Проходите, пожалуйста.|İçeri geçin, lütfen.|2
Məmnuniyyətlə.|With pleasure.|С удовольствием.|Memnuniyetle.|2
Bəsdir, sağ olun.|That's enough, thank you.|Хватит, спасибо.|Yeter, sağ olun.|5`,
hear: `
Keç içəri.|İçəri keç.|Come in.|Заходи.
Otur, çay iç.|Otur, çay iç.|Sit down, have some tea.|Садись, попей чаю.`,
story: {t: ["The good neighbour", "Хороший сосед"], l: `
Bizim qonşumuzun adı Rauf əmidir.|Our neighbour's name is Uncle Rauf.|Нашего соседа зовут дядя Рауф.
Onun altmış beş yaşı var.|He is sixty-five years old.|Ему шестьдесят пять лет.
Hər səhər o, bazara gedir.|Every morning he goes to the market.|Каждое утро он идёт на базар.
Bazardan təzə çörək alır.|He buys fresh bread from the market.|На базаре он покупает свежий хлеб.
Bir çörəyi bizə verir.|He gives one loaf to us.|Один хлеб он отдаёт нам.
Axşam biz onu evə çağırırıq.|In the evening we invite him home.|Вечером мы зовём его домой.
Birlikdə çay içirik və danışırıq.|We drink tea together and talk.|Мы вместе пьём чай и разговариваем.`, q: `
Rauf əmi səhər hara gedir?|bazara|işə|məktəbə|Where does Uncle Rauf go in the morning?|Куда дядя Рауф идёт утром?
O, bizə nə verir?|çörək|süd|pul|What does he give us?|Что он нам даёт?
Axşam biz nə edirik?|çay içirik|yatırıq|işləyirik|What do we do in the evening?|Что мы делаем вечером?`}
});
