DAY({
n: 36, title: ["The person who, the thing that", "Человек, который…"],
goal: ["Describe people and things with a whole action.", "Описывать людей и вещи через действие."],
words: `
adam|person, man|человек|adam, insan
kişi|man|мужчина|erkek
qadın|woman|женщина|kadın
gənc|young|молодой|genç
qoca|old (person)|старый (о человеке)|yaşlı
hündür|tall, high|высокий|uzun boylu, yüksek
saç|hair|волосы|saç
eynək|glasses|очки|gözlük
tanımaq|to know (a person)|знать (человека)|tanımak
satıcı|seller|продавец|satıcı
müştəri|customer|клиент|müşteri
başqa|other, another|другой|başka`,
grammar: [
{h: ["The one who does: -an or -ən", "Тот, кто делает: -an или -ən"],
p: ["Azerbaijani has no who or which here. The action stands in front like an adjective: **gələn qadın**, the woman who is coming. After a vowel: oxu**yan** uşaq, the child who reads.",
"Слова «который» нет. Действие стоит впереди, как прилагательное: **gələn qadın**, женщина, которая идёт. После гласной: oxu**yan** uşaq, ребёнок, который читает."],
t: `Verb~Глагол|who does~который делает|who doesn't~который не делает
gəlmək|gələn|gəlməyən
satmaq|satan|satmayan
oxumaq|oxuyan|oxumayan
bilmək|bilən|bilməyən`,
ex: `Orada oturan qadın mənim anamdır.|The woman sitting there is my mother.|Женщина, которая там сидит, моя мама.
İngiliscə bilən var?|Is there anyone who knows English?|Есть кто-нибудь, кто знает английский?
Çörək satan mağaza haradadır?|Where is the shop that sells bread?|Где магазин, который продаёт хлеб?
Eynək taxan kişi kimdir?|Who is the man wearing glasses?|Кто этот мужчина в очках?`},
{h: ["The thing that I did: -dığım", "То, что я сделал: -dığım"],
p: ["If **I** or **you** do the action, use **-dıq** with my, your, his: al**dığım** kitab, the book I bought, de**diyin** söz, the word you said. Understand it first. Using it can wait.",
"Если действие делаю **я** или **ты**, берут **-dıq** с окончанием «мой», «твой»: al**dığım** kitab, книга, которую я купил, de**diyin** söz, слово, которое ты сказал. Сначала учитесь понимать, говорить так можно позже."],
ex: `Aldığım telefon işləmir.|The phone I bought doesn't work.|Телефон, который я купил, не работает.
Dediyiniz sözü başa düşmədim.|I didn't understand the word you said.|Я не понял слово, которое вы сказали.`}],
dialog: {t: ["Which one is he?", "Который из них?"], l: `
A|Murad hansıdır?|Which one is Murad?|Который из них Мурад?
B|Pəncərənin yanında oturan oğlan.|The boy sitting by the window.|Парень, который сидит у окна.
A|Eynək taxan?|The one wearing glasses?|Который в очках?
B|Yox, o, Rəşaddır. Murad telefonla danışan adamdır.|No, that's Rashad. Murad is the one talking on the phone.|Нет, это Рашад. Мурад тот, кто говорит по телефону.
A|Hə, tanıdım. Yanındakı qadın kimdir?|Ah, I recognised him. Who is the woman next to him?|А, узнал. А кто женщина рядом?
B|Onu mən də tanımıram.|I don't know her either.|Её я тоже не знаю.`},
note: ["**Bilmək** is to know a fact, **tanımaq** is to know a person or a place. In a shop you can say **İngiliscə bilən var?** and someone always comes.",
"**Bilmək** значит знать факт, **tanımaq** знать человека или место. В магазине скажите **İngiliscə bilən var?**, и кто-нибудь обязательно подойдёт."],
quiz: `
Orada otur___ kişi kimdir?|an,ən,anda|Who is the man sitting there?|Кто мужчина, который там сидит?|Who does, after u: -an.|Который, после u: -an.
İngiliscə bil___ var?|ən,an,əndə|Is there anyone who knows English?|Есть кто-нибудь, кто знает английский?|Who does, after i: -ən.|Который, после i: -ən.
Kitab oxu___ qız mənim bacımdır.|yan,an,yən|The girl reading a book is my sister.|Девушка, которая читает книгу, моя сестра.|After a vowel comes y.|После гласной вставляется y.
Al___ telefon işləmir.|dığım,diyim,an|The phone I bought doesn't work.|Телефон, который я купил, не работает.|That I bought, after a: -dığım.|Который я купил, после a: -dığım.
Bu adamı ___, adı Rəşaddır.|tanıyıram,bilirəm,oxuyuram|I know this man, his name is Rashad.|Я знаю этого человека, его зовут Рашад.|To know a person: tanımaq.|Знать человека: tanımaq.
Çörək sat___ mağaza bağlıdır.|an,ən,dığım|The shop that sells bread is closed.|Магазин, который продаёт хлеб, закрыт.|Which does, after a: -an.|Который, после a: -an.`,
talk: `
c|A colleague asks who your brother is in a photo.|Коллега спрашивает, кто на фото ваш брат.|Qardaşın hansıdır?|Eynək taxan oğlan.|The boy wearing glasses.|Парень в очках.|Eynək masadadır.|Qardaşım yoxsa gəlir.
w|You need someone who speaks English. Ask in the office.|Вам нужен кто-то, кто знает английский. Спросите в офисе.|Buyurun, eşidirəm.|Burada ingiliscə bilən var? / İngiliscə bilən var?|Is there anyone here who knows English?|Здесь есть кто-нибудь, кто знает английский?|ingilisce,bil`,
say: `
İngiliscə bilən var?|Is there anyone who knows English?|Есть кто-нибудь, кто знает английский?|İngilizce bilen var mı?|1
Dediyinizi başa düşmədim.|I didn't understand what you said.|Я не понял, что вы сказали.|Dediğinizi anlamadım.|1
Aldığım telefon işləmir.|The phone I bought doesn't work.|Телефон, который я купил, не работает.|Aldığım telefon çalışmıyor.|3`,
hear: `
Bildiyim qədər, yox.|Bildiyim qədər, yox.|As far as I know, no.|Насколько я знаю, нет.
Hansını deyirsən?|Hansını deyirsən?|Which one do you mean?|О каком ты говоришь?`
});

DAY({
n: 37, title: ["Was, had, used to", "Был, было, бывало"],
goal: ["Describe how things were and tell childhood memories.", "Описывать, как было, и рассказывать о детстве."],
words: `
idi|was, were|был, была, были|idi
uşaqlıq|childhood|детство|çocukluk
qabaqlar|in the old days|раньше, в прежние времена|eskiden
kənd|village|деревня|köy
bağ|garden|сад|bahçe
ağac|tree|дерево|ağaç
nənə|grandmother|бабушка|nine, büyükanne
baba|grandfather|дедушка|dede, büyükbaba
it|dog|собака|köpek
pişik|cat|кошка|kedi
heyvan|animal|животное|hayvan
xoşbəxt|happy|счастливый|mutlu`,
grammar: [
{h: ["Was: idi", "Был: idi"],
p: ["Put **idi** after the word: Hava soyuq **idi**, the weather was cold. Me: yorğun **idim**. There was: **var idi**, there was not: **yox idi**. In speech it sticks on: yorğun**dum**, yaxşı**ydı**.",
"Поставьте **idi** после слова: Hava soyuq **idi**, погода была холодная. Я: yorğun **idim**. Было: **var idi**, не было: **yox idi**. В речи оно приклеивается: yorğun**dum**, yaxşı**ydı**."],
t: `Who~Кто|was tired~был усталым|had time~было время
mən|yorğun idim|vaxtım var idi
sən|yorğun idin|vaxtın var idi
o|yorğun idi|vaxtı var idi
biz|yorğun idik|vaxtımız var idi
siz|yorğun idiniz|vaxtınız var idi`,
ex: `Dünən xəstə idim.|I was ill yesterday.|Вчера я болел.
Evdə çörək yox idi.|There was no bread at home.|Дома не было хлеба.
Babamın böyük bağı var idi.|My grandfather had a big garden.|У дедушки был большой сад.`},
{h: ["Was doing, used to do: -ırdı", "Делал тогда: -ırdı"],
p: ["The present + **-dı**: gəl**irdi**m, I was coming or I used to come. It paints the background: Sən zəng ed**əndə** yat**ırdım**, when you called I was sleeping.",
"Настоящее + **-dı**: gəl**irdi**m, я шёл или приходил раньше. Так описывают фон: Sən zəng ed**əndə** yat**ırdım**, когда ты позвонил, я спал."],
t: `Who~Кто|yes~да|no~нет
mən|gedirdim|getmirdim
sən|gedirdin|getmirdin
o|gedirdi|getmirdi
biz|gedirdik|getmirdik
siz|gedirdiniz|getmirdiniz`,
ex: `Sən gələndə mən yatırdım.|When you came, I was sleeping.|Когда ты пришёл, я спал.
Hər yay kəndə gedirdik.|Every summer we used to go to the village.|Каждое лето мы ездили в деревню.
Nə edirdin?|What were you doing?|Что ты делал?`}],
dialog: {t: ["When I was a child", "Когда я был маленьким"], l: `
A|Uşaqlıqda harada yaşayırdınız?|Where did you live as a child?|Где вы жили в детстве?
B|Kənddə. Nənəmin böyük bir evi var idi.|In a village. My grandmother had a big house.|В деревне. У бабушки был большой дом.
A|Heyvanlarınız var idi?|Did you have animals?|У вас были животные?
B|Hə, iki it, üç pişik! Biz çox xoşbəxt idik.|Yes, two dogs, three cats! We were very happy.|Да, две собаки, три кошки! Мы были очень счастливы.
A|Yayda nə edirdiniz?|What did you do in summer?|Что вы делали летом?
B|Bağda oynayırdıq, ağaca çıxırdıq.|We played in the garden and climbed trees.|Играли в саду, лазили на деревья.`},
note: ["Watch the family words if you know Turkish: **baba** is **grandfather** here, father is **ata**. **Nənə** is grandmother.",
"Если вы знаете турецкий, осторожно с роднёй: здесь **baba** это **дедушка**, а папа **ata**. **Nənə** это бабушка."],
quiz: `
Dünən mən xəstə ___.|idim,idi,idin|I was ill yesterday.|Вчера я болел.|I was: idim.|Я был: idim.
Evdə süd ___ idi.|yox,deyil,yoxdur|There was no milk at home.|Дома не было молока.|There was not: yox idi.|Не было: yox idi.
Sən gələndə biz yemək ye___.|yirdik,irdik,yırdıq|When you came we were eating.|Когда ты пришёл, мы ели.|After a vowel comes y.|После гласной вставляется y.
Onlar hər yay kəndə ged___.|irdilər,irlər idi,ırdılar|They used to go to the village every summer.|Они каждое лето ездили в деревню.|They used to: -irdilər.|Они бывало: -irdilər.
Mən bunu bil___.|mirdim,mırdım,mədin|I didn't know this.|Я этого не знал.|I wasn't aware: -mirdim.|Я не знал: -mirdim.
Babamın üç iti ___ idi.|var,yoxdur,olur|My grandfather had three dogs.|У дедушки было три собаки.|Had: var idi.|Было: var idi.`,
talk: `
c|A friend called last night, you didn't answer.|Вчера друг звонил, вы не ответили.|Dünən axşam nə edirdin?|Yatırdım, bağışla.|I was sleeping, sorry.|Я спал, извини.|Sabah yatırdım.|Yatacağam, gəl.
w|Someone asks where you lived before. Say in another city, a village, or name it.|Вас спрашивают, где вы жили раньше. Назовите место.|Əvvəl harada yaşayırdınız?|Moskvada yaşayırdım. / Əvvəl kənddə yaşayırdım. / Başqa şəhərdə yaşayırdım.|I lived in Moscow.|Я жил в Москве.|yasayirdim~da~de`,
say: `
Bilmirdim, bağışlayın.|I didn't know, sorry.|Я не знал, извините.|Bilmiyordum, affedersiniz.|2
Mən burada bir ildir yaşayıram.|I have lived here for a year.|Я живу здесь уже год.|Bir yıldır burada yaşıyorum.|0
Çantam burada idi!|My bag was here!|Моя сумка была здесь!|Çantam buradaydı!|8`,
hear: `
Məni axtarırdın?|Məni axtarırdınmı?|Were you looking for me?|Ты меня искал?
Hardaydın?|Harada idin?|Where were you?|Где ты был?`
});

DAY({
n: 38, title: ["Home repairs and problems", "Ремонт и проблемы дома"],
goal: ["Explain what is broken and call for a repair.", "Объяснить, что сломалось, и вызвать мастера."],
words: `
usta|repairman, craftsman|мастер|usta
işıq|light, electricity|свет, электричество|ışık, elektrik
qaz|gas|газ|gaz
kran|tap|кран|musluk
soyuducu|fridge|холодильник|buzdolabı
paltaryuyan|washing machine|стиральная машина|çamaşır makinesi
kondisioner|air conditioner|кондиционер|klima
kirayə|rent|аренда|kira
mənzil|flat, apartment|квартира|daire
mərtəbə|floor, storey|этаж|kat
təmir|repair|ремонт|tamir
xarab|broken, spoilt|сломанный, испорченный|bozuk`,
grammar: [
{h: ["It is done: -ıl or -ın", "Делается: -ıl или -ın"],
p: ["Put **-ıl, -il, -ul, -ül** after the stem to leave out who does it: yaz**ıl**maq, to be written, aç**ıl**maq, to be opened. After a vowel or l it is **-n** or **-ın**: al**ın**maq, to be bought.",
"Вставьте после основы **-ıl, -il, -ul, -ül**, и не нужно говорить, кто делает: yaz**ıl**maq, писаться, aç**ıl**maq, открываться. После гласной или l берут **-n** или **-ın**: al**ın**maq, покупаться."],
t: `Active~Кто-то делает|Passive~Делается|Example~Пример
açmaq|açılmaq|qapı açılmır
yazmaq|yazılmaq|necə yazılır?
satmaq|satılmaq|ev satılır
kəsmək|kəsilmək|işıq kəsilib`,
ex: `Qapı açılmır.|The door doesn't open.|Дверь не открывается.
İşıq kəsilib.|The electricity has been cut off.|Свет отключили.
Bu söz necə yazılır?|How is this word written?|Как пишется это слово?
Bu mənzil satılır.|This flat is for sale.|Эта квартира продаётся.`},
{h: ["It doesn't work", "Не работает"],
p: ["Two phrases are enough: **… işləmir**, it doesn't work, and **… xarab olub**, it has broken. Then **Usta lazımdır**, a repairman is needed.",
"Хватит двух фраз: **… işləmir**, не работает, и **… xarab olub**, сломалось. Потом **Usta lazımdır**, нужен мастер."],
ex: `Kondisioner işləmir.|The air conditioner doesn't work.|Кондиционер не работает.
Soyuducu xarab olub.|The fridge has broken.|Холодильник сломался.
Krandan su axır.|Water is leaking from the tap.|Из крана течёт вода.`}],
dialog: {t: ["Calling the landlord", "Звонок хозяину"], l: `
A|Alo, salam! Mənzildə bir problem var.|Hello! There is a problem in the flat.|Алло, здравствуйте! В квартире проблема.
B|Salam, nə olub?|Hello, what has happened?|Здравствуйте, что случилось?
A|Mətbəxdə krandan su axır.|In the kitchen water is leaking from the tap.|На кухне из крана течёт вода.
B|Suyu bağlayın, ustanı göndərəcəyəm.|Turn off the water, I'll send the repairman.|Перекройте воду, я пришлю мастера.
A|Nə vaxt gələ bilər?|When can he come?|Когда он сможет прийти?
B|Bir saata orada olar.|He'll be there in an hour.|Через час будет.`},
note: ["When the power goes everyone says **İşıqlar sönüb**, the lights have gone out. The emergency number for gas is **104**. Agree on the price first: **Neçəyə edərsiniz?**",
"Когда нет электричества, говорят **İşıqlar sönüb**, свет погас. Аварийная газа **104**. О цене договоритесь заранее: **Neçəyə edərsiniz?**"],
quiz: `
Qapı aç___mır.|ıl,il,ın|The door doesn't open.|Дверь не открывается.|After a comes -ıl.|После a идёт -ıl.
Soyuducu xarab ol___.|ub,ıb,duq|The fridge has broken.|Холодильник сломался.|It has, after o: -ub.|Уже, после o: -ub.
Bu söz necə yaz___?|ılır,ır,ilir|How is this word written?|Как пишется это слово?|Is written: yazılır.|Пишется: yazılır.
Krandan su ___.|axır,yağır,içir|Water is leaking from the tap.|Из крана течёт вода.|To leak: axmaq.|Течь: axmaq.
İşıq kəs___, evdə qaranlıqdır.|ilib,ıb,əcək|The power is cut, it's dark at home.|Свет отключили, дома темно.|Has been cut: kəsilib.|Отключили: kəsilib.
Bizim mənzil beşinci mərtəbə___dir.|də,yə,dən|Our flat is on the fifth floor.|Наша квартира на пятом этаже.|Where: -də.|Где: -də.`,
talk: `
c|The repairman asks what is wrong.|Мастер спрашивает, что сломалось.|Salam, nə xarab olub?|Paltaryuyan işləmir.|The washing machine doesn't work.|Стиральная машина не работает.|Usta xarab olub.|Mən işləmirəm bu gün, sağ olun.
w|Your air conditioner doesn't work. Tell the landlord.|Кондиционер не работает. Скажите хозяину квартиры.|Alo, eşidirəm.|Salam, kondisioner işləmir. / Kondisioner işləmir. / Kondisioner xarab olub.|Hello, the air conditioner doesn't work.|Здравствуйте, кондиционер не работает.|kondisioner`,
say: `
İşıqlar sönüb.|The power is out.|Нет света.|Elektrikler kesildi.|7
Usta nə vaxt gələcək?|When will the repairman come?|Когда придёт мастер?|Usta ne zaman gelecek?|7
Kirayə mənzil axtarıram.|I'm looking for a flat to rent.|Я ищу квартиру в аренду.|Kiralık daire arıyorum.|7`,
hear: `
Usta sabah gələcək.|Usta sabah gələcək.|The repairman will come tomorrow.|Мастер придёт завтра.
Neçənci mərtəbədi?|Neçənci mərtəbədir?|Which floor is it?|Какой этаж?`
});

DAY({
n: 39, title: ["How people really speak", "Как говорят на самом деле"],
goal: ["Understand fast, everyday speech and sound natural.", "Понимать быструю живую речь и звучать естественно."],
words: `
eləmək|to do (everyday)|делать (разговорное)|yapmak, eylemek
neynəmək|to do what|что делать (одним словом)|ne yapmak
belə|like this, so|так, такой|böyle
elə|like that, just|так, такой; именно|öyle
nəysə|anyway|ладно, как бы то ни было|neyse
yəni|I mean, that is|то есть, значит|yani
vallah|honestly, really|честное слово|vallahi
maşallah|wonderful (wards off envy)|машалла, чтоб не сглазить|maşallah
can|dear, soul|милый, душа|can
baxım|let me see|дай посмотрю|bakayım
əşi|oh come on|да ладно|aman, haydi canım
olsun|let it be, all right|пусть будет, ладно|olsun`,
grammar: [
{h: ["Long form, short form", "Длинная форма, короткая форма"],
p: ["Nobody swallows sounds to confuse you. It is always the same few places. Read the pairs aloud, first slowly, then fast.",
"Звуки «глотают» не назло вам, а всегда в одних и тех же местах. Прочитайте пары вслух, сначала медленно, потом быстро."],
t: `In a book~В книге|In the street~На улице|Meaning~Значение
nə edirsən?|neynirsən?|what are you doing?~что делаешь?
haradadır?|hardadı?|where is it?~где это?
gələcəyəm|gələcəm|I will come~я приду
gəlirsiniz|gəlirsiz|you are coming~вы идёте
edirəm|eliyirəm|I do~я делаю
bir şey|bişey|something~что-то
sağ ol|sağol|thanks~спасибо`,
ex: `Neynirsən, necəsən?|What are you up to, how are you?|Что делаешь, как ты?
Heç nə, elə belə.|Nothing, just like that.|Ничего, просто так.
Nəysə, sonra danışarıq.|Anyway, we'll talk later.|Ладно, потом поговорим.`},
{h: ["Little words that sound native", "Словечки, которые звучат по-местному"],
p: ["**Can** after a name is warm: Leyla **can**. **Yaxşı da!** Oh, all right! **Əşi** waves a worry away. Use one or two of these and people will smile.",
"**Can** после имени звучит тепло: Leyla **can**. **Yaxşı da!** Ну ладно! **Əşi** отмахивается от забот. Вставьте одно-два таких слова, и люди улыбнутся."],
ex: `Ana can, narahat olma.|Mum dear, don't worry.|Мамочка, не волнуйся.
Əşi, eybi yoxdur!|Oh come on, never mind!|Да ладно, ничего страшного!
Vallah, bilmirəm.|Honestly, I don't know.|Честное слово, не знаю.
Maşallah, nə gözəl uşaqdır!|What a lovely child!|Какой чудесный ребёнок!`}],
dialog: {t: ["Two friends", "Два друга"], l: `
A|Salam, neynirsən?|Hi, what are you up to?|Привет, что делаешь?
B|Heç nə, evdəyəm. Sən neynirsən?|Nothing, I'm at home. And you?|Ничего, я дома. А ты?
A|Vallah, darıxıram. Gedək bir çay içək.|Honestly, I'm bored. Let's go and have tea.|Честно, скучаю. Пойдём чаю попьём.
B|Olsun. Nə vaxt?|All right. When?|Ладно. Когда?
A|Yarım saata sizin orda olaram.|I'll be at your place in half an hour.|Буду у тебя через полчаса.
B|Yaxşı, gözləyirəm. Gec qalma ha!|OK, I'm waiting. Don't be late!|Хорошо, жду. Только не опаздывай!`},
note: ["In Baku you will also hear Russian words in the middle of a sentence, for example **voobşe**, **uje** and **davay**. It is normal speech, not a mistake. Outside the city people use fewer of them.",
"В Баку в середине фразы часто звучат русские слова, например **voobşe**, **uje**, **davay**. Это обычная речь, не ошибка. За городом их меньше."],
quiz: `
Neyn___, necəsən?|irsən,ırsan,ədin|What are you up to, how are you?|Что делаешь, как ты?|neynirsən = nə edirsən.|neynirsən = nə edirsən.
___, sonra danışarıq.|Nəysə,Çünki,Ən|Anyway, we'll talk later.|Ладно, потом поговорим.|Anyway: nəysə.|Ладно: nəysə.
Leyla ___, necəsən?|can,ki,üçün|Leyla dear, how are you?|Лейла, милая, как ты?|A warm word after the name: can.|Тёплое слово после имени: can.
Vallah, heç nə bil___.|mirəm,irəm,mir|Honestly, I don't know anything.|Честное слово, ничего не знаю.|Heç nə needs no: bilmirəm.|С heç nə нужно отрицание: bilmirəm.
Zəng elə___, eşitmədin.|dim,mək,sin|I called, you didn't hear.|Я звонил, ты не слышал.|eləmək in the past: elədim.|eləmək в прошедшем: elədim.
Əşi, eybi ___!|yoxdur,deyil,var|Oh come on, never mind!|Да ладно, ничего страшного!|Never mind: eybi yoxdur.|Ничего страшного: eybi yoxdur.`,
talk: `
c|A friend sends a voice message.|Друг прислал голосовое сообщение.|Salam, neynirsən?|Heç nə, evdəyəm. Sən?|Nothing, I'm at home. You?|Ничего, я дома. А ты?|Mənim adım Annadır.|Neynirsən iki manatdır.
w|A friend apologises for being late. Tell them it doesn't matter.|Друг извиняется за опоздание. Скажите, что ничего страшного.|Bağışla, gec qaldım!|Əşi, eybi yoxdur! / Eybi yoxdur. / Olsun, eybi yoxdur.|Oh come on, never mind!|Да ладно, ничего страшного!|eybi~olsun~problem yox`,
say: `
Nə var, nə yox?|What's new?|Что нового?|Ne var ne yok?|0
Heç nə, yaxşılıqdır.|Nothing, all is well.|Ничего, всё хорошо.|Hiç, iyilik.|0
Zarafat edirəm.|I'm joking.|Я шучу.|Şaka yapıyorum.|0`,
hear: `
Nə var, nə yox?|Nə var, nə yox?|What's new?|Что нового?
Di yaxşı, gəldim.|Yaxşı, gəlirəm.|All right, I'm on my way.|Ну ладно, иду.`
});

DAY({
n: 40, test: 2, title: ["Final exam", "Итоговый экзамен"],
goal: ["Show everything you have learnt in 40 days.", "Показать всё, что вы выучили за 40 дней."],
words: `
imtahan|exam|экзамен|sınav
dil|language, tongue|язык|dil
söz|word|слово|kelime, söz
cümlə|sentence|предложение|cümle
məqsəd|goal, aim|цель|amaç
uğur|success|успех|başarı
davam etmək|to continue|продолжать|devam etmek
fəxr etmək|to be proud|гордиться|gurur duymak`,
grammar: [
{h: ["The whole language in ten lines", "Весь язык в десяти строках"],
p: ["One verb, ten forms. If you can say this table with **your own** verb, you have the grammar of everyday Azerbaijani.",
"Один глагол, десять форм. Если вы можете сказать эту таблицу со **своим** глаголом, вы владеете грамматикой повседневного азербайджанского."],
t: `Meaning~Значение|I~Я|I don't~Я не
now~сейчас|yazıram|yazmıram
I did~сделал|yazdım|yazmadım
I have done~уже сделал|yazmışam|yazmamışam
I will~сделаю|yazacağam|yazmayacağam
I would, I'll gladly~охотно|yazaram|yazmaram
I can~могу|yaza bilirəm|yaza bilmirəm
I must~должен|yazmalıyam|yazmamalıyam
if I~если я|yazsam|yazmasam
I was doing~делал тогда|yazırdım|yazmırdım
let me~дай я|yazım|yazmayım`,
ex: `Qırx gün əvvəl heç nə bilmirdim.|Forty days ago I didn't know anything.|Сорок дней назад я ничего не знал.
İndi insanlarla danışa bilirəm.|Now I can talk with people.|Теперь я могу говорить с людьми.
Hər gün davam edəcəyəm.|I will continue every day.|Я буду продолжать каждый день.
Özümlə fəxr edirəm.|I am proud of myself.|Я горжусь собой.`}],
dialog: {t: ["Forty days later", "Сорок дней спустя"], l: `
A|Azərbaycan dilini harada öyrənmisiniz?|Where did you learn Azerbaijani?|Где вы выучили азербайджанский?
B|Evdə, telefonla. Qırx gün hər gün oxudum.|At home, with my phone. I studied every day for forty days.|Дома, по телефону. Сорок дней занимался каждый день.
A|Afərin! Çox yaxşı danışırsınız.|Well done! You speak very well.|Молодец! Вы очень хорошо говорите.
B|Sağ olun, amma hələ səhv edirəm.|Thank you, but I still make mistakes.|Спасибо, но я ещё делаю ошибки.
A|Eybi yoxdur. Danışsanız, daha yaxşı olacaq.|Never mind. If you speak, it will get better.|Ничего страшного. Будете говорить, станет лучше.
B|Onda gəlin tez-tez danışaq!|Then let's talk often!|Тогда давайте чаще разговаривать!`},
note: ["You are ready for real people. Keep the review going, a few minutes a day, and find one person who talks with you only in Azerbaijani. **Uğurlar!** Good luck!",
"Вы готовы к живым людям. Продолжайте повторение по несколько минут в день и найдите одного человека, который говорит с вами только по-азербайджански. **Uğurlar!** Удачи!"],
quiz: `
Qırx gün əvvəl heç nə bil___.|mirdim,mirəm,məyəcəyəm|Forty days ago I didn't know anything.|Сорок дней назад я ничего не знал.|Then, not now: -mirdim.|Тогда, а не сейчас: -mirdim.
İndi insanlarla danış___ bilirəm.|a,ə,maq|Now I can talk with people.|Теперь я могу говорить с людьми.|Can, after ı: -a bilirəm.|Могу, после ı: -a bilirəm.
Hər gün danış___, unutmazsınız.|sanız,səniz,anda|If you speak every day, you won't forget.|Если говорить каждый день, не забудете.|If, you, after ı: -sanız.|Если, вы, после ı: -sanız.
Bu, mənim öyrən___ dildir.|diyim,dığım,ən|This is the language I learnt.|Это язык, который я выучил.|That I learnt, after ə: -diyim.|Который я выучил, после ə: -diyim.
Gəlin tez-tez görüş___.|ək,aq,sin|Let's meet often.|Давайте часто встречаться.|Let's, after ü: -ək.|Давай, после ü: -ək.
Mən davam et___.|məliyəm,malıyam,mək|I must continue.|Я должен продолжать.|Must, after e: -məliyəm.|Должен, после e: -məliyəm.`,
talk: `
c|A neighbour praises your Azerbaijani.|Сосед хвалит ваш азербайджанский.|Afərin, çox yaxşı danışırsınız!|Çox sağ olun, hələ öyrənirəm.|Thank you very much, I'm still learning.|Большое спасибо, я ещё учусь.|Keçmiş olsun!|Bağlıdır, sabah gəlin.
w|Someone asks what you will do now with the language. Say you will continue.|Вас спрашивают, что дальше с языком. Скажите, что будете продолжать.|Bəs indi nə edəcəksiniz?|Hər gün davam edəcəyəm. / Davam edəcəyəm. / Hər gün danışacağam.|I will continue every day.|Буду продолжать каждый день.|davam~danisacag`,
say: `
Azərbaycanca danışa bilirəm!|I can speak Azerbaijani!|Я могу говорить по-азербайджански!|Azerice konuşabiliyorum!|1
Kömək etdiyiniz üçün sağ olun.|Thank you for helping.|Спасибо, что помогли.|Yardım ettiğiniz için sağ olun.|2
Uğurlar!|Good luck!|Удачи!|Başarılar!|9`,
hear: `
Çox sağ ol, əziyyət çəkdin.|Çox sağ olun, əziyyət çəkdiniz.|Thank you, you went to a lot of trouble.|Спасибо, вы так старались.
Allah köməyin olsun.|Allah köməyiniz olsun.|May God help you. (to someone working)|Бог в помощь.`,
story: {t: ["A new life", "Новая жизнь"], l: `
Anna Bakıya gələndə heç kimi tanımırdı.|When Anna came to Baku, she knew nobody.|Когда Анна приехала в Баку, она никого не знала.
Mağazada danışa bilmirdi, ona görə utanırdı.|She couldn't speak in the shop, so she was shy.|В магазине она не могла говорить и поэтому стеснялась.
Hər gün on beş dəqiqə azərbaycanca öyrəndi.|Every day she learnt Azerbaijani for fifteen minutes.|Каждый день она по пятнадцать минут учила азербайджанский.
Əvvəlcə qonşusu ilə, sonra satıcılarla danışdı.|First she talked with her neighbour, then with sellers.|Сначала она говорила с соседкой, потом с продавцами.
Tez-tez səhv edirdi, amma heç kim gülmürdü.|She often made mistakes, but nobody laughed.|Она часто ошибалась, но никто не смеялся.
Qırx gündən sonra qonşusu dedi: sən artıq bizimsən!|After forty days her neighbour said: you are one of us now!|Через сорок дней соседка сказала: ты теперь наша!
Anna çox xoşbəxt oldu.|Anna was very happy.|Анна была очень счастлива.`, q: `
Anna niyə utanırdı?|danışa bilmirdi|yorğun idi|pulu yox idi|Why was Anna shy?|Почему Анна стеснялась?
O, hər gün neçə dəqiqə öyrəndi?|on beş|qırx|beş|How many minutes a day did she learn?|Сколько минут в день она занималась?
Əvvəlcə kiminlə danışdı?|qonşusu ilə|satıcılarla|həkimlə|With whom did she talk first?|С кем она говорила сначала?`}
});
