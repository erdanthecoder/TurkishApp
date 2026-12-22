/* Situations and short stories.
   c (choose a reply): day|c|situation EN|situation RU|what they say|right reply|reply EN|reply RU|wrong|wrong
   w (write your own): day|w|situation EN|situation RU|what they say|model / other models|first model EN|RU|key words
   Key words: all must appear, "~" separates alternatives, compared without Turkish dots and tails. */
window.TALKS = `
1|c|A neighbour greets you in the morning.|Сосед здоровается с вами утром.|Günaydın!|Günaydın!|Good morning!|Доброе утро!|İyi geceler!|Hoşça kal!
1|w|A friend asks how you are. Say you are fine and thank them.|Друг спрашивает, как дела. Скажите, что хорошо, и поблагодарите.|Nasılsın?|İyiyim, teşekkür ederim. / İyiyim, sağ ol.|I'm fine, thank you.|Хорошо, спасибо.|iyiyim,tesekkur~sag ol
2|c|Someone tells you their name. Be polite.|Человек назвал своё имя. Ответьте вежливо.|Benim adım Kemal.|Memnun oldum.|Nice to meet you.|Очень приятно.|Rica ederim.|Hoşça kal.
2|w|Someone introduces himself. Say your own name.|Человек представился. Назовите своё имя.|Merhaba, ben Ali.|Merhaba, benim adım Anna. / Merhaba, ben Anna.|Hello, my name is Anna.|Здравствуйте, меня зовут Анна.|adim~ben
3|c|A taxi driver asks where you are from.|Таксист спрашивает, откуда вы.|Nerelisiniz?|Bakülüyüm.|I'm from Baku.|Я из Баку.|Evet, evliyim.|Hazır değilim.
3|w|Someone asks if you are Turkish. Say no, you are not.|Вас спрашивают, турок ли вы. Скажите, что нет.|Siz Türk müsünüz?|Hayır, Türk değilim. / Hayır, değilim.|No, I'm not Turkish.|Нет, я не турок.|hayir~yok,degilim
4|c|A child points at your bag and asks.|Ребёнок показывает на вашу сумку и спрашивает.|Bu ne?|Bu bir çanta.|This is a bag.|Это сумка.|Bunlar çocuk.|Kapı büyük.
4|w|Someone holds up a key and asks what it is. Tell them.|Вам показывают ключ и спрашивают, что это. Ответьте.|Bu ne?|Bu bir anahtar. / Anahtar.|This is a key.|Это ключ.|anahtar
5|c|The seller tells you a price that is too high.|Продавец называет слишком высокую цену.|İki yüz lira.|Çok pahalı!|Very expensive!|Очень дорого!|Çok ucuz!|Üç kilo.
5|w|You are at the market. Ask for two kilos of apples, politely.|Вы на рынке. Вежливо попросите два кило яблок.|Buyurun!|İki kilo elma, lütfen. / İki kilo elma istiyorum.|Two kilos of apples, please.|Два кило яблок, пожалуйста.|iki,elma
6|c|A friend phones and asks where you are.|Друг звонит и спрашивает, где вы.|Neredesin?|Evdeyim.|I'm at home.|Я дома.|Ev var.|Uzak değil.
6|w|You need a pharmacy. Ask a passer-by if there is one here.|Вам нужна аптека. Спросите прохожего, есть ли она здесь.|Buyurun?|Affedersiniz, burada eczane var mı? / Yakında eczane var mı?|Excuse me, is there a pharmacy here?|Извините, здесь есть аптека?|eczane,var mi~nerede
7|c|Your host welcomes you at the door.|Хозяин встречает вас у двери.|Hoş geldiniz!|Hoş bulduk!|Thank you! (the fixed answer)|Спасибо! (обычный ответ)|Hoşça kalın!|İyi geceler!
7|w|Your host asks if you are hungry. Say no, and thank them.|Хозяйка спрашивает, голодны ли вы. Скажите, что нет, и поблагодарите.|Aç mısınız?|Hayır, aç değilim, teşekkür ederim. / Hayır, sağ olun.|No, I'm not hungry, thank you.|Нет, я не голоден, спасибо.|hayir~degilim,tesekkur~sag ol
8|c|A friend is waiting for you and phones.|Друг ждёт вас и звонит.|Neredesin? Seni bekliyorum!|Şimdi geliyorum!|I'm coming now!|Уже иду!|Kitap okuyor.|Çay içiyorlar.
8|w|A friend asks what you are doing. Say you are learning Turkish.|Друг спрашивает, что вы делаете. Скажите, что учите турецкий.|Ne yapıyorsun?|Türkçe öğreniyorum. / Türkçe çalışıyorum.|I'm learning Turkish.|Я учу турецкий.|turkce,yorum
9|c|An official speaks fast and you don't follow.|Чиновник говорит быстро, вы не поняли.|Beni anlıyor musunuz?|Hayır, anlamıyorum.|No, I don't understand.|Нет, я не понимаю.|Evet, çalışmıyorum.|Hayır, uyumuyorum.
9|w|A new neighbour asks if you work. Answer truthfully, yes or no.|Новый сосед спрашивает, работаете ли вы. Ответьте честно, да или нет.|Çalışıyor musunuz?|Evet, çalışıyorum. / Hayır, çalışmıyorum.|Yes, I work.|Да, работаю.|calisiyorum~calismiyorum
10|c|The waiter asks what you want.|Официант спрашивает, что вы хотите.|Ne istiyorsunuz?|Bir kahve istiyorum.|I want a coffee.|Я хочу кофе.|Kahveyi bekliyor.|Tuz yok.
10|w|You have finished eating. Ask the waiter for the bill.|Вы поели. Попросите у официанта счёт.|Buyurun?|Hesabı alabilir miyim? / Hesap, lütfen.|Can I have the bill?|Можно счёт?|hesap~hesabi
11|c|The driver asks where to go.|Водитель спрашивает, куда ехать.|Nereye gidiyorsunuz?|Havaalanına, lütfen.|To the airport, please.|В аэропорт, пожалуйста.|Havaalanında.|Havaalanından.
11|w|A neighbour meets you on the stairs and asks where you are going. You are going to the supermarket.|Сосед встречает вас на лестнице. Вы идёте в супермаркет. Ответьте.|Nereye gidiyorsun?|Markete gidiyorum. / Markete.|I'm going to the supermarket.|Я иду в супермаркет.|markete
12|c|A woman at school asks about your children.|Женщина в школе спрашивает о ваших детях.|Çocuğunuz var mı?|Evet, bir oğlum var.|Yes, I have a son.|Да, у меня есть сын.|Evet, on yaşında.|Hayır, evli değil.
12|w|Someone asks if you have a brother or sister. Answer about yourself.|Вас спрашивают, есть ли у вас брат или сестра. Ответьте о себе.|Kardeşin var mı?|Evet, bir kardeşim var. / Hayır, kardeşim yok.|Yes, I have a brother.|Да, у меня есть брат.|var~yok,kardes~evet~hayir~abla~agabey
13|c|Your husband or wife can't find the key.|Супруг не может найти ключ.|Anahtar nerede?|Çantanın içinde.|It's in the bag.|В сумке.|Çantanın rengi.|Benim çantam.
13|w|Someone looks for the phone. It is on the table. Tell them.|Кто-то ищет телефон. Он на столе. Скажите ему.|Telefonum nerede?|Masanın üstünde. / Telefonun masanın üstünde.|It's on the table.|На столе.|masa
14|c|A friend asks which flat you like more.|Друг спрашивает, какая квартира вам больше нравится.|Hangi daire daha güzel?|Bu daha güzel.|This one is nicer.|Эта лучше.|Ben daha gencim.|Yarın daha sıcak.
14|w|The shoes are too expensive. Ask if there are cheaper ones.|Обувь слишком дорогая. Спросите, есть ли подешевле.|Bu ayakkabı bin lira.|Daha ucuz var mı? / Çok pahalı. Daha ucuzu var mı?|Is there anything cheaper?|Есть что-нибудь дешевле?|daha,ucuz
15|c|A colleague asks about last night.|Коллега спрашивает про вчерашний вечер.|Dün akşam ne yaptın?|Film izledim.|I watched a film.|Смотрел фильм.|Film izliyor.|Film güzel.
15|w|A friend asks where you went yesterday. Answer: to the sea, or any other place.|Друг спрашивает, куда вы ходили вчера. Ответьте: на море или в другое место.|Dün nereye gittin?|Denize gittim. / Arkadaşıma gittim.|I went to the sea.|Я ездил на море.|gittim~gittik~evdeydim~kaldim
16|c|The teacher asks why you were not there.|Учитель спрашивает, почему вас не было.|Dün neden gelmedin?|Hastaydım.|I was ill.|Я болел.|Hastayım mı?|Hasta değil.
16|w|Someone asks if you saw Ali yesterday. You didn't. Say so.|Вас спрашивают, видели ли вы вчера Али. Вы не видели. Скажите это.|Dün Ali'yi gördün mü?|Hayır, görmedim. / Hayır, onu görmedim.|No, I didn't see him.|Нет, не видел.|gormedim
17|c|A stranger asks the time. It is 3:30.|Прохожий спрашивает время. Сейчас 3:30.|Saat kaç?|Üç buçuk.|Half past three.|Половина четвёртого.|Üç gün.|Saat üçte.
17|w|The clinic asks what time suits you. Say you will take ten o'clock.|В клинике спрашивают, какое время вам удобно. Скажите, что в десять.|Saat kaçta gelmek istiyorsunuz?|Saat onda. / Saat onda gelmek istiyorum.|At ten o'clock.|В десять часов.|onda
18|c|A friend asks about your plans for tomorrow.|Друг спрашивает о планах на завтра.|Yarın ne yapacaksın?|Evi temizleyeceğim.|I will clean the house.|Буду убирать дом.|Evi temizledim.|Ev temizdi.
18|w|A friend asks if you will come tomorrow. Promise that you will.|Друг спрашивает, придёте ли вы завтра. Пообещайте, что придёте.|Yarın gelecek misin?|Evet, geleceğim. / Evet, mutlaka geleceğim.|Yes, I will come.|Да, приду.|gelecegim~gelirim
19|c|Your host offers you tea and you want some.|Хозяйка предлагает чай, и вы хотите.|Çay içer misiniz?|Evet, lütfen. Alırım.|Yes, please. I'll have some.|Да, пожалуйста. Выпью.|Çay içiyorsunuz.|Hayır, yer misiniz?
19|w|You didn't hear. Politely ask the person to say it again.|Вы не расслышали. Вежливо попросите повторить.|Yarın saat dokuzda burada olun.|Tekrar söyler misiniz? / Tekrar eder misiniz?|Would you say it again?|Повторите, пожалуйста?|tekrar
20|c|A shop assistant offers help. You are only looking.|Продавец предлагает помощь. Вы просто смотрите.|Yardım edebilir miyim?|Sadece bakıyorum, teşekkürler.|I'm just looking, thanks.|Я просто смотрю, спасибо.|Yardım etmez.|Beni beğenmedim.
20|w|Someone offers you meat. You never eat meat. Say so.|Вам предлагают мясо. Вы его совсем не едите. Скажите это.|Et yer misiniz?|Hayır, ben et yemem. / Teşekkürler, et yemiyorum.|No, I don't eat meat.|Нет, я не ем мясо.|yemem~yemiyorum
21|c|A friend invites you to a birthday.|Друг приглашает вас на день рождения.|Yarın doğum günüm. Gelir misin?|Elbette gelirim!|Of course I'll come!|Конечно, приду!|Dün geldim.|Hediye pahalıydı.
21|w|Someone asks how you got here. You came by bus.|Вас спрашивают, как вы добрались. Вы приехали на автобусе.|Buraya nasıl geldin?|Otobüsle geldim. / Otobüsle.|I came by bus.|Я приехал на автобусе.|otobus
22|c|It is hot and a guest looks uncomfortable. Offer help.|Жарко, гостю неудобно. Предложите помощь.|Burası çok sıcak.|Pencereyi açayım mı?|Shall I open the window?|Открыть окно?|Pencereyi kapatma.|Acele edin!
22|w|A friend asks what to do this evening. Suggest something with "let's".|Друг спрашивает, что делать вечером. Предложите что-нибудь: «давай…».|Bu akşam ne yapalım?|Sinemaya gidelim. / Evde film izleyelim. / Çay içelim.|Let's go to the cinema.|Пойдём в кино.|elim~alim
23|c|You want to come into the office.|Вы хотите войти в кабинет.|Buyurun?|Girebilir miyim?|May I come in?|Можно войти?|Girebilirsin.|Giremem mi?
23|w|You are invited for tomorrow, but you can't come. Say so politely.|Вас зовут на завтра, но вы не можете прийти. Вежливо откажитесь.|Yarın bize gelin!|Maalesef yarın gelemem. / Teşekkürler ama gelemem.|Unfortunately I can't come tomorrow.|К сожалению, завтра я не могу прийти.|gelemem~gelemiyorum~gelemeyecegim
24|c|The doctor asks what is wrong.|Врач спрашивает, что случилось.|Neyiniz var?|Başım ağrıyor.|My head hurts.|У меня болит голова.|Başım var.|İlaç ağrıyor.
24|w|Your friend has a fever. Tell them they should go to the doctor.|У друга температура. Скажите, что ему надо к врачу.|Ateşim var, çok kötüyüm.|Doktora gitmelisin. / Doktora gitmen lazım.|You should go to the doctor.|Тебе надо к врачу.|doktora
25|c|Someone tells you surprising news.|Вам сообщают неожиданную новость.|Kemal evlenmiş!|Gerçekten mi? Duymadım!|Really? I hadn't heard!|Правда? Я не слышал!|Ben evliyim mi?|Kemal evlenecek mi?
25|w|You reach into your bag: the phone isn't there. Say that you seem to have left it at home.|Вы ищете телефон в сумке, а его нет. Скажите, что, кажется, забыли его дома.|Telefonun nerede?|Evde unutmuşum. / Telefonumu evde unutmuşum.|I seem to have left it at home.|Кажется, я забыл его дома.|evde,unut
26|c|A friend worries about the weather on Sunday.|Друг беспокоится о погоде в воскресенье.|Ya yağmur yağarsa?|O zaman evde kalırız.|Then we'll stay at home.|Тогда останемся дома.|Yağmur yağdı.|Keşke gelsen.
26|w|Say what you would do if you were rich.|Скажите, что бы вы сделали, если бы были богаты.|Zengin olsan ne yapardın?|Dünyayı gezerdim. / Büyük bir ev alırdım.|I would travel the world.|Я бы объездил весь мир.|dim~dum
27|c|Your boss asks why you are late.|Начальник спрашивает, почему вы опоздали.|Neden geç kaldınız?|Çünkü çok trafik vardı.|Because there was a lot of traffic.|Потому что были большие пробки.|Trafiğe rağmen gelin.|Çünkü erken geldim.
27|w|Someone asks why you are learning Turkish. Give your own reason.|Вас спрашивают, почему вы учите турецкий. Назовите свою причину.|Neden Türkçe öğreniyorsun?|Çünkü insanları anlamak istiyorum. / Çünkü burada yaşıyorum.|Because I want to understand people.|Потому что я хочу понимать людей.|cunku~icin~istiyorum
28|c|A friend asks which man is your teacher.|Друг спрашивает, кто из мужчин ваш учитель.|Hangisi senin öğretmenin?|Mavi gömlek giyen adam.|The man wearing a blue shirt.|Мужчина в синей рубашке.|Mavi gömlek giydim.|Gömleği satan mağaza.
28|w|You didn't understand what the person said. Tell them.|Вы не поняли, что сказал человек. Скажите это.|Anladınız mı?|Ne dediğinizi anlamadım. / Hayır, anlamadım.|I didn't understand what you said.|Я не понял, что вы сказали.|anlamadim~anlamiyorum
29|c|A friend asks why you didn't answer the phone.|Друг спрашивает, почему вы не взяли трубку.|Seni aradım, neden açmadın?|Uyuyordum.|I was sleeping.|Я спал.|Uyuyacağım.|Uyurum.
29|w|At an interview you are asked where you worked before. Say where.|На собеседовании спрашивают, где вы работали раньше. Ответьте.|Daha önce nerede çalışıyordunuz?|Bir okulda çalışıyordum. / Bir şirkette çalıştım.|I was working at a school.|Я работал в школе.|calisiyordum~calistim~calismadim~calismiyordum
30|c|Someone praises your Turkish.|Вас хвалят за турецкий.|Çok güzel Türkçe konuşuyorsun!|Teşekkür ederim, hâlâ öğreniyorum.|Thank you, I'm still learning.|Спасибо, я ещё учусь.|Rica ederim, konuşma.|Geçmiş olsun.
30|w|Tell your friend what you did this month and what you will do now. Two short sentences.|Расскажите другу, что вы делали в этом месяце и что будете делать теперь. Два коротких предложения.|Bu ay ne yaptın? Şimdi ne yapacaksın?|Bu ay Türkçe öğrendim. Her gün pratik yapacağım.|This month I learnt Turkish. I will practise every day.|В этом месяце я учил турецкий. Буду практиковаться каждый день.|dim~tim~dum~tum~dik,cagim~cegim
`;

/* l: Turkish|English|Russian    q: question|right|wrong|wrong|question EN|question RU */
window.STORIES = [
{n: 4, t: ["A new house", "Новый дом"], l: `
Merhaba! Ben Leyla.|Hello! I'm Leyla.|Привет! Я Лейла.
Bu bizim yeni ev.|This is our new house.|Это наш новый дом.
Ev büyük ama eski.|The house is big but old.|Дом большой, но старый.
Kapı mavi, pencereler küçük.|The door is blue, the windows are small.|Дверь синяя, окна маленькие.
Bu bir masa, bunlar sandalye.|This is a table, these are chairs.|Это стол, это стулья.
Şu büyük çanta benim.|That big bag is mine.|Вон та большая сумка моя.
Ben yorgunum ama mutluyum.|I'm tired but happy.|Я устала, но счастлива.`, q: `
Ev nasıl?|büyük ama eski|küçük ve yeni|büyük ve yeni|What is the house like?|Какой дом?
Büyük çanta kimin?|Leyla'nın|Ali'nin|doktorun|Whose is the big bag?|Чья большая сумка?
Leyla nasıl?|yorgun ama mutlu|hasta ve aç|mutsuz|How is Leyla?|Как Лейла?`},
{n: 7, t: ["Where is the key?", "Где ключ?"], l: `
Bugün hava çok sıcak.|It is very hot today.|Сегодня очень жарко.
Ali ve Leyla sokakta.|Ali and Leyla are in the street.|Али и Лейла на улице.
Kapı kapalı, anahtar yok!|The door is closed, there is no key!|Дверь закрыта, ключа нет!
Çantada telefon var, para var, kalem var.|In the bag there is a phone, money, a pen.|В сумке есть телефон, деньги, ручка.
Ama anahtar çantada değil.|But the key is not in the bag.|Но ключа в сумке нет.
Komşu evde mi? Evet, evde!|Is the neighbour at home? Yes!|Сосед дома? Да, дома!
Komşuda bir anahtar daha var.|The neighbour has one more key.|У соседа есть ещё один ключ.
Çok teşekkür ederiz!|Thank you very much!|Большое спасибо!`, q: `
Ali ve Leyla nerede?|sokakta|evde|okulda|Where are Ali and Leyla?|Где Али и Лейла?
Çantada ne yok?|anahtar|telefon|para|What is not in the bag?|Чего нет в сумке?
Anahtar kimde var?|komşuda|öğretmende|doktorda|Who has a key?|У кого есть ключ?`},
{n: 10, t: ["Breakfast", "Завтрак"], l: `
Anna sabah erken kalkıyor.|Anna gets up early in the morning.|Анна рано встаёт утром.
Mutfakta kahvaltı yapıyor.|She has breakfast in the kitchen.|Она завтракает на кухне.
Peynir, yumurta ve ekmek yiyor.|She eats cheese, eggs and bread.|Она ест сыр, яйца и хлеб.
Kahve içmiyor, çayı çok seviyor.|She doesn't drink coffee, she loves tea.|Кофе она не пьёт, очень любит чай.
Bugün evde süt yok.|There is no milk at home today.|Сегодня дома нет молока.
Çocuklar süt istiyor.|The children want milk.|Дети хотят молока.
Anna çantayı alıyor ve çıkıyor.|Anna takes the bag and goes out.|Анна берёт сумку и выходит.
Market çok yakın.|The supermarket is very near.|Супермаркет очень близко.`, q: `
Anna ne içiyor?|çay|kahve|süt|What does Anna drink?|Что пьёт Анна?
Evde ne yok?|süt|peynir|ekmek|What is missing at home?|Чего нет дома?
Kim süt istiyor?|çocuklar|Anna|komşu|Who wants milk?|Кто хочет молока?`},
{n: 13, t: ["The family photo", "Семейная фотография"], l: `
Masanın üstünde bir fotoğraf var.|There is a photo on the table.|На столе есть фотография.
Fotoğrafta Kemal'in ailesi var.|Kemal's family is in the photo.|На фотографии семья Кемаля.
Babası doktor, annesi öğretmen.|His father is a doctor, his mother a teacher.|Его отец врач, мать учительница.
Kız kardeşi on iki yaşında.|His sister is twelve.|Его сестре двенадцать лет.
Kardeşinin adı Elif.|His sister's name is Elif.|Его сестру зовут Элиф.
Evlerinin arkasında büyük bir bahçe var.|There is a big garden behind their house.|За их домом большой сад.
Dedesi bahçede çalışıyor.|His grandfather is working in the garden.|Его дедушка работает в саду.
Kemal ailesini çok seviyor.|Kemal loves his family very much.|Кемаль очень любит свою семью.`, q: `
Kemal'in babası ne iş yapıyor?|doktor|öğretmen|mühendis|What does Kemal's father do?|Кем работает отец Кемаля?
Elif kaç yaşında?|on iki|iki|yirmi|How old is Elif?|Сколько лет Элиф?
Bahçe nerede?|evin arkasında|evin içinde|okulun yanında|Where is the garden?|Где сад?`},
{n: 16, t: ["A bad day", "Плохой день"], l: `
Dün kötü bir gündü.|Yesterday was a bad day.|Вчера был плохой день.
Sabah geç kalktım.|I got up late in the morning.|Утром я поздно встал.
Kahvaltı yapmadım ve durağa koştum.|I didn't have breakfast and ran to the bus stop.|Я не позавтракал и побежал на остановку.
Ama otobüs yoktu.|But there was no bus.|Но автобуса не было.
Yağmur yağdı, hava çok soğuktu.|It rained, it was very cold.|Шёл дождь, было очень холодно.
Telefonumu da evde unuttum.|I also forgot my phone at home.|И телефон я забыл дома.
Akşam arkadaşım geldi, çay içtik.|In the evening my friend came, we drank tea.|Вечером пришёл друг, мы пили чай.
Sonra her şey güzeldi!|After that everything was fine!|Потом всё было хорошо!`, q: `
Hava nasıldı?|soğuk|sıcak|güzel|What was the weather like?|Какая была погода?
Telefon neredeydi?|evde|otobüste|çantada|Where was the phone?|Где был телефон?
Akşam kim geldi?|arkadaşı|annesi|doktor|Who came in the evening?|Кто пришёл вечером?`},
{n: 19, t: ["Grandmother's kitchen", "Бабушкина кухня"], l: `
Büyükannem küçük bir evde yaşar.|My grandmother lives in a small house.|Моя бабушка живёт в маленьком доме.
Her sabah saat altıda kalkar.|She gets up at six every morning.|Каждое утро она встаёт в шесть.
Bahçeye çıkar ve çiçeklere su verir.|She goes out to the garden and waters the flowers.|Она выходит в сад и поливает цветы.
Çok güzel yemek pişirir.|She cooks very well.|Она очень вкусно готовит.
Pazar günleri bütün aile ona gider.|On Sundays the whole family goes to her.|По воскресеньям к ней едет вся семья.
Çocuklar bahçede oynar, biz çay içeriz.|The children play in the garden, we drink tea.|Дети играют в саду, мы пьём чай.
Bu pazar da gideceğiz.|We will go this Sunday too.|В это воскресенье тоже поедем.
Ona çiçek götüreceğim.|I will take her flowers.|Я отвезу ей цветы.`, q: `
Büyükanne saat kaçta kalkar?|altıda|yedide|sekizde|What time does she get up?|Во сколько встаёт бабушка?
Aile ne zaman gider?|pazar günü|cuma günü|her sabah|When does the family go?|Когда едет семья?
Ona ne götürecek?|çiçek|ekmek|kitap|What will be taken to her?|Что ей отвезут?`},
{n: 22, t: ["Let's go to the sea", "Поедем на море"], l: `
Hadi denize gidelim, dedi Ali.|"Come on, let's go to the sea," said Ali.|«Давай поедем на море», сказал Али.
Leyla çok sevindi.|Leyla was very happy.|Лейла очень обрадовалась.
Ben ekmek ve peynir alayım, dedi.|"Let me get bread and cheese," she said.|«Я возьму хлеб и сыр», сказала она.
Suyu unutma!|Don't forget the water!|Не забудь воду!
Arabaya bindiler ve yola çıktılar.|They got into the car and set off.|Они сели в машину и отправились в путь.
Yolda çok araba vardı, iki saat beklediler.|There were many cars on the road, they waited two hours.|На дороге было много машин, они ждали два часа.
Denize geldiler ama kapıda bir yazı vardı.|They came to the sea, but there was a sign on the gate.|Они приехали на море, но на воротах была надпись.
Bugün kapalı. Yarın gelin!|Closed today. Come tomorrow!|Сегодня закрыто. Приходите завтра!`, q: `
Ali nereye gitmek istedi?|denize|sinemaya|okula|Where did Ali want to go?|Куда хотел поехать Али?
Yolda kaç saat beklediler?|iki|on|beş|How many hours did they wait?|Сколько часов они ждали?
Neden denize girmediler?|çünkü kapalıydı|çünkü soğuktu|çünkü su yoktu|Why didn't they swim?|Почему они не искупались?`},
{n: 25, t: ["The clever cat", "Умная кошка"], l: `
Bir varmış, bir yokmuş.|Once upon a time.|Жили-были.
Küçük bir evde yaşlı bir kadın yaşarmış.|An old woman lived in a small house.|В маленьком доме жила старая женщина.
Kadının çok akıllı bir kedisi varmış.|The woman had a very clever cat.|У женщины была очень умная кошка.
Bir gün kadın hastalanmış.|One day the woman fell ill.|Однажды женщина заболела.
Evde hiç yemek kalmamış.|There was no food left at home.|В доме совсем не осталось еды.
Kedi komşunun kapısına gitmiş ve bağırmış.|The cat went to the neighbour's door and cried.|Кошка пошла к двери соседа и закричала.
Komşu gelmiş, kadına yemek ve ilaç getirmiş.|The neighbour came and brought the woman food and medicine.|Сосед пришёл, принёс женщине еду и лекарство.
Kadın iyi olmuş ve kedisine teşekkür etmiş.|The woman got well and thanked her cat.|Женщина поправилась и поблагодарила кошку.`, q: `
Kadın nerede yaşarmış?|küçük bir evde|büyük bir şehirde|bir otelde|Where did the woman live?|Где жила женщина?
Kedi nereye gitmiş?|komşuya|doktora|okula|Where did the cat go?|Куда пошла кошка?
Komşu ne getirmiş?|yemek ve ilaç|para|bir kedi|What did the neighbour bring?|Что принёс сосед?`},
{n: 28, t: ["The lost bag", "Потерянная сумка"], l: `
Dün otobüste bir çanta buldum.|Yesterday I found a bag on the bus.|Вчера в автобусе я нашёл сумку.
Çantanın içinde para ve bir telefon vardı.|There was money and a phone in the bag.|В сумке были деньги и телефон.
Biraz sonra telefon çaldı.|A little later the phone rang.|Чуть позже телефон зазвонил.
Arayan kadın çok üzgündü.|The woman who was calling was very upset.|Женщина, которая звонила, была очень расстроена.
Kaybettiğim çanta sizde mi, diye sordu.|"Do you have the bag I lost?" she asked.|«Сумка, которую я потеряла, у вас?» спросила она.
Evet, merak etmeyin, dedim.|"Yes, don't worry," I said.|«Да, не волнуйтесь», сказал я.
Durakta buluştuk ve çantayı ona verdim.|We met at the bus stop and I gave her the bag.|Мы встретились на остановке, и я отдал ей сумку.
Şimdi o kadın en iyi arkadaşım!|Now that woman is my best friend!|Теперь эта женщина мой лучший друг!`, q: `
Çantayı nerede buldu?|otobüste|durakta|okulda|Where was the bag found?|Где нашли сумку?
Telefonu kim aradı?|çantayı kaybeden kadın|bir doktor|annesi|Who phoned?|Кто позвонил?
Nerede buluştular?|durakta|evde|kafede|Where did they meet?|Где они встретились?`},
{n: 30, t: ["One year in Baku", "Год в Баку"], l: `
Bir yıl önce ailemle Bakü'ye taşındım.|A year ago I moved to Baku with my family.|Год назад я переехал с семьёй в Баку.
İlk günlerde kimseyi anlamıyordum.|In the first days I didn't understand anybody.|В первые дни я никого не понимал.
Markete gitmek bile zordu.|Even going to the supermarket was hard.|Даже сходить в магазин было трудно.
Sonra her gün yarım saat Türkçe çalışmaya başladım.|Then I started to study Turkish for half an hour every day.|Потом я начал каждый день по полчаса заниматься турецким.
Çok hata yaptım ama vazgeçmedim.|I made many mistakes, but I didn't give up.|Я делал много ошибок, но не сдался.
Komşularımla konuştukça daha iyi anladım.|The more I talked with my neighbours, the better I understood.|Чем больше я говорил с соседями, тем лучше понимал.
Türkçe bildiğim için Azerbaycancayı da kolay öğrendim.|Because I knew Turkish, I learnt Azerbaijani easily too.|Я знал турецкий, поэтому легко выучил и азербайджанский.
Şimdi burada kendimi evimde hissediyorum.|Now I feel at home here.|Теперь я чувствую себя здесь как дома.`, q: `
Ne zaman taşındı?|bir yıl önce|dün|on yıl önce|When did he or she move?|Когда был переезд?
Günde ne kadar çalıştı?|yarım saat|üç saat|on dakika|How long did he or she study a day?|Сколько занимались в день?
Neden Azerbaycancayı kolay öğrendi?|çünkü Türkçe biliyordu|çünkü çok gençti|çünkü öğretmendi|Why was Azerbaijani easy?|Почему азербайджанский дался легко?`}
];

/* "They might say": two Azerbaijani sentences a day that people say to you, the most likely first.
   Azerbaijani|the same in Turkish|English|Russian */
window.HEAR = `
Salam, buyurun.|Merhaba, buyurun.|Hello, how can I help you?|Здравствуйте, слушаю вас.
Nə lazımdır?|Ne lazım?|What do you need?|Что вам нужно?
Kömək lazımdır?|Yardım lazım mı?|Do you need help?|Вам помочь?
Başa düşdünüz?|Anladınız mı?|Did you understand?|Вы поняли?
Paket lazımdır?|Poşet lazım mı?|Do you need a bag?|Пакет нужен?
Kartla, yoxsa nağd?|Kartla mı, nakit mi?|By card or in cash?|Картой или наличными?
Adınız nədir?|Adınız ne?|What is your name?|Как вас зовут?
Azərbaycanca bilirsiniz?|Azerice biliyor musunuz?|Do you speak Azerbaijani?|Вы говорите по-азербайджански?
Beş manat əlli qəpik.|Beş manat elli kapik.|Five manats fifty.|Пять манатов пятьдесят гяпиков.
Başqa nə istəyirsiniz?|Başka ne istiyorsunuz?|What else would you like?|Что ещё желаете?
Bir dəqiqə gözləyin.|Bir dakika bekleyin.|Wait a minute.|Подождите минуту.
İndi gəlirəm.|Şimdi geliyorum.|I'm coming now.|Сейчас приду.
Ehtiyatlı olun!|Dikkatli olun!|Be careful!|Осторожно!
Nə baş verib?|Ne oldu?|What has happened?|Что случилось?
Hara gedirsiniz?|Nereye gidiyorsunuz?|Where are you going?|Куда вы едете?
Düz gedin, sonra sağa dönün.|Düz gidin, sonra sağa dönün.|Go straight, then turn right.|Идите прямо, потом направо.
Nə vaxt gəlmisiniz?|Ne zaman geldiniz?|When did you come here?|Когда вы приехали?
Burada işləyirsiniz?|Burada mı çalışıyorsunuz?|Do you work here?|Вы здесь работаете?
Qalığı götürün.|Para üstünü alın.|Take your change.|Возьмите сдачу.
Pulunuz çatmır.|Paranız yetmiyor.|You don't have enough money.|Вам не хватает денег.
Bu gün bağlıdır.|Bugün kapalı.|It's closed today.|Сегодня закрыто.
Saat doqquzda açılır.|Saat dokuzda açılıyor.|It opens at nine.|Открывается в девять.
Haranız ağrıyır?|Nereniz ağrıyor?|Where does it hurt?|Где у вас болит?
Bu dərmanı gündə iki dəfə için.|Bu ilacı günde iki kez için.|Take this medicine twice a day.|Пейте это лекарство два раза в день.
Keçin, əyləşin.|Geçin, oturun.|Come in, have a seat.|Проходите, садитесь.
Çay içərsiniz?|Çay içer misiniz?|Would you like tea?|Чай будете?
Narahat olmayın.|Merak etmeyin.|Don't worry.|Не волнуйтесь.
Avtobus bu dayanacaqda saxlamır.|Otobüs bu durakta durmuyor.|The bus doesn't stop at this stop.|Автобус на этой остановке не останавливается.
Bu daha ucuzdur.|Bu daha ucuz.|This one is cheaper.|Это дешевле.
Təzədir, bu gün gəlib.|Taze, bugün geldi.|It's fresh, it came in today.|Свежее, сегодня привезли.
Nömrənizi yazın.|Numaranızı yazın.|Write down your number.|Напишите ваш номер.
Sizə zəng edəcəyəm.|Sizi arayacağım.|I will phone you.|Я вам позвоню.
Çox sağ olun!|Çok teşekkürler!|Thank you very much!|Большое спасибо!
Dəyməz.|Bir şey değil.|You're welcome.|Не за что.
Nə sifariş edirsiniz?|Ne sipariş ediyorsunuz?|What are you ordering?|Что будете заказывать?
Acı istəyirsiniz?|Acı ister misiniz?|Do you want it spicy?|Хотите острое?
Qızdırması var?|Ateşi var mı?|Does he or she have a fever?|У него или у неё температура?
Həkim indi gələcək.|Doktor şimdi gelecek.|The doctor will come now.|Врач сейчас придёт.
Bunun içində ət yoxdur.|Bunun içinde et yok.|There is no meat in this.|В этом нет мяса.
Dadına baxın.|Tadına bakın.|Taste it.|Попробуйте.
Türkcəniz çox yaxşıdır.|Türkçeniz çok iyi.|Your Turkish is very good.|У вас очень хороший турецкий.
Bizdə belə deyirlər.|Bizde böyle derler.|That's how we say it here.|У нас так говорят.
Sənədlərinizi göstərin.|Belgelerinizi gösterin.|Show your documents.|Покажите ваши документы.
Bura imza atın.|Buraya imza atın.|Sign here.|Распишитесь здесь.
Usta sabah gələcək.|Usta yarın gelecek.|The repairman will come tomorrow.|Мастер придёт завтра.
İşıq nə vaxt gələcək?|Elektrik ne zaman gelecek?|When will the electricity come back?|Когда дадут свет?
Mənzil üçüncü mərtəbədədir.|Daire üçüncü katta.|The flat is on the third floor.|Квартира на третьем этаже.
Kirayə ayda altı yüz manatdır.|Kira ayda altı yüz manat.|The rent is six hundred manats a month.|Аренда шестьсот манатов в месяц.
Çeki gətirmisiniz?|Fişi getirdiniz mi?|Have you brought the receipt?|Вы принесли чек?
Ölçünüz neçədir?|Bedeniniz kaç?|What is your size?|Какой у вас размер?
Burada düşürsünüz?|Burada mı iniyorsunuz?|Are you getting off here?|Вы здесь выходите?
Növbəti dayanacaqda düşün.|Bir sonraki durakta inin.|Get off at the next stop.|Выходите на следующей остановке.
Harada itirmisiniz?|Nerede kaybettiniz?|Where did you lose it?|Где вы это потеряли?
Polisə zəng edin.|Polisi arayın.|Phone the police.|Позвоните в полицию.
Uşağın neçə yaşı var?|Çocuk kaç yaşında?|How old is the child?|Сколько лет ребёнку?
Növbə sizindir.|Sıra sizde.|It's your turn.|Ваша очередь.
Səsim gəlir?|Sesim geliyor mu?|Can you hear me?|Меня слышно?
Sonra danışarıq.|Sonra konuşuruz.|We'll talk later.|Поговорим потом.
Yenə gəlin!|Yine gelin!|Come again!|Приходите ещё!
Uğurlar!|Başarılar!|Good luck!|Удачи!
`;
