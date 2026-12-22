DAY({
n: 8, title: ["Present tense: I am doing", "Настоящее время: я делаю"],
goal: ["Say what you are doing now with -iyor.", "Говорить, что вы делаете сейчас, с помощью -iyor."],
words: `
gelmek|to come|приходить, приезжать|gəlmək
gitmek|to go|идти, ехать, уходить|getmək
yapmak|to do, to make|делать|etmək, eləmək
yemek|to eat|есть, кушать|yemək
içmek|to drink|пить|içmək
okumak|to read, to study|читать, учиться|oxumaq
yazmak|to write|писать|yazmaq
konuşmak|to speak, to talk|говорить, разговаривать|danışmaq
çalışmak|to work, to study|работать, заниматься|işləmək
öğrenmek|to learn|учить, узнавать|öyrənmək
bilmek|to know|знать|bilmək
anlamak|to understand|понимать|başa düşmək, anlamaq
istemek|to want|хотеть|istəmək
beklemek|to wait|ждать|gözləmək
biraz|a little|немного|bir az
yavaş|slow, slowly|медленный, медленно|yavaş`,
grammar: [
{h: ["Verbs: remove -mek or -mak to get the stem", "Глаголы: уберите -mek или -mak и получите основу"],
p: ["Every dictionary verb ends in **-mek** or **-mak**. Remove it and you have the **stem**: gelmek → **gel-**, okumak → **oku-**. All tenses are built on the stem, and the verb goes at the **end** of the sentence.",
"Все глаголы в словаре кончаются на **-mek** или **-mak**. Уберите это, и останется **основа**: gelmek → **gel-**, okumak → **oku-**. Все времена строятся от основы, а глагол стоит в **конце** предложения."]},
{h: ["Present: stem + (I)yor + person", "Настоящее: основа + (I)yor + лицо"],
p: ["This is the tense you will hear most. Use it for what is happening **now** and, in everyday speech, for regular actions. **-yor never changes**, so the personal endings are always the same. If the stem ends in **a** or **e**, that vowel is dropped and replaced: bekle- → bekl**iyor**, anla- → anl**ıyor**.",
"Это самое частое время. Им говорят о том, что происходит **сейчас**, а в разговоре и о регулярных действиях. **-yor никогда не меняется**, поэтому личные окончания всегда одинаковые. Если основа кончается на **a** или **e**, эта гласная выпадает: bekle- → bekl**iyor**, anla- → anl**ıyor**."],
t: `Person~Лицо|gelmek|okumak|beklemek
ben|geliyorum|okuyorum|bekliyorum
sen|geliyorsun|okuyorsun|bekliyorsun
o|geliyor|okuyor|bekliyor
biz|geliyoruz|okuyoruz|bekliyoruz
siz|geliyorsunuz|okuyorsunuz|bekliyorsunuz
onlar|geliyorlar|okuyorlar|bekliyorlar`,
ex: `Türkçe öğreniyorum.|I am learning Turkish.|Я учу турецкий.
Ne yapıyorsun?|What are you doing?|Что ты делаешь?
Çocuklar kitap okuyor.|The children are reading books.|Дети читают книги.
Çay içiyoruz.|We are drinking tea.|Мы пьём чай.
Anlıyorum.|I understand.|Я понимаю.`},
{h: ["Watch these four verbs", "Запомните эти четыре глагола"],
p: ["**gitmek** and **etmek** change t to **d** before a vowel: gi**d**iyorum. **yemek** gives **yiyorum** and **demek** (to say) gives **diyorum**.",
"В **gitmek** и **etmek** буква t перед гласной становится **d**: gi**d**iyorum. От **yemek** получается **yiyorum**, от **demek** (сказать) **diyorum**."],
ex: `Eve gidiyorum.|I am going home.|Я иду домой.
Ekmek yiyoruz.|We are eating bread.|Мы едим хлеб.`}],
dialog: {t: ["On the phone", "По телефону"], l: `
A|Alo, merhaba! Ne yapıyorsun?|Hello! What are you doing?|Алло, привет! Что делаешь?
B|Kitap okuyorum. Sen ne yapıyorsun?|I'm reading a book. What are you doing?|Читаю книгу. А ты что делаешь?
A|Seni bekliyorum! Neredesin?|I'm waiting for you! Where are you?|Я тебя жду! Ты где?
B|Özür dilerim! Şimdi geliyorum.|I'm sorry! I'm coming now.|Прости! Сейчас приду.
A|Tamam, bekliyorum.|OK, I'm waiting.|Хорошо, жду.`},
az: ["Azerbaijani uses **-ır/-ir/-ur/-ür** instead of -yor: Turkish gel**iyor**um = gəl**ir**əm. Several verbs differ: to wait is **gözləmək**, to work is **işləmək**, to speak is **danışmaq**. In Turkish **danışmak** means to ask for advice.",
"В азербайджанском вместо -yor стоит **-ır/-ir/-ur/-ür**: gel**iyor**um = gəl**ir**əm. Некоторые глаголы другие: ждать **gözləmək**, работать **işləmək**, говорить **danışmaq**. В турецком **danışmak** значит «советоваться»."],
quiz: `
Ben çay iç___.|iyorum,ıyorum,üyorum|I am drinking tea.|Я пью чай.|The stem is iç, so i follows i.|Основа iç, после i идёт i.
Sen ne yap___?|ıyorsun,iyorsun,uyorsun|What are you doing?|Что ты делаешь?|yap has a, so the I vowel is ı.|В yap гласная a, поэтому ı.
Biz otobüs bekl___.|iyoruz,eyoruz,ıyoruz|We are waiting for a bus.|Мы ждём автобус.|bekle- loses its e before -iyor.|bekle- теряет e перед -iyor.
O eve ___.|gidiyor,gitiyor,gidıyor|He is going home.|Он идёт домой.|t becomes d before a vowel.|t перед гласной становится d.
Siz Türkçe konuş___.|uyorsunuz,ıyorsunuz,uyorsun|You are speaking Turkish.|Вы говорите по-турецки.|o gives u, and siz takes -sunuz.|o даёт u, а для siz окончание -sunuz.
Ben elma ___.|yiyorum,yeyorum,yeiyorum|I am eating an apple.|Я ем яблоко.|yemek is special: yiyorum.|yemek особый глагол: yiyorum.`
});

DAY({
n: 9, title: ["Present tense: no and questions", "Настоящее время: отрицание и вопрос"],
goal: ["Say \"I don't\" and ask \"do you?\", describe your day.", "Говорить «я не делаю», спрашивать «ты делаешь?», описывать свой день."],
words: `
sabah|morning|утро, утром|səhər
öğle|noon|полдень|günorta
akşam|evening|вечер, вечером|axşam
gece|night|ночь, ночью|gecə
kalkmak|to get up|вставать|durmaq, qalxmaq
uyumak|to sleep|спать|yatmaq, yuxulamaq
kahvaltı|breakfast|завтрак|səhər yeməyi
başlamak|to start, to begin|начинать, начинаться|başlamaq
sevmek|to love, to like|любить|sevmək
izlemek|to watch|смотреть|izləmək, baxmaq
dinlemek|to listen|слушать|dinləmək, qulaq asmaq
yaşamak|to live|жить|yaşamaq
hiç|never, at all|никогда, совсем|heç
bazen|sometimes|иногда|bəzən
genellikle|usually|обычно|adətən
sonra|then, after|потом, после|sonra`,
grammar: [
{h: ["Negative: -mIyor", "Отрицание: -mIyor"],
p: ["Put **-mI-** between the stem and **-yor**: gel**mi**yorum. Stems ending in a vowel lose nothing here: bekle**mi**yorum, anla**mı**yorum. In speech the stress falls just before -mi: GELmiyorum.",
"Между основой и **-yor** вставьте **-mI-**: gel**mi**yorum. Гласная основы здесь не выпадает: bekle**mi**yorum, anla**mı**yorum. Ударение падает на слог перед -mi: GELmiyorum."],
t: `Yes~Да|No~Нет
geliyorum|gelmiyorum
yapıyorum|yapmıyorum
okuyorum|okumuyorum
görüyorum|görmüyorum
gidiyorum|gitmiyorum`,
ex: `Anlamıyorum.|I don't understand.|Я не понимаю.
Bilmiyorum.|I don't know.|Я не знаю.
Et yemiyorum.|I don't eat meat.|Я не ем мясо.
Bugün çalışmıyoruz.|We are not working today.|Сегодня мы не работаем.`},
{h: ["Questions: -yor mu + person", "Вопрос: -yor mu + лицо"],
p: ["Because -yor always ends in o-r, the particle is always **mu**. The personal ending moves onto it: Geliyor **musun?** Only **onlar** is different: Geliyorlar **mı?**",
"После -yor частица всегда **mu**, и личное окончание переходит на неё: Geliyor **musun?** Только у **onlar** иначе: Geliyorlar **mı?**"],
t: `Question~Вопрос|Negative question~Вопрос с «не»
Geliyor muyum?|Gelmiyor muyum?
Geliyor musun?|Gelmiyor musun?
Geliyor mu?|Gelmiyor mu?
Geliyor muyuz?|Gelmiyor muyuz?
Geliyor musunuz?|Gelmiyor musunuz?
Geliyorlar mı?|Gelmiyorlar mı?`,
ex: `Türkçe biliyor musunuz?|Do you know Turkish?|Вы знаете турецкий?
Beni anlıyor musun?|Do you understand me?|Ты меня понимаешь?
Çay istiyor musun?|Do you want tea?|Хочешь чаю?`},
{h: ["Word order: who, when, where, what, verb", "Порядок слов: кто, когда, где, что, глагол"],
p: ["Normal order is **subject, time, place, object, verb**. **hiç** needs a negative verb.",
"Обычный порядок: **кто, когда, где, что, глагол**. Со словом **hiç** глагол всегда с отрицанием, как «никогда не» в русском."],
ex: `Ben sabah evde kahvaltı yapıyorum.|I have breakfast at home in the morning.|Утром я завтракаю дома.
Akşam televizyon izliyoruz.|In the evening we watch television.|Вечером мы смотрим телевизор.
O hiç kahve içmiyor.|She never drinks coffee.|Она совсем не пьёт кофе.`}],
dialog: {t: ["What do you do every day?", "Что вы делаете каждый день?"], l: `
A|Sabah ne yapıyorsun?|What do you do in the morning?|Что ты делаешь утром?
B|Erken kalkıyorum ve kahvaltı yapıyorum.|I get up early and have breakfast.|Рано встаю и завтракаю.
A|Çalışıyor musun?|Do you work?|Ты работаешь?
B|Hayır, şimdi çalışmıyorum. Türkçe öğreniyorum.|No, I'm not working now. I'm learning Turkish.|Нет, сейчас не работаю. Учу турецкий.
A|Akşam televizyon izliyor musun?|Do you watch TV in the evening?|Вечером смотришь телевизор?
B|Bazen. Genellikle müzik dinliyorum.|Sometimes. I usually listen to music.|Иногда. Обычно слушаю музыку.`},
az: ["The negative is **-mır/-mir**: bilmiyorum = **bilmirəm**, anlamıyorum = **başa düşmürəm** or **anlamıram**. \"Do you know?\" is **Bilirsən?** You will hear **bilmirəm** many times a day.",
"Отрицание: **-mır/-mir**. Bilmiyorum = **bilmirəm**, anlamıyorum = **başa düşmürəm** или **anlamıram**. «Ты знаешь?» будет **Bilirsən?** Слово **bilmirəm** вы услышите каждый день."],
quiz: `
Ben et ye___.|miyorum,mıyorum,yiyorum|I don't eat meat.|Я не ем мясо.|ye + mi + yor + um. After e comes i.|ye + mi + yor + um. После e идёт i.
Sen beni anlıyor ___?|musun,mısın,misin|Do you understand me?|Ты меня понимаешь?|After -yor it is always mu.|После -yor всегда mu.
Biz bugün çalış___.|mıyoruz,miyoruz,muyoruz|We are not working today.|Сегодня мы не работаем.|The last vowel of çalış is ı.|Последняя гласная в çalış это ı.
O hiç kahve ___.|içmiyor,içiyor,içiyor mu|She never drinks coffee.|Она никогда не пьёт кофе.|hiç needs a negative verb.|С hiç нужен глагол с отрицанием.
Çocuklar uyu___.|muyor,mıyor,miyor|The children are not sleeping.|Дети не спят.|u is followed by u: uyumuyor.|После u идёт u: uyumuyor.
Siz geliyor ___?|musunuz,mısınız,musun|Are you coming?|Вы идёте?|For siz: musunuz.|Для siz: musunuz.`
});

DAY({
n: 10, title: ["The object: food and drink", "Дополнение: еда и напитки"],
goal: ["Use -(y)i for a definite object and order in a café.", "Использовать -(y)i для определённого объекта и делать заказ в кафе."],
words: `
su|water|вода|su
ekmek|bread|хлеб|çörək
çay|tea|чай|çay
kahve|coffee|кофе|qəhvə, kofe
süt|milk|молоко|süd
et|meat|мясо|ət
tavuk|chicken|курица|toyuq
balık|fish|рыба|balıq
pirinç|rice|рис|düyü
yumurta|egg|яйцо|yumurta
peynir|cheese|сыр|pendir
sebze|vegetable|овощ|tərəvəz
meyve|fruit|фрукт|meyvə
tuz|salt|соль|duz
şeker|sugar|сахар|şəkər, qənd
hesap|bill, account|счёт|hesab`,
grammar: [
{h: ["-(y)I marks \"the\" object", "-(y)I показывает определённый объект"],
p: ["When the object is a **particular** one, it gets **-(y)I**. When it is any one, it gets nothing. **Kitap okuyorum** = I'm reading (a book, some book). **Kitab**ı** okuyorum** = I'm reading **the** book. After a vowel, add y: kapı**yı**.",
"Если объект **конкретный**, к нему добавляют **-(y)I**. Если любой, ничего не добавляют. **Kitap okuyorum** = читаю книгу (какую-то, вообще). **Kitab**ı** okuyorum** = читаю **эту** книгу. После гласной вставляют y: kapı**yı**."],
t: `Word~Слово|Object~Объект
ev|evi
okul|okulu
süt|sütü
araba|arabayı
su|suyu
Ali|Ali'yi`,
ex: `Kapıyı açıyorum.|I am opening the door.|Я открываю дверь.
Ekmeği alıyorum.|I'm taking the bread.|Я беру (этот) хлеб.
Ali'yi bekliyoruz.|We are waiting for Ali.|Мы ждём Али.
Bu filmi seviyorum.|I love this film.|Мне нравится этот фильм.`},
{h: ["Soft consonants: p, ç, t, k", "Смягчение согласных: p, ç, t, k"],
p: ["When a vowel is added, the last letter often softens: **p→b, ç→c, t→d, k→ğ**. Most one-syllable words (et, süt, top) do not change.",
"Когда добавляется гласная, последняя буква часто меняется: **p→b, ç→c, t→d, k→ğ**. Большинство односложных слов (et, süt, top) не меняется."],
t: `Word~Слово|+ I
kitap|kitabı
ağaç|ağacı
ekmek|ekmeği
çocuk|çocuğu
et|eti`},
{h: ["Me, you, him: pronouns as objects", "Меня, тебя, его: местоимения"],
p: ["Pronouns are always definite, so they always take the ending: **beni, seni, onu, bizi, sizi, onları**. Also **bunu** (this) and **şunu** (that).",
"Местоимения всегда определённые, поэтому окончание есть всегда: **beni** (меня), **seni**, **onu**, **bizi**, **sizi**, **onları**. И ещё **bunu** (это) и **şunu** (вон то)."],
ex: `Seni seviyorum.|I love you.|Я тебя люблю.
Bunu istiyorum.|I want this one.|Я хочу это.
Onu tanıyor musun?|Do you know him?|Ты его знаешь?
Hesabı alabilir miyim?|Can I have the bill?|Можно счёт?`}],
dialog: {t: ["In a café", "В кафе"], l: `
A|Hoş geldiniz. Ne istiyorsunuz?|Welcome. What would you like?|Добро пожаловать. Что желаете?
B|Bir çay ve bir su, lütfen.|A tea and a water, please.|Чай и воду, пожалуйста.
A|Yemek istiyor musunuz?|Do you want food?|Будете кушать?
B|Evet. Balık var mı?|Yes. Is there fish?|Да. Рыба есть?
A|Maalesef balık yok, tavuk var.|Unfortunately there's no fish, there is chicken.|К сожалению, рыбы нет, есть курица.
B|Tamam, tavuğu istiyorum.|OK, I'll have the chicken.|Хорошо, я возьму курицу.
B|Hesabı alabilir miyim?|Can I have the bill?|Можно счёт?`},
az: ["After a vowel Azerbaijani uses **n** instead of y: Turkish araba**yı** = maşı**nı**, kapı**yı** = qapı**nı**. Bread in Azerbaijan is **çörək**. In Turkish **çörek** is a sweet bun, so in Turkey ask for **ekmek**.",
"После гласной в азербайджанском вставляют **n**, а не y: kapı**yı** = qapı**nı**. Хлеб в Азербайджане **çörək**, а в турецком **çörek** это сладкая булочка. В Турции просите **ekmek**."],
quiz: `
Kapı___ açıyorum.|yı,ı,yi|I am opening the door.|Я открываю дверь.|kapı ends in a vowel: y + ı.|kapı кончается на гласную: y + ı.
Bu kitab___ okuyorum.|ı,yı,i|I am reading this book.|Я читаю эту книгу.|"This book" is definite; a gives ı.|«Эта книга» определённая; a даёт ı.
Her gün ___ içiyorum.|çay,çayı,çaya|I drink tea every day.|Я пью чай каждый день.|Tea in general, so no ending.|Чай вообще, поэтому без окончания.
___ seviyorum.|Seni,Sen,Sana|I love you.|Я тебя люблю.|The object form of sen is seni.|Форма объекта от sen это seni.
Ekme___ istiyorum.|ği,ki,yi|I want the bread.|Я хочу (этот) хлеб.|k softens to ğ: ekmeği.|k становится ğ: ekmeği.
Çocu___ bekliyorum.|ğu,ku,ğı|I am waiting for the child.|Я жду ребёнка.|k becomes ğ and u copies u.|k становится ğ, а u повторяет u.`
});

DAY({
n: 11, title: ["To and from: getting around", "Куда и откуда: транспорт"],
goal: ["Say where you are going and where you come from.", "Говорить, куда вы идёте и откуда."],
words: `
otobüs|bus|автобус|avtobus
durak|bus stop|остановка|dayanacaq
taksi|taxi|такси|taksi
metro|underground, metro|метро|metro
yol|road, way|дорога, путь|yol
bilet|ticket|билет|bilet
havaalanı|airport|аэропорт|hava limanı, aeroport
iş|work, job|работа, дело|iş
sağ|right|право, правый|sağ
sol|left|лево, левый|sol
düz|straight|прямо|düz
binmek|to get on (a bus, a car)|садиться (в транспорт)|minmək
inmek|to get off, to go down|выходить (из транспорта), спускаться|düşmək, enmək
dönmek|to turn, to return|поворачивать, возвращаться|dönmək, qayıtmaq
yürümek|to walk|идти пешком|piyada getmək, yerimək
çıkmak|to go out, to leave|выходить|çıxmaq`,
grammar: [
{h: ["-(y)A: to, into, towards", "-(y)A: куда? кому?"],
p: ["Type A: **-a** or **-e**, with y after a vowel. It answers \"to where?\" and \"to whom?\". The usual consonants soften: sokak → soka**ğa**. **binmek**, **bakmak** (to look) and **başlamak** (to start) also take this ending.",
"Тип A: **-a** или **-e**, после гласной с y. Отвечает на вопросы «куда?» и «кому?». Согласные смягчаются как обычно: sokak → soka**ğa**. Этого же окончания требуют **binmek** (садиться в), **bakmak** (смотреть на) и **başlamak** (начинать)."],
t: `Word~Слово|To~Куда|At~Где|From~Откуда
ev|eve|evde|evden
okul|okula|okulda|okuldan
market|markete|markette|marketten
araba|arabaya|arabada|arabadan
ben|bana|bende|benden
sen|sana|sende|senden
o|ona|onda|ondan`,
ex: `İşe gidiyorum.|I am going to work.|Я иду на работу.
Taksiye biniyoruz.|We are getting into a taxi.|Мы садимся в такси.
Bana bak!|Look at me!|Посмотри на меня!
Nereye gidiyorsun?|Where are you going?|Куда ты идёшь?`},
{h: ["-dAn: from, out of", "-dAn: откуда? от, из"],
p: ["**-dan/-den**, or **-tan/-ten** after hard consonants. Use it also for getting off a bus, and with **sonra** (after) and **önce** (before): dersten sonra.",
"**-dan/-den**, после глухих **-tan/-ten**. Нужно и для выхода из транспорта, и со словами **sonra** (после) и **önce** (до): dersten sonra = после урока."],
ex: `Evden çıkıyorum.|I am leaving home.|Я выхожу из дома.
Otobüsten iniyoruz.|We are getting off the bus.|Мы выходим из автобуса.
Nereden geliyorsunuz?|Where are you coming from?|Откуда вы едете?
Bakü'den İstanbul'a gidiyorum.|I am going from Baku to Istanbul.|Я еду из Баку в Стамбул.`},
{h: ["Directions", "Как пройти"],
p: ["**Sağa dön** = turn right, **sola dön** = turn left, **düz git** = go straight. To a stranger add **-in/-un**: dönün, gidin.",
"**Sağa dön** = поверни направо, **sola dön** = налево, **düz git** = иди прямо. На «вы» добавляют **-in/-un**: dönün, gidin."],
ex: `Buradan sağa dönün.|Turn right here.|Здесь поверните направо.
Düz gidin, sonra sola dönün.|Go straight, then turn left.|Идите прямо, потом поверните налево.`}],
dialog: {t: ["In a taxi", "В такси"], l: `
A|Merhaba. Nereye gidiyorsunuz?|Hello. Where are you going?|Здравствуйте. Куда едете?
B|Havaalanına, lütfen. Ne kadar?|To the airport, please. How much?|В аэропорт, пожалуйста. Сколько стоит?
A|Üç yüz lira.|Three hundred lira.|Триста лир.
B|Tamam. Yol uzun mu?|OK. Is it a long way?|Хорошо. Дорога долгая?
A|Hayır, buradan yakın.|No, it's near here.|Нет, отсюда близко.
B|Burada ineceğim, teşekkürler.|I'll get out here, thanks.|Я выйду здесь, спасибо.`},
az: ["On an Azerbaijani bus you hear **Düşən var?** (Is anyone getting off?). In Azerbaijani **düşmək** is \"to get off\", but in Turkish **düşmek** is \"to fall\"! A bus stop is **dayanacaq**, not durak.",
"В азербайджанском автобусе спрашивают **Düşən var?** (Кто-нибудь выходит?). В азербайджанском **düşmək** это «выходить», а в турецком **düşmek** это «падать»! Остановка по-азербайджански **dayanacaq**, а не durak."],
quiz: `
Ben okul___ gidiyorum.|a,da,dan|I am going to school.|Я иду в школу.|Movement to a place: -a.|Движение куда: -a.
Ali iş___ geliyor.|ten,e,te|Ali is coming from work.|Али идёт с работы.|From = -dAn; after ş it is -ten.|Откуда = -dAn; после ş это -ten.
Araba___ biniyoruz.|ya,yı,da|We are getting into the car.|Мы садимся в машину.|binmek takes -(y)A.|binmek требует -(y)A.
___ gidiyorsun?|Nereye,Nerede,Nereden|Where are you going to?|Куда ты идёшь?|To where = nereye.|Куда = nereye.
Bu kitap ___ geldi.|bana,beni,bende|This book came to me.|Эта книга пришла ко мне.|To me = bana (irregular).|Мне, ко мне = bana (особая форма).
Otobüs___ iniyorum.|ten,e,den|I am getting off the bus.|Я выхожу из автобуса.|inmek takes -dAn; after s it is -ten.|inmek требует -dAn; после s это -ten.`
});

DAY({
n: 12, title: ["My family: my, your, his", "Моя семья: мой, твой, его"],
goal: ["Say \"my, your, his\" with endings and talk about family.", "Говорить «мой, твой, его» с помощью окончаний и рассказывать о семье."],
words: `
aile|family|семья|ailə
anne|mother|мама, мать|ana
baba|father|папа, отец|ata
kardeş|brother or sister|брат или сестра|qardaş, bacı
abla|older sister|старшая сестра|böyük bacı
ağabey|older brother|старший брат|böyük qardaş
oğul|son|сын|oğul
kız|girl, daughter|девочка, дочь|qız
eş|husband or wife|муж или жена, супруг|həyat yoldaşı
koca|husband|муж|ər
karı|wife (informal)|жена (разговорное)|arvad
dede|grandfather|дедушка|baba
büyükanne|grandmother|бабушка|nənə
amca|uncle (father's brother)|дядя (брат отца)|əmi
teyze|aunt (mother's sister)|тётя (сестра матери)|xala
yaş|age|возраст|yaş`,
grammar: [
{h: ["Possession is an ending too", "«Мой, твой» это тоже окончания"],
p: ["Add the owner's ending to the thing: ev**im** = my house. After a vowel the ending is shorter: araba**m** = my car. **benim, senin, onun** can be added in front for stress, but the ending is always needed.",
"Окончание владельца добавляют к предмету: ev**im** = мой дом. После гласной окончание короче: araba**m** = моя машина. Впереди можно поставить **benim, senin, onun** для ударения, но окончание нужно всегда."],
t: `Owner~Чей|After consonant~После согласной|After vowel~После гласной
benim|evim|arabam
senin|evin|araban
onun|evi|arabası
bizim|evimiz|arabamız
sizin|eviniz|arabanız
onların|evleri|arabaları`,
ex: `Annem evde.|My mother is at home.|Моя мама дома.
Kardeşin nerede?|Where is your brother?|Где твой брат?
Onun babası doktor.|His father is a doctor.|Его отец врач.
Bizim evimiz küçük.|Our house is small.|Наш дом маленький.`},
{h: ["I have: my … exists", "«У меня есть»: мой … есть"],
p: ["Turkish has no verb \"to have\". Say \"my car exists\": **Arabam var.** \"I don't have a car\": **Arabam yok.**",
"Как и в русском, глагола «иметь» обычно нет. Говорят «моя машина есть»: **Arabam var.** «У меня нет машины»: **Arabam yok.**"],
ex: `İki çocuğum var.|I have two children.|У меня двое детей.
Kardeşin var mı?|Do you have a brother or sister?|У тебя есть брат или сестра?
Param yok.|I have no money.|У меня нет денег.
Zamanımız var.|We have time.|У нас есть время.`},
{h: ["Words that lose a vowel, and age", "Выпадение гласной и возраст"],
p: ["Some words lose their last vowel: oğul → **oğlum**, isim → **ismim**, burun (nose) → **burnum**. Age: **Kaç yaşındasın?** = How old are you? **Otuz yaşındayım** = I'm thirty.",
"В некоторых словах выпадает гласная: oğul → **oğlum**, isim → **ismim**, burun (нос) → **burnum**. Возраст: **Kaç yaşındasın?** = Сколько тебе лет? **Otuz yaşındayım** = Мне тридцать."],
ex: `Oğlum on yaşında.|My son is ten.|Моему сыну десять лет.
Kızınız kaç yaşında?|How old is your daughter?|Сколько лет вашей дочери?`}],
dialog: {t: ["Talking about family", "Разговор о семье"], l: `
A|Çocuğunuz var mı?|Do you have children?|У вас есть дети?
B|Evet, bir oğlum ve bir kızım var.|Yes, I have a son and a daughter.|Да, у меня сын и дочь.
A|Kaç yaşındalar?|How old are they?|Сколько им лет?
B|Oğlum on, kızım altı yaşında.|My son is ten, my daughter is six.|Сыну десять, дочери шесть.
A|Eşiniz çalışıyor mu?|Does your husband work?|Ваш муж работает?
B|Evet, eşim mühendis.|Yes, my husband is an engineer.|Да, мой муж инженер.`},
az: ["Two family traps! In Azerbaijani **baba** is **grandfather**, in Turkish it is **father**. Azerbaijani father is **ata**, mother is **ana**. Azerbaijani **qoca** means \"old\", while Turkish **koca** means \"husband\". The endings are the same: evim, evin, evi.",
"Две ловушки! В азербайджанском **baba** это **дедушка**, а в турецком **папа**. Отец по-азербайджански **ata**, мать **ana**. Азербайджанское **qoca** значит «старый», а турецкое **koca** это «муж». Окончания одинаковые: evim, evin, evi."],
quiz: `
Benim anne___ öğretmen.|m,im,n|My mother is a teacher.|Моя мама учитель.|After a vowel "my" is just -m.|После гласной «мой» это просто -m.
Onun araba___ yeni.|sı,ı,yı|His car is new.|Его машина новая.|After a vowel "his" is -sI.|После гласной «его» это -sI.
Bizim ev___ büyük.|imiz,iniz,miz|Our house is big.|Наш дом большой.|Our = -ImIz after a consonant.|Наш = -ImIz после согласной.
İki çocuğum ___.|var,varım,oluyor|I have two children.|У меня двое детей.|"I have" = my … var.|«У меня есть» = мой … var.
Oğl___ kaç yaşında?|unuz,ünüz,uluz|How old is your son?|Сколько лет вашему сыну?|oğul loses u: oğlunuz.|В oğul выпадает u: oğlunuz.
Kaç yaş___sın?|ında,ı,ta|How old are you?|Сколько тебе лет?|Fixed phrase: Kaç yaşındasın?|Готовая фраза: Kaç yaşındasın?`
});

DAY({
n: 13, title: ["Ali's car: joining two nouns", "Машина Али: связь двух слов"],
goal: ["Say \"X's Y\" and describe where things are.", "Говорить «чей-то предмет» и где он находится."],
words: `
üst|top, upper side|верх|üst
alt|bottom, under side|низ|alt
ön|front|перед|ön, qabaq
arka|back|зад, задняя сторона|arxa
yan|side|бок, сторона|yan
iç|inside|внутренняя часть|iç
arasında|between|между|arasında
karşısında|opposite|напротив|qarşısında
bahçe|garden, yard|сад, двор|bağça, həyət
bina|building|здание|bina
kat|floor, storey|этаж|mərtəbə
buzdolabı|fridge|холодильник|soyuducu
yatak|bed|кровать|çarpayı, yataq
dolap|cupboard|шкаф|dolab, şkaf
renk|colour|цвет|rəng
numara|number|номер|nömrə`,
grammar: [
{h: ["The owner takes -(n)In, the thing takes -(s)I", "Владелец получает -(n)In, предмет -(s)I"],
p: ["Both words get an ending: Ali'**nin** araba**sı** = Ali-of car-his. The order is always owner, then thing. **su** is an exception: suyun.",
"Окончание получают оба слова: Ali'**nin** araba**sı** = «Али его-машина». Порядок всегда: сначала владелец, потом предмет, то есть наоборот по сравнению с русским. Исключение: su → suyun."],
t: `Owner~Владелец|Thing~Предмет|Together~Вместе
Ali|araba|Ali'nin arabası
ev|kapı|evin kapısı
çocuk|isim|çocuğun ismi
annem|telefon|annemin telefonu`,
ex: `Ali'nin arabası yeni.|Ali's car is new.|Машина Али новая.
Evin kapısı açık.|The door of the house is open.|Дверь дома открыта.
Çocuğun adı ne?|What is the child's name?|Как зовут ребёнка?
Bu kimin?|Whose is this?|Чьё это?`},
{h: ["Fixed pairs: only the second word changes", "Устойчивые пары: меняется только второе слово"],
p: ["When two nouns name **one kind of thing**, the first word stays bare: **otobüs durağı** (bus stop), **telefon numarası** (phone number), **Türk kahvesi** (Turkish coffee).",
"Когда два слова называют **один вид предмета**, первое не меняется: **otobüs durağı** (автобусная остановка), **telefon numarası** (номер телефона), **Türk kahvesi** (турецкий кофе)."],
ex: `Telefon numaranız ne?|What is your phone number?|Какой у вас номер телефона?
Otobüs durağı nerede?|Where is the bus stop?|Где автобусная остановка?`},
{h: ["On, under, behind, next to", "На, под, за, рядом"],
p: ["\"On the table\" is \"at the table's top\": **masanın üstünde**. The place word takes -(s)I, then **n**, then -dA. The **n** always appears between the \"his\" ending and a case: arabası**n**da, evi**n**e.",
"«На столе» по-турецки «на верху стола»: **masanın üstünde**. Слово места получает -(s)I, затем **n**, затем -dA. Эта **n** всегда появляется между окончанием «его» и падежом: arabası**n**da, evi**n**e."],
t: `Turkish~Турецкий|Meaning~Значение
masanın üstünde|on the table~на столе
masanın altında|under the table~под столом
evin önünde|in front of the house~перед домом
evin arkasında|behind the house~за домом
okulun yanında|next to the school~рядом со школой
çantanın içinde|inside the bag~в сумке`,
ex: `Anahtar çantanın içinde.|The key is in the bag.|Ключ в сумке.
Market okulun karşısında.|The supermarket is opposite the school.|Супермаркет напротив школы.
Ali'nin evinde çok kitap var.|There are many books in Ali's house.|В доме Али много книг.`}],
dialog: {t: ["Where is my phone?", "Где мой телефон?"], l: `
A|Telefonum nerede? Bulamıyorum.|Where is my phone? I can't find it.|Где мой телефон? Не могу найти.
B|Masanın üstünde mi?|Is it on the table?|Он на столе?
A|Hayır, orada değil.|No, it isn't there.|Нет, его там нет.
B|Çantanın içine bak.|Look in the bag.|Посмотри в сумке.
A|Yok. Belki arabada.|It's not there. Maybe in the car.|Нет. Может, в машине.
B|Buldum! Yatağın altında.|Found it! It's under the bed.|Нашёл! Под кроватью.`},
az: ["The structure is the same: Əli**nin** maşın**ı**. A floor of a building is **mərtəbə** in Azerbaijan, and a yard is **həyət**, the word you will hear every day in a Baku apartment building. A fridge is **soyuducu**.",
"Схема та же: Əli**nin** maşın**ı**. Этаж в Азербайджане **mərtəbə**, а двор **həyət**: это слово вы будете слышать каждый день. Холодильник **soyuducu**."],
quiz: `
Ayşe'___ evi büyük.|nin,in,i|Ayşe's house is big.|Дом Айше большой.|After a vowel the owner ending is -nIn.|После гласной окончание владельца -nIn.
Okulun kapı___ açık.|sı,yı,ı|The school's door is open.|Дверь школы открыта.|After a vowel the thing takes -sI.|После гласной предмет получает -sI.
Kitap masanın üst___.|ünde,ü,te|The book is on the table.|Книга на столе.|üst + ü + n + de.|üst + ü + n + de.
Otobüs dura___ nerede?|ğı,k,ğın|Where is the bus stop?|Где автобусная остановка?|A fixed pair: durak + ı, and k softens.|Устойчивая пара: durak + ı, k смягчается.
Ali'nin ev___ gidiyoruz.|ine,e,iye|We are going to Ali's house.|Мы идём домой к Али.|ev + i + n + e.|ev + i + n + e.
Bu ___ çantası?|kimin,kim,kime|Whose bag is this?|Чья это сумка?|Whose = kimin.|Чей = kimin.`
});

DAY({
n: 14, test: 1, title: ["Week 2 review and adjectives", "Повторение 2-й недели и прилагательные"],
goal: ["Fix all the cases in your memory and compare things.", "Закрепить все падежи и научиться сравнивать."],
words: `
iyi|good|хороший, хорошо|yaxşı
kötü|bad|плохой, плохо|pis
güzel|beautiful, nice|красивый, хороший|gözəl
eski|old (things)|старый (о вещах)|köhnə
yaşlı|old (people)|старый, пожилой (о людях)|qoca, yaşlı
genç|young|молодой|gənc
uzun|long, tall|длинный, высокий|uzun
kısa|short|короткий|qısa
kolay|easy|лёгкий, легко|asan
zor|difficult|трудный, трудно|çətin
temiz|clean|чистый|təmiz
daha|more|более, ещё|daha`,
grammar: [
{h: ["All the cases on one page", "Все падежи на одной странице"],
p: ["You now know all six cases. Learn this table by heart: the questions on the left lead you to the right ending.",
"Теперь вы знаете все шесть падежей. Выучите таблицу наизусть: вопрос слева подсказывает нужное окончание."],
t: `Question~Вопрос|Ending~Окончание|ev|araba|kitap
what? who?~что? кто?|—|ev|araba|kitap
the … (object)~кого? что?|-(y)I|evi|arabayı|kitabı
to where? to whom?~куда? кому?|-(y)A|eve|arabaya|kitaba
where?~где?|-DA|evde|arabada|kitapta
from where?~откуда?|-DAn|evden|arabadan|kitaptan
whose?~чей?|-(n)In|evin|arabanın|kitabın`},
{h: ["Comparing: daha, en, gibi, kadar", "Сравнение: daha, en, gibi, kadar"],
p: ["**daha** = more, **en** = most. \"Than\" is the ending **-dAn**: Bakü Gence'**den** büyük. **gibi** = like, **kadar** = as … as.",
"**daha** = более, **en** = самый. «Чем» передаётся окончанием **-dAn**: Bakü Gence'**den** büyük. **gibi** = как, похоже на, **kadar** = такой же … как."],
ex: `Bu ev daha büyük.|This house is bigger.|Этот дом больше.
Ali benden uzun.|Ali is taller than me.|Али выше меня.
En güzel şehir hangisi?|Which is the most beautiful city?|Какой город самый красивый?
Senin gibi bir arkadaş yok.|There is no friend like you.|Нет такого друга, как ты.
Türkçe Rusça kadar zor değil.|Turkish is not as difficult as Russian.|Турецкий не такой трудный, как русский.`}],
dialog: {t: ["Looking for a flat", "Ищем квартиру"], l: `
A|Bu daire nasıl?|How is this flat?|Как вам эта квартира?
B|Güzel ama küçük. Daha büyük bir daire var mı?|Nice but small. Is there a bigger one?|Красивая, но маленькая. Есть побольше?
A|Var, ama daha pahalı.|There is, but it's more expensive.|Есть, но она дороже.
B|Okula yakın mı?|Is it near the school?|Она близко к школе?
A|Evet, okulun yanında.|Yes, it's next to the school.|Да, рядом со школой.
B|Çok iyi. Onu görmek istiyorum.|Very good. I want to see it.|Отлично. Хочу её посмотреть.`},
az: ["**pis** means \"bad\" in Azerbaijani, but \"dirty\" in Turkish. Good is **yaxşı**, easy is **asan**, difficult is **çətin**. \"Most\" is **ən**: ən yaxşı = the best. \"Than\" is **-dan/-dən** as in Turkish.",
"**pis** в азербайджанском «плохой», а в турецком «грязный». Хороший **yaxşı**, лёгкий **asan**, трудный **çətin**. «Самый» это **ən**: ən yaxşı = самый лучший. «Чем» это **-dan/-dən**, как в турецком."],
quiz: `
Ali ben___ uzun.|den,de,i|Ali is taller than me.|Али выше меня.|"Than" is -dAn.|«Чем» это -dAn.
Bu dünyanın ___ büyük şehri.|en,daha,çok|This is the biggest city in the world.|Это самый большой город в мире.|en = the most.|en = самый.
Kitab___ nereye koyuyorsun?|ı,a,ta|Where are you putting the book?|Куда ты кладёшь книгу?|A definite object takes -(y)I.|Определённый объект получает -(y)I.
Annem___ telefonu yeni.|in,e,den|My mother's phone is new.|Телефон моей мамы новый.|Owner = -(n)In.|Владелец = -(n)In.
Senin ___ çalışıyorum.|gibi,en,daha|I work like you.|Я работаю, как ты.|gibi = like.|gibi = как.
Çocuklar bahçe___ oynuyor.|de,ye,den|The children are playing in the garden.|Дети играют в саду.|Where? -DA.|Где? -DA.`
});
