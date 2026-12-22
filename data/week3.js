DAY({
n: 15, title: ["Past tense: I did", "Прошедшее время: я сделал"],
goal: ["Talk about what happened yesterday with -di.", "Рассказывать, что было вчера, с помощью -di."],
words: `
almak|to take, to buy|брать, покупать|almaq
vermek|to give|давать|vermək
görmek|to see|видеть|görmək
bakmak|to look|смотреть|baxmaq
bulmak|to find|находить|tapmaq
aramak|to look for, to phone|искать, звонить|axtarmaq, zəng etmək
açmak|to open|открывать|açmaq
kapatmak|to close, to turn off|закрывать, выключать|bağlamaq, söndürmək
satmak|to sell|продавать|satmaq
sormak|to ask|спрашивать|soruşmaq
söylemek|to say, to tell|говорить, сказать|demək, söyləmək
unutmak|to forget|забывать|unutmaq
geçen hafta|last week|на прошлой неделе|keçən həftə
bitirmek|to finish|заканчивать|bitirmək, qurtarmaq
tatil|holiday|отпуск, каникулы|tətil
mektup|letter|письмо|məktub`,
grammar: [
{h: ["Past: stem + DI + person", "Прошедшее: основа + DI + лицо"],
p: ["Use **-DI** for things that happened and that you know about directly. It follows I-type harmony (dı, di, du, dü), and after **f s t k ç ş h p** it becomes **tı, ti, tu, tü**. The personal endings are short: **-m, -n, —, -k, -nIz, -lAr**.",
"**-DI** говорит о том, что произошло и что вы знаете сами. Гармония типа I (dı, di, du, dü), а после **f s t k ç ş h p** получается **tı, ti, tu, tü**. Личные окончания короткие: **-m, -n, —, -k, -nIz, -lAr**. Рода нет: «он сделал» и «она сделала» одинаковы."],
t: `Person~Лицо|gelmek|almak|görmek|yapmak
ben|geldim|aldım|gördüm|yaptım
sen|geldin|aldın|gördün|yaptın
o|geldi|aldı|gördü|yaptı
biz|geldik|aldık|gördük|yaptık
siz|geldiniz|aldınız|gördünüz|yaptınız
onlar|geldiler|aldılar|gördüler|yaptılar`,
ex: `Dün markete gittim.|Yesterday I went to the supermarket.|Вчера я ходил в супермаркет.
Yeni bir telefon aldık.|We bought a new phone.|Мы купили новый телефон.
Annem beni aradı.|My mother phoned me.|Мама мне позвонила.
Anahtarı unuttum.|I forgot the key.|Я забыл ключ.
Anladım.|I understood. / Got it.|Понял.`},
{h: ["\"We\" ends in -k", "«Мы» кончается на -k"],
p: ["In the present, \"we\" is **-uz** (geliyoruz). In the past it is **-k** (geldi**k**). Mixing them up is the most common mistake, so say the pairs aloud: geliyoruz, geldik; yapıyoruz, yaptık.",
"В настоящем «мы» это **-uz** (geliyoruz), а в прошедшем **-k** (geldi**k**). Это самая частая ошибка, поэтому повторите пары вслух: geliyoruz, geldik; yapıyoruz, yaptık."],
ex: `Geçen hafta Bakü'ye geldik.|We came to Baku last week.|На прошлой неделе мы приехали в Баку.
Çok yürüdük ve yorulduk.|We walked a lot and got tired.|Мы много ходили и устали.`}],
dialog: {t: ["What did you do yesterday?", "Что ты делал вчера?"], l: `
A|Dün ne yaptın?|What did you do yesterday?|Что ты делал вчера?
B|Arkadaşımla buluştum. Kahve içtik.|I met my friend. We had coffee.|Встретился с другом. Мы пили кофе.
A|Nereye gittiniz?|Where did you go?|Куда вы ходили?
B|Yeni bir kafeye gittik. Sen ne yaptın?|We went to a new café. What did you do?|В новое кафе. А ты что делал?
A|Ben evde kaldım, film izledim.|I stayed at home and watched a film.|Я остался дома, смотрел фильм.`},
az: ["Good news: the past tense is the same, and it never becomes -tı: Turkish yap**tı**m, Azerbaijani et**di**m. Trap: to find is **tapmaq** in Azerbaijani, but Turkish **tapmak** means \"to worship\". To look for is **axtarmaq**.",
"Хорошая новость: прошедшее время такое же, только -tı не бывает: турецкое yap**tı**m, азербайджанское et**di**m. Ловушка: «находить» это **tapmaq**, а в турецком **tapmak** значит «поклоняться». «Искать» это **axtarmaq**."],
quiz: `
Dün okula git___.|tim,dim,tım|Yesterday I went to school.|Вчера я ходил в школу.|After t: -ti. i follows i.|После t: -ti. После i идёт i.
Biz film izle___.|dik,diyiz,dim|We watched a film.|Мы смотрели фильм.|"We" in the past is -k.|«Мы» в прошедшем это -k.
Sen ne al___?|dın,dun,din|What did you buy?|Что ты купил?|a gives ı.|a даёт ı.
O kapıyı aç___.|tı,dı,ti|He opened the door.|Он открыл дверь.|ç is hard, so t; a gives ı.|ç глухая, поэтому t; a даёт ı.
Siz beni gör___.|dünüz,dunuz,diniz|You saw me.|Вы меня видели.|ö gives ü everywhere.|ö везде даёт ü.
Onlar unut___.|tular,dular,tuler|They forgot.|Они забыли.|After t: -tu, then -lar.|После t: -tu, затем -lar.`
});

DAY({
n: 16, title: ["Past: I didn't, did you? I was", "Прошедшее: не делал, делал ли? был"],
goal: ["Make negatives and questions in the past, and say \"was\".", "Строить отрицания и вопросы в прошедшем и говорить «был»."],
words: `
geç|late|поздно|gec
erken|early|рано|tez, erkən
önce|before, ago, first|до, назад, сначала|əvvəl, qabaq
hava|weather, air|погода, воздух|hava
sıcak|hot|горячий, жарко|isti
soğuk|cold|холодный, холодно|soyuq
yağmur|rain|дождь|yağış
kar|snow|снег|qar
rüzgâr|wind|ветер|külək
güneş|sun|солнце|günəş
bulut|cloud|облако|bulud
sınav|exam|экзамен|imtahan
ders|lesson|урок|dərs
kimse|nobody, anybody|никто, кто-нибудь|heç kim
hiçbir şey|nothing|ничего|heç nə
kalmak|to stay|оставаться|qalmaq`,
grammar: [
{h: ["Negative and question", "Отрицание и вопрос"],
p: ["Negative: **-mA-** before -DI: gel**me**dim. After -ma/-me the ending is always -dı or -di. Question: **mI** goes **after** the whole verb and takes no ending: Geldin **mi?** This is different from the present (Geliyor musun?).",
"Отрицание: **-mA-** перед -DI: gel**me**dim. После -ma/-me всегда -dı или -di. Вопрос: **mI** стоит **после** всего глагола и окончаний не принимает: Geldin **mi?** Это отличается от настоящего (Geliyor musun?)."],
t: `Yes~Да|No~Нет|Question~Вопрос
geldim|gelmedim|geldim mi?
aldın|almadın|aldın mı?
gördü|görmedi|gördü mü?
yaptık|yapmadık|yaptık mı?
okudunuz|okumadınız|okudunuz mu?`,
ex: `Dün çalışmadım.|I didn't work yesterday.|Вчера я не работал.
Onu gördün mü?|Did you see him?|Ты его видел?
Kimse gelmedi.|Nobody came.|Никто не пришёл.
Hiçbir şey anlamadık.|We didn't understand anything.|Мы ничего не поняли.`},
{h: ["I was: -(y)DI on nouns", "Я был: -(y)DI у имён"],
p: ["Add **-(y)DI** to a noun, adjective, place, **var**, **yok** or **değil**. The same short endings follow: yorgun**dum**, evde**ydim**, hasta**ydı**.",
"Добавьте **-(y)DI** к существительному, прилагательному, месту, к **var**, **yok** или **değil**. Окончания те же короткие: yorgun**dum**, evde**ydim**, hasta**ydı**."],
t: `Now~Сейчас|Then~Тогда
yorgunum|yorgundum
evdeyim|evdeydim
hastasın|hastaydın
var|vardı
yok|yoktu
değilim|değildim`,
ex: `Dün hava çok soğuktu.|It was very cold yesterday.|Вчера было очень холодно.
Neredeydin?|Where were you?|Где ты был?
Evde değildim.|I wasn't at home.|Меня не было дома.
Param yoktu.|I had no money.|У меня не было денег.
Çocukken mutluydum.|I was happy as a child.|В детстве я был счастлив.`}],
dialog: {t: ["You weren't there", "Тебя не было"], l: `
A|Dün neden derse gelmedin?|Why didn't you come to class yesterday?|Почему ты вчера не пришёл на урок?
B|Hastaydım, evde kaldım.|I was ill, I stayed at home.|Я болел, остался дома.
A|Geçmiş olsun! Doktora gittin mi?|Get well soon! Did you go to the doctor?|Выздоравливай! Ты ходил к врачу?
B|Hayır, gitmedim. Çok uyudum. Ders nasıldı?|No, I didn't. I slept a lot. How was the lesson?|Нет, не ходил. Много спал. Как прошёл урок?
A|Zordu ama güzeldi.|It was hard but good.|Трудно, но интересно.`},
az: ["\"I was\" is **idim** in Azerbaijani, usually written as a separate word: xəstə **idim** = hasta**ydım**. Rain is **yağış**, wind is **külək** (Baku is famous for it) and hot is **isti**.",
"«Я был» по-азербайджански **idim**, обычно отдельным словом: xəstə **idim** = hasta**ydım**. Дождь это **yağış**, ветер **külək** (Баку им славится), жарко **isti**."],
quiz: `
Ben seni gör___.|medim,madım,müdüm|I didn't see you.|Я тебя не видел.|-mA after ö is -me, then -di.|-mA после ö это -me, затем -di.
Yemek yedin ___?|mi,mı,misin|Did you eat?|Ты поел?|In the past the particle stays bare: mi.|В прошедшем частица без окончания: mi.
Dün hava sıcak___.|tı,dı,tu|It was hot yesterday.|Вчера было жарко.|k is hard, so t; a gives ı.|k глухая, поэтому t; a даёт ı.
Biz evde___.|ydik,dik,yiz|We were at home.|Мы были дома.|After a vowel: y + di + k.|После гласной: y + di + k.
Evde kimse ___.|yoktu,vardı,yokdu|There was nobody at home.|Дома никого не было.|kimse needs a negative; after k use -tu.|kimse требует отрицания; после k это -tu.
Doktora git___ mi?|tin,din,ti|Did you go to the doctor?|Ты ходил к врачу?|You = -n, and after t comes t.|Ты = -n, после t идёт t.`
});

DAY({
n: 17, title: ["Time, days and months", "Время, дни и месяцы"],
goal: ["Tell the time and make appointments.", "Говорить, который час, и назначать встречи."],
words: `
saat|clock, hour, o'clock|час, часы|saat
dakika|minute|минута|dəqiqə
gün|day|день|gün
hafta|week|неделя|həftə
ay|month, moon|месяц, луна|ay
yıl|year|год|il
pazartesi|Monday|понедельник|bazar ertəsi
salı|Tuesday|вторник|çərşənbə axşamı
çarşamba|Wednesday|среда|çərşənbə
perşembe|Thursday|четверг|cümə axşamı
cuma|Friday|пятница|cümə
cumartesi|Saturday|суббота|şənbə
pazar|Sunday|воскресенье|bazar
buçuk|half (past)|половина (с числом)|yarım
çeyrek|quarter|четверть|on beş dəqiqə
randevu|appointment|встреча, запись|görüş`,
grammar: [
{h: ["What time is it?", "Который час?"],
p: ["**Saat kaç?** Full hours: **Saat üç.** Half: **üç buçuk** = 3:30 (three and a half). For minutes, **geçiyor** = past and **var** = to. The hour takes -(y)I with geçiyor and -(y)A with var.",
"**Saat kaç?** Ровно: **Saat üç.** Половина: **üç buçuk** = 3:30. Внимание: в русском это «половина **четвёртого**», а в турецком «**три** с половиной». С минутами: **geçiyor** = прошло, **var** = осталось. С geçiyor час получает -(y)I, с var получает -(y)A."],
t: `Time~Время|Turkish~По-турецки
3:00|saat üç
3:30|üç buçuk
3:10|üçü on geçiyor
3:15|üçü çeyrek geçiyor
2:50|üçe on var
2:45|üçe çeyrek var
12:30|yarım`,
ex: `Saat kaç?|What time is it?|Который час?
Saat beş buçuk.|It's half past five.|Половина шестого.
Saat sekize on var.|It's ten to eight.|Без десяти восемь.`},
{h: ["At what time? On what day?", "Во сколько? В какой день?"],
p: ["At a time: **-DA**: saat üç**te**. On a day: **günü** or nothing: **pazartesi günü**. In a month or year: **ocakta**, **2026'da**. From … to …: **dokuzdan altıya kadar**.",
"Во сколько: **-DA**: saat üç**te**. В какой день: **günü** или без ничего: **pazartesi günü**. В месяце, в году: **ocakta**, **2026'da**. С … до …: **dokuzdan altıya kadar**."],
ex: `Saat kaçta geliyorsun?|What time are you coming?|Во сколько ты придёшь?
Cuma günü saat ikide.|On Friday at two o'clock.|В пятницу в два часа.
Dokuzdan altıya kadar çalışıyorum.|I work from nine to six.|Я работаю с девяти до шести.
İki gün önce geldim.|I came two days ago.|Я приехал два дня назад.`},
{h: ["The months", "Месяцы"],
p: ["Say them aloud twice. **ekim** also means \"sowing\", and **ocak** also means \"cooker\".",
"Прочитайте вслух два раза. **ekim** ещё значит «посев», а **ocak** «плита»."],
t: `1–3|4–6|7–9|10–12
ocak|nisan|temmuz|ekim
şubat|mayıs|ağustos|kasım
mart|haziran|eylül|aralık`,
ex: `Doğum günüm mayısta.|My birthday is in May.|Мой день рождения в мае.`}],
dialog: {t: ["Making an appointment", "Запись на приём"], l: `
A|İyi günler, randevu almak istiyorum.|Good day, I'd like to make an appointment.|Добрый день, я хочу записаться.
B|Tabii. Hangi gün?|Of course. Which day?|Конечно. На какой день?
A|Çarşamba günü olur mu?|Is Wednesday OK?|В среду можно?
B|Çarşamba dolu. Perşembe saat on buçukta?|Wednesday is full. Thursday at half past ten?|В среду всё занято. В четверг в половине одиннадцатого?
A|Çok iyi, teşekkürler.|Very good, thank you.|Отлично, спасибо.
B|Görüşmek üzere.|See you then.|До встречи.`},
az: ["The days are different, so learn them as separate words. **çərşənbə axşamı** is **Tuesday** and **cümə axşamı** is **Thursday** (literally \"the evening before\"). Months come from Russian: **yanvar, fevral, mart, aprel**. \"Half past\" is **yarım**: üç yarım.",
"Дни недели другие, учите их отдельно. **çərşənbə axşamı** это **вторник**, **cümə axşamı** это **четверг** (буквально «канун»). Месяцы почти как в русском: **yanvar, fevral, mart, aprel**. «С половиной» это **yarım**: üç yarım."],
quiz: `
7:30 = yedi ___|buçuk,yarım,çeyrek|half past seven|половина восьмого|Number + buçuk. yarım alone is only 12:30.|Число + buçuk. Просто yarım это только 12:30.
4:05 = dörd___ beş geçiyor|ü,e,de|five past four|пять минут пятого|geçiyor needs -(y)I: dördü.|geçiyor требует -(y)I: dördü.
8:50 = dokuz___ on var|a,u,da|ten to nine|без десяти девять|var needs -(y)A: dokuza.|var требует -(y)A: dokuza.
Ders saat üç___ başlıyor.|te,e,ü|The lesson starts at three.|Урок начинается в три.|At a time = -DA; ç is hard: -te.|Во сколько = -DA; ç глухая: -te.
Salıdan sonra ___ geliyor.|çarşamba,perşembe,pazartesi|After Tuesday comes Wednesday.|После вторника идёт среда.|Pazartesi, salı, çarşamba.|Pazartesi, salı, çarşamba.
Sekiz___ beşe kadar çalışıyor.|den,de,e|He works from eight to five.|Он работает с восьми до пяти.|From = -dAn.|С, от = -dAn.`
});

DAY({
n: 18, title: ["Future: I will", "Будущее время: я сделаю"],
goal: ["Talk about plans with -ecek and -acak.", "Говорить о планах с помощью -ecek и -acak."],
words: `
gelecek|future, next|будущее, следующий|gələcək
haftaya|next week|через неделю, на следующей неделе|gələn həftə
taşınmak|to move (house)|переезжать|köçmək
gezmek|to travel around, to stroll|гулять, путешествовать|gəzmək
ödemek|to pay|платить|ödəmək
göstermek|to show|показывать|göstərmək
yardım etmek|to help|помогать|kömək etmək
götürmek|to take (somebody somewhere)|отвозить, относить|aparmaq
getirmek|to bring|приносить, привозить|gətirmək
düşünmek|to think|думать|düşünmək, fikirləşmək
belki|maybe|может быть|bəlkə
mutlaka|definitely, certainly|обязательно|mütləq
deniz|sea|море|dəniz
uçak|plane|самолёт|təyyarə
otel|hotel|гостиница|otel, mehmanxana
bavul|suitcase|чемодан|çamadan`,
grammar: [
{h: ["Future: stem + (y)AcAK + person", "Будущее: основа + (y)AcAK + лицо"],
p: ["Type A harmony: **-ecek** or **-acak**. After a vowel add y: oku**y**acak. Before a vowel the last k softens to **ğ**, which happens with ben and biz: gelece**ğ**im, gelece**ğ**iz.",
"Гармония типа A: **-ecek** или **-acak**. После гласной вставляется y: oku**y**acak. Перед гласной последняя k становится **ğ**, это бывает в формах «я» и «мы»: gelece**ğ**im, gelece**ğ**iz."],
t: `Person~Лицо|gelmek|yapmak|okumak
ben|geleceğim|yapacağım|okuyacağım
sen|geleceksin|yapacaksın|okuyacaksın
o|gelecek|yapacak|okuyacak
biz|geleceğiz|yapacağız|okuyacağız
siz|geleceksiniz|yapacaksınız|okuyacaksınız
onlar|gelecekler|yapacaklar|okuyacaklar`,
ex: `Yarın sana yardım edeceğim.|I will help you tomorrow.|Завтра я тебе помогу.
Haftaya Bakü'ye gideceğiz.|Next week we will go to Baku.|На следующей неделе мы поедем в Баку.
Ne yapacaksın?|What will you do?|Что ты будешь делать?`},
{h: ["Negative and question", "Отрицание и вопрос"],
p: ["Negative: **-mAyAcAK**: gel**meye**ceğim. Question: **mI** with the personal ending, as in the present: Gelecek **misin?** Yapacak **mısınız?**",
"Отрицание: **-mAyAcAK**: gel**meye**ceğim. Вопрос: **mI** с личным окончанием, как в настоящем: Gelecek **misin?** Yapacak **mısınız?**"],
t: `Yes~Да|No~Нет|Question~Вопрос
geleceğim|gelmeyeceğim|gelecek miyim?
yapacaksın|yapmayacaksın|yapacak mısın?
okuyacak|okumayacak|okuyacak mı?`,
ex: `Bugün yağmur yağmayacak.|It will not rain today.|Сегодня дождя не будет.
Bizimle gelecek misiniz?|Will you come with us?|Вы пойдёте с нами?
Bunu unutmayacağım.|I won't forget this.|Я этого не забуду.`},
{h: ["How people really say it", "Как это звучит на самом деле"],
p: ["In fast speech **geleceğim** sounds like \"gelicem\" and **yapacağım** like \"yapıcam\". Write the full form, but recognise the short one. Special stems: **gidecek**, **edecek**, **yiyecek**, **diyecek**.",
"В быстрой речи **geleceğim** звучит как «gelicem», а **yapacağım** как «yapıcam». Пишите полностью, но узнавайте короткую форму. Особые основы: **gidecek**, **edecek**, **yiyecek**, **diyecek**."],
ex: `Akşam balık yiyeceğiz.|We will eat fish this evening.|Вечером мы будем есть рыбу.
Hesabı ben ödeyeceğim.|I will pay the bill.|Счёт оплачу я.`}],
dialog: {t: ["Holiday plans", "Планы на отпуск"], l: `
A|Yazın ne yapacaksınız?|What will you do in the summer?|Что вы будете делать летом?
B|Türkiye'ye gideceğiz.|We will go to Turkey.|Поедем в Турцию.
A|Ne güzel! Otelde mi kalacaksınız?|How nice! Will you stay in a hotel?|Как здорово! Будете жить в гостинице?
B|Hayır, arkadaşımızın evinde kalacağız.|No, we'll stay at our friend's house.|Нет, остановимся у друга.
A|Denize girecek misiniz?|Will you swim in the sea?|Будете купаться в море?
B|Tabii ki! Her gün yüzeceğiz.|Of course! We'll swim every day.|Конечно! Будем плавать каждый день.`},
az: ["The same tense exists: **gələcəyəm** = geleceğim. The k becomes **y** instead of ğ, and after a-vowels it is **ğ**: yaz**acağ**am. A plane is **təyyarə**, to take somewhere is **aparmaq**. In Azerbaijani, **götürmək** means \"to pick up\".",
"Есть такое же время: **gələcəyəm** = geleceğim. Вместо ğ здесь **y**, а после a остаётся **ğ**: yaz**acağ**am. Самолёт **təyyarə**, отвезти **aparmaq**. В азербайджанском **götürmək** значит «взять, поднять»."],
quiz: `
Yarın seni ara___.|yacağım,yeceğim,acağım|I will call you tomorrow.|Я позвоню тебе завтра.|ara- ends in a vowel, so y; a gives a.|ara- кончается на гласную, поэтому y; a даёт a.
Biz Türkçe öğrene___.|ceğiz,cekiz,cağız|We will learn Turkish.|Мы выучим турецкий.|k softens to ğ before -iz.|k смягчается в ğ перед -iz.
Sen gel___ misin?|ecek,eceksin,acak|Will you come?|Ты придёшь?|In a question the ending is on mi, not on the verb.|В вопросе окончание на mi, а не на глаголе.
O bugün gel___.|meyecek,mecek,mayacak|He will not come today.|Он сегодня не придёт.|-me + y + ecek.|-me + y + ecek.
Eve gi___.|deceğim,teceğim,dacağım|I will go home.|Я пойду домой.|git- becomes gid-.|git- становится gid-.
Siz ne y___?|iyeceksiniz,eyeceksiniz,ececeksiniz|What will you eat?|Что вы будете есть?|ye- becomes yi- : yiyeceksiniz.|ye- становится yi-: yiyeceksiniz.`
});

DAY({
n: 19, title: ["The aorist: habits, offers, promises", "Аорист: привычки, предложения, обещания"],
goal: ["Use -r for general facts, polite requests and offers.", "Использовать -r для привычек, вежливых просьб и предложений."],
words: `
her gün|every day|каждый день|hər gün
sık sık|often|часто|tez-tez
oturmak|to sit, to live (somewhere)|сидеть, жить (где-то)|oturmaq, yaşamaq
pişirmek|to cook|готовить|bişirmək
yıkamak|to wash|мыть, стирать|yumaq
temizlemek|to clean|убирать, чистить|təmizləmək
kullanmak|to use|использовать|istifadə etmək
araba kullanmak|to drive a car|водить машину|maşın sürmək
girmek|to enter|входить|girmək
koymak|to put|класть, ставить|qoymaq
geçmek|to pass|проходить, передавать|keçmək
oynamak|to play|играть|oynamaq
gülmek|to laugh|смеяться|gülmək
ağlamak|to cry|плакать|ağlamaq
elbette|of course|конечно|əlbəttə
memnun|pleased, glad|довольный, рад|məmnun, razı`,
grammar: [
{h: ["What it is for", "Для чего это время"],
p: ["**-iyor** is for now. The aorist **-r** is for what is **generally** true, for **offers and requests**, and for **promises**. Çay iç**iyor** musun? = Are you drinking tea now? Çay iç**er** misin? = Would you like some tea?",
"**-iyor** это «сейчас». Аорист **-r** нужен для того, что верно **вообще**, для **предложений и просьб** и для **обещаний**. Çay iç**iyor** musun? = Ты сейчас пьёшь чай? Çay iç**er** misin? = Будешь чай?"]},
{h: ["How to build it", "Как его построить"],
p: ["1. Stem ends in a vowel: **-r** (oku**r**). 2. Stem has several syllables: **-Ir** (çalış**ır**). 3. One syllable: **-Ar** (yap**ar**). 4. Thirteen common one-syllable verbs break rule 3 and take **-Ir**. Learn them: **al, bil, bul, dur, gel, gör, kal, ol, öl, san, var, ver, vur**.",
"1. Основа на гласную: **-r** (oku**r**). 2. В основе несколько слогов: **-Ir** (çalış**ır**). 3. Один слог: **-Ar** (yap**ar**). 4. Тринадцать частых глаголов нарушают правило 3 и получают **-Ir**. Их нужно выучить: **al, bil, bul, dur, gel, gör, kal, ol, öl, san, var, ver, vur**."],
t: `Person~Лицо|okumak|yapmak|gelmek|çalışmak
ben|okurum|yaparım|gelirim|çalışırım
sen|okursun|yaparsın|gelirsin|çalışırsın
o|okur|yapar|gelir|çalışır
biz|okuruz|yaparız|geliriz|çalışırız
siz|okursunuz|yaparsınız|gelirsiniz|çalışırsınız
onlar|okurlar|yaparlar|gelirler|çalışırlar`,
ex: `Her sabah çay içerim.|I drink tea every morning.|Каждое утро я пью чай.
Güneş doğudan doğar.|The sun rises in the east.|Солнце встаёт на востоке.
Ben sana yardım ederim.|I'll help you.|Я тебе помогу.`},
{h: ["Polite requests and offers", "Вежливые просьбы и предложения"],
p: ["The question form of the aorist is the polite way to ask. **… misiniz?** with a verb means \"would you …?\".",
"Вопрос в аористе это вежливая просьба. Глагол с **… misiniz?** значит «не могли бы вы…?», «не хотите ли…?»."],
ex: `Kahve içer misiniz?|Would you like some coffee?|Хотите кофе?
Kapıyı açar mısın?|Would you open the door?|Откроешь дверь?
Bana yardım eder misiniz?|Would you help me?|Вы мне поможете?
Tuzu verir misin?|Would you pass the salt?|Передашь соль?
Tekrar söyler misiniz?|Would you say it again?|Повторите, пожалуйста?`}],
dialog: {t: ["A guest at home", "Гость в доме"], l: `
A|Buyurun, oturun. Ne içersiniz?|Please, sit down. What would you like to drink?|Прошу, садитесь. Что будете пить?
B|Bir çay alırım, teşekkürler.|I'll have a tea, thanks.|Я выпью чаю, спасибо.
A|Şeker ister misiniz?|Would you like sugar?|Хотите сахар?
B|Hayır, çayı şekersiz içerim.|No, I drink tea without sugar.|Нет, я пью чай без сахара.
A|Kek de var. Yer misiniz?|There's cake too. Will you have some?|Есть и кекс. Будете?
B|Çok naziksiniz. Biraz alırım.|You're very kind. I'll take a little.|Вы очень любезны. Возьму немного.`},
az: ["Watch out, this is a real trap: Azerbaijani **gəlirəm** looks like Turkish **gelirim**, but it means \"I'm coming **now**\" (= geliyorum). The Azerbaijani aorist has **a/ə**: **gələrəm** = I may come, I'd come. So match Azerbaijani -ir with Turkish -iyor.",
"Осторожно, настоящая ловушка: азербайджанское **gəlirəm** похоже на турецкое **gelirim**, но значит «я иду **сейчас**» (= geliyorum). Азербайджанский аорист с **a/ə**: **gələrəm** = приду, пожалуй. Поэтому азербайджанское -ir это турецкое -iyor."],
quiz: `
Ben her gün kitap oku___.|rum,yorum,rım|I read books every day (habit).|Я каждый день читаю книги (привычка).|Stem in a vowel: only -r; u gives u.|Основа на гласную: только -r; u даёт u.
O çok güzel yemek yap___.|ar,ır,er|She cooks very well.|Она очень вкусно готовит.|One syllable, not on the list: -ar.|Один слог, не из списка: -ar.
Biz her yaz buraya gel___.|iriz,eriz,ırız|We come here every summer.|Мы приезжаем сюда каждое лето.|gel is on the list of 13: -ir.|gel из списка 13 глаголов: -ir.
Çay iç___ misiniz?|er,iyor,ir|Would you like some tea?|Хотите чаю?|An offer uses the aorist: içer.|Предложение: аорист, içer.
Bana bir bardak su ver___ misin?|ir,er,iyor|Would you give me a glass of water?|Дашь мне стакан воды?|ver is on the list of 13: -ir.|ver из списка 13 глаголов: -ir.
Annem çok çalış___.|ır,ar,ur|My mother works a lot.|Моя мама много работает.|Two syllables: -Ir.|Два слога: -Ir.`
});

DAY({
n: 20, title: ["Aorist: I don't, and which tense?", "Аорист: отрицание и выбор времени"],
goal: ["Form the negative -mez and choose between -iyor and -r.", "Строить отрицание -mez и выбирать между -iyor и -r."],
words: `
kıyafet|clothes|одежда|paltar, geyim
ayakkabı|shoes|обувь|ayaqqabı
gömlek|shirt|рубашка|köynək
pantolon|trousers|брюки|şalvar
elbise|dress|платье|don, paltar
mont|jacket, coat|куртка|gödəkçə
giymek|to put on, to wear|надевать, носить|geyinmək, geymək
denemek|to try, to try on|пробовать, примерять|yoxlamaq, sınamaq
beden|size (clothes)|размер (одежды)|ölçü, razmer
beğenmek|to like (something you see or try)|нравиться|bəyənmək
kırmızı|red|красный|qırmızı
mavi|blue|синий, голубой|mavi, göy
siyah|black|чёрный|qara
beyaz|white|белый|ağ
yeşil|green|зелёный|yaşıl
asla|never|ни за что, никогда|əsla, heç vaxt`,
grammar: [
{h: ["The negative is irregular", "Отрицание особое"],
p: ["This is the only tense with its own negative: **-mAz**. The **z** disappears for ben and biz: gel**mem**, gel**meyiz**. Learn the table as a rhyme.",
"Это единственное время с особым отрицанием: **-mAz**. В формах «я» и «мы» буквы **z** нет: gel**mem**, gel**meyiz**. Выучите таблицу как стишок."],
t: `Person~Лицо|gelmek|yapmak
ben|gelmem|yapmam
sen|gelmezsin|yapmazsın
o|gelmez|yapmaz
biz|gelmeyiz|yapmayız
siz|gelmezsiniz|yapmazsınız
onlar|gelmezler|yapmazlar`,
ex: `Ben et yemem.|I don't eat meat (ever).|Я не ем мясо (вообще).
O asla geç kalmaz.|He is never late.|Он никогда не опаздывает.
Fark etmez.|It doesn't matter.|Без разницы.
Olmaz.|That's not possible. / No way.|Нельзя. / Не пойдёт.`},
{h: ["-iyor or -r?", "-iyor или -r?"],
p: ["Ask yourself: is it happening now or in this period of life? Use **-iyor**. Is it a rule, a habit, an offer, a promise or a proverb? Use **-r**. In conversation people often use -iyor for habits too, so you will rarely be wrong with -iyor.",
"Спросите себя: это происходит сейчас или в этот период жизни? Тогда **-iyor**. Это правило, привычка, предложение, обещание, пословица? Тогда **-r**. В разговоре -iyor часто говорят и о привычках, поэтому с -iyor вы редко ошибётесь."],
t: `-iyor|-r
Çay içiyorum. (now)~Çay içiyorum. (сейчас)|Çay içerim. (in general)~Çay içerim. (вообще)
Gelmiyor. (isn't coming)~Gelmiyor. (не идёт)|Gelmez. (won't come)~Gelmez. (не придёт, не такой)
Ne yapıyorsun? (now)~Ne yapıyorsun? (сейчас)|Ne yaparsın? (what would you do)~Ne yaparsın? (что поделаешь)`,
ex: `Şimdi yemek pişiriyorum.|I am cooking now.|Я сейчас готовлю.
Annem çok güzel yemek pişirir.|My mother cooks very well.|Моя мама очень хорошо готовит.`},
{h: ["Buying clothes", "Покупка одежды"],
p: ["**Deneyebilir miyim?** = May I try it on? **Bana küçük geldi** = It's too small for me. **Bir beden büyük** = one size bigger.",
"**Deneyebilir miyim?** = Можно примерить? **Bana küçük geldi** = Мне мало. **Bir beden büyük** = на размер больше."],
ex: `Bunu deneyebilir miyim?|May I try this on?|Можно это примерить?
Bu gömleği çok beğendim.|I liked this shirt a lot.|Мне очень понравилась эта рубашка.
Bir beden büyüğü var mı?|Do you have one size bigger?|Есть на размер больше?`}],
dialog: {t: ["In a clothes shop", "В магазине одежды"], l: `
A|Hoş geldiniz, yardım edebilir miyim?|Welcome, can I help you?|Здравствуйте, могу я помочь?
B|Siyah bir mont arıyorum.|I'm looking for a black jacket.|Я ищу чёрную куртку.
A|Kaç beden giyiyorsunuz?|What size do you wear?|Какой размер вы носите?
B|Orta. Bunu deneyebilir miyim?|Medium. May I try this on?|Средний. Можно это примерить?
A|Tabii, buyurun. Nasıl oldu?|Of course, here you are. How is it?|Конечно, пожалуйста. Как вам?
B|Güzel ama biraz küçük. Büyüğü yok mu?|Nice but a bit small. Isn't there a bigger one?|Хорошая, но маловата. Побольше нет?
A|Maalesef kalmadı.|Unfortunately there are none left.|К сожалению, не осталось.`},
az: ["The negative is similar: gəl**məz** = gel**mez**, but \"I\" keeps an r: gəl**mərəm** = gel**mem**. **Olmaz** is the same and very useful. Black is **qara**, white is **ağ**, and **don** is a dress (in Turkish **don** means underpants!).",
"Отрицание похоже: gəl**məz** = gel**mez**, но в форме «я» есть r: gəl**mərəm** = gel**mem**. **Olmaz** одинаково и очень полезно. Чёрный **qara**, белый **ağ**, а **don** это платье (в турецком **don** это трусы!)."],
quiz: `
Ben kahve iç___.|mem,mezim,mizim|I don't drink coffee (in general).|Я не пью кофе (вообще).|"I" loses the z: içmem.|В форме «я» нет z: içmem.
Biz asla unut___.|mayız,mazız,mazlar|We never forget.|Мы никогда не забываем.|"We" is -mAyIz.|«Мы» это -mAyIz.
O yalan söyle___.|mez,maz,mem|He doesn't tell lies.|Он не врёт.|e gives -mez.|e даёт -mez.
Şimdi ne yap___?|ıyorsun,arsın,mazsın|What are you doing now?|Что ты сейчас делаешь?|şimdi = now, so -iyor.|şimdi = сейчас, поэтому -iyor.
Su yüz derecede kayna___.|r,yor,dı|Water boils at 100 degrees.|Вода кипит при ста градусах.|A general fact: aorist.|Общий факт: аорист.
Sen beni hiç dinle___.|mezsin,mazsın,mesin|You never listen to me.|Ты меня никогда не слушаешь.|"You" is -mAzsIn, e gives e.|«Ты» это -mAzsIn, e даёт e.`
});

DAY({
n: 21, test: 1, title: ["Week 3 review: with, for, about", "Повторение 3-й недели: с, для, о"],
goal: ["Mix four tenses freely and use ile, için, hakkında.", "Свободно выбирать из четырёх времён и употреблять ile, için, hakkında."],
words: `
ile|with, by (transport)|с, на (транспорте)|ilə
için|for, in order to|для, чтобы|üçün
hakkında|about|о, об|haqqında
birlikte|together|вместе|birlikdə, bir yerdə
yalnız|alone, only|один, только|tək, yalnız
insan|person, human|человек|insan, adam
kadın|woman|женщина|qadın
adam|man|мужчина|kişi
dünya|world|мир|dünya
hediye|gift|подарок|hədiyyə`,
grammar: [
{h: ["ile, için, hakkında", "ile, için, hakkında"],
p: ["These words come **after** the noun. **ile** usually joins it as **-(y)lA**: arkadaşım**la**, taksi**yle**. With pronouns use the -In form: ben**im** için, sen**in**le. The ending **-sIz** means \"without\": şeker**siz**.",
"Эти слова стоят **после** существительного. **ile** обычно пишется слитно как **-(y)lA**: arkadaşım**la**, taksi**yle**. Местоимения берут форму на -In: ben**im** için, sen**in**le. «Без» это окончание **-sIz**: şeker**siz**."],
ex: `Okula otobüsle gidiyorum.|I go to school by bus.|Я езжу в школу на автобусе.
Bu hediye senin için.|This gift is for you.|Этот подарок для тебя.
Seninle konuşmak istiyorum.|I want to talk with you.|Я хочу с тобой поговорить.
Azerbaycan hakkında bir kitap okudum.|I read a book about Azerbaijan.|Я прочитал книгу об Азербайджане.
Türkçe öğrenmek için çalışıyorum.|I'm studying in order to learn Turkish.|Я занимаюсь, чтобы выучить турецкий.`},
{h: ["Four tenses side by side", "Четыре времени рядом"],
p: ["Cover the right-hand columns and say each form yourself. Then check.",
"Закройте правые столбцы, назовите каждую форму сами и проверьте себя."],
t: `Tense~Время|Yes~Да|No~Нет|Question (you)~Вопрос (ты)
-(I)yor|geliyorum|gelmiyorum|Geliyor musun?
-DI|geldim|gelmedim|Geldin mi?
-(y)AcAK|geleceğim|gelmeyeceğim|Gelecek misin?
-Ir / -Ar|gelirim|gelmem|Gelir misin?`}],
dialog: {t: ["Three tenses in one talk", "Три времени в одном разговоре"], l: `
A|Dün annemle alışveriş yaptık.|Yesterday I went shopping with my mother.|Вчера мы с мамой ходили по магазинам.
B|Ne aldınız?|What did you buy?|Что вы купили?
A|Babam için bir hediye aldık. Yarın doğum günü.|We bought a gift for my father. Tomorrow is his birthday.|Купили подарок папе. Завтра у него день рождения.
B|Ne güzel! Parti yapacak mısınız?|How nice! Will you have a party?|Здорово! Будете праздновать?
A|Evet, sen de gelir misin?|Yes, would you come too?|Да, ты тоже придёшь?
B|Elbette gelirim!|Of course I'll come!|Конечно, приду!`},
az: ["**ilə, üçün, haqqında** are the same words. False friend: Azerbaijani **kişi** means \"man\", but Turkish **kişi** means \"person\" (iki kişi = two people). So the sign **Kişi** on a toilet door in Baku means \"Men\".",
"**ilə, üçün, haqqında** это те же слова. Ложный друг: азербайджанское **kişi** это «мужчина», а турецкое **kişi** это «человек» (iki kişi = два человека). Табличка **Kişi** на двери туалета в Баку значит «Мужской»."],
quiz: `
Taksi___ geldim.|yle,le,yla|I came by taxi.|Я приехал на такси.|Vowel: y; i gives e.|После гласной y; i даёт e.
Bu çay ___ için.|benim,ben,bana|This tea is for me.|Этот чай для меня.|Before için a pronoun takes the -im form.|Перед için местоимение в форме benim.
Dün onu gör___.|medim,müyorum,meyeceğim|I didn't see him yesterday.|Вчера я его не видел.|dün = yesterday, so -DI.|dün = вчера, поэтому -DI.
Yarın hava soğuk ol___.|acak,du,uyor|It will be cold tomorrow.|Завтра будет холодно.|yarın = tomorrow, so future.|yarın = завтра, поэтому будущее.
Şu an televizyon izli___.|yoruz,yeceğiz,dik|We are watching TV right now.|Мы сейчас смотрим телевизор.|şu an = right now.|şu an = прямо сейчас.
Kahveyi şeker___ içiyorum.|siz,li,le|I drink coffee without sugar.|Я пью кофе без сахара.|Without = -sIz. (-li means "with" as an ingredient.)|Без = -sIz. (-li значит «с» чем-то внутри.)`
});
