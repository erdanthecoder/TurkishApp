DAY({
n: 22, title: ["Can and can't", "Могу и не могу"],
goal: ["Say what you can do and ask for permission.", "Говорить, что вы умеете, и просить разрешения."],
words: `
bacarmaq|to be able, to manage|уметь, справляться|becermek
üzmək|to swim|плавать|yüzmek
sürmək|to drive|водить, управлять|sürmek
bişirmək|to cook|готовить (еду)|pişirmek
mahnı|song|песня|şarkı
oynamaq|to play, to dance|играть, танцевать|oynamak
ödəmək|to pay|платить|ödemek
girmək|to enter|входить|girmek
icazə|permission|разрешение|izin
mümkün|possible|возможный|mümkün
bəlkə|maybe|может быть|belki
əlbəttə|of course|конечно|elbette`,
grammar: [
{h: ["Stem + a + bilmək", "Основа + a + bilmək"],
p: ["Two words: the verb with **-a** or **-ə**, then **bilmək** in any tense. Gəl**ə bilirəm**, I can come, gəl**ə bilmirəm**, I can't. After a vowel put in y: oxu**ya** bilirəm.",
"Два слова: глагол с **-a** или **-ə**, затем **bilmək** в нужном времени. Gəl**ə bilirəm**, могу прийти, gəl**ə bilmirəm**, не могу. После гласной вставьте y: oxu**ya** bilirəm."],
t: `Who~Кто|can~могу|can't~не могу
mən|gələ bilirəm|gələ bilmirəm
sən|gələ bilirsən|gələ bilmirsən
o|gələ bilir|gələ bilmir
biz|gələ bilirik|gələ bilmirik
siz|gələ bilirsiniz|gələ bilmirsiniz
onlar|gələ bilirlər|gələ bilmirlər`,
ex: `Mən üzə bilirəm.|I can swim.|Я умею плавать.
Bu gün gələ bilmirəm.|I can't come today.|Сегодня я не могу прийти.
Azərbaycanca oxuya bilirsən?|Can you read Azerbaijani?|Ты умеешь читать по-азербайджански?
Dünən gələ bilmədim.|I couldn't come yesterday.|Вчера я не смог прийти.`},
{h: ["May I?", "Можно мне?"],
p: ["For permission use **bilərəm**: Gir**ə bilərəm**? May I come in? The answer is **Olar** or **Əlbəttə**, and no is **Olmaz**.",
"Чтобы спросить разрешения, говорите **bilərəm**: Gir**ə bilərəm**? Можно войти? Ответ **Olar** или **Əlbəttə**, а «нельзя» будет **Olmaz**."],
ex: `Kartla ödəyə bilərəm?|May I pay by card?|Можно заплатить картой?
Burada otura bilərəm?|May I sit here?|Можно здесь сесть?
Olmaz, icazə yoxdur.|No, it's not allowed.|Нельзя, нет разрешения.`}],
dialog: {t: ["Can you cook?", "Ты умеешь готовить?"], l: `
A|Sən plov bişirə bilirsən?|Can you cook plov?|Ты умеешь готовить плов?
B|Yox, bacarmıram. Sən bacarırsan?|No, I can't. Can you?|Нет, не умею. А ты?
A|Hə, anam öyrətdi. Sabah gələ bilərsən?|Yes, my mother taught me. Can you come tomorrow?|Да, мама научила. Завтра сможешь прийти?
B|Sabah gələ bilmirəm. Şənbə olar?|I can't come tomorrow. Is Saturday OK?|Завтра не могу. В субботу можно?
A|Əlbəttə, birlikdə bişirərik.|Of course, we'll cook together.|Конечно, приготовим вместе.`},
note: ["**Olar** and **olmaz** solve half of daily life: may I, yes you may, no you may not. A softer no is **Vallah, bilmirəm**, honestly, I don't know, and it often means no.",
"**Olar** и **olmaz** решают половину повседневных дел: можно, можно, нельзя. Мягкое «нет» звучит как **Vallah, bilmirəm**, честно говоря, не знаю, и часто это отказ."],
quiz: `
Mən üz___ bilirəm.|ə,a,yə|I can swim.|Я умею плавать.|After ü comes ə.|После ü идёт ə.
O, bu gün gələ bil___.|mir,mır,ir deyil|She can't come today.|Сегодня она не может прийти.|No: bilmir.|Отрицание: bilmir.
Burada otur___ bilərəm?|a,ə,ya|May I sit here?|Можно здесь сесть?|After u comes a.|После u идёт a.
Kartla ödə___ bilərəm?|yə,ə,ya|May I pay by card?|Можно заплатить картой?|After a vowel comes y.|После гласной вставляется y.
Dünən yata bil___.|mədim,mirəm,mərəm|I couldn't sleep yesterday.|Вчера я не мог спать.|Yesterday needs the past.|Вчера требует прошедшего.
Siz maşın sürə bil___?|irsiniz,irəm,ir|Can you drive?|Вы умеете водить?|Siz takes -irsiniz.|Для siz окончание -irsiniz.`,
talk: `
c|You are at the door of an office.|Вы у двери кабинета.|Bəli?|Girə bilərəm?|May I come in?|Можно войти?|Çıxa bilmədim.|Mən qapıyam.
w|A friend invites you for tomorrow, but you can't come. Say so.|Друг зовёт вас на завтра, но вы не можете. Скажите это.|Sabah bizə gəl!|Bağışla, sabah gələ bilmirəm. / Sabah gələ bilmirəm. / Bağışla, gələ bilmərəm.|Sorry, I can't come tomorrow.|Извини, завтра не могу прийти.|gele,bilm`,
say: `
Girə bilərəm?|May I come in?|Можно войти?|Girebilir miyim?|2
Kartla ödəyə bilərəm?|May I pay by card?|Можно заплатить картой?|Kartla ödeyebilir miyim?|3
Gələ bilmirəm, bağışlayın.|I can't come, sorry.|Я не могу прийти, извините.|Gelemiyorum, kusura bakmayın.|2`,
hear: `
Kömək eləyim?|Kömək edim?|Shall I help you?|Помочь вам?
Burda olmaz.|Burada olmaz.|You can't do that here.|Здесь нельзя.`
});

DAY({
n: 23, title: ["Must, need, have to", "Должен, нужно, надо"],
goal: ["Say what is necessary at work and in offices.", "Говорить, что необходимо, на работе и в учреждениях."],
words: `
lazım|necessary, needed|нужный, нужно|lazım
vacib|important|важный|önemli
mütləq|definitely, without fail|обязательно|mutlaka
pasport|passport|паспорт|pasaport
ərizə|application (paper)|заявление|dilekçe, başvuru
imza|signature|подпись|imza
şəkil|picture, photo|фотография, картинка|resim, fotoğraf
doldurmaq|to fill in|заполнять|doldurmak
tələsmək|to hurry|спешить|acele etmek
bitirmək|to finish|заканчивать|bitirmek
idarə|office, authority|учреждение, управление|idare, daire
pulsuz|free of charge|бесплатный|ücretsiz`,
grammar: [
{h: ["Must: -malı or -məli", "Должен: -malı или -məli"],
p: ["Stem + **-malı** or **-məli** + person: get**məliyəm**, I must go. No is **-mamalı**: get**məməli**sən, you must not go.",
"Основа + **-malı** или **-məli** + лицо: get**məliyəm**, я должен идти. Отрицание **-mamalı**: get**məməli**sən, ты не должен идти."],
t: `Who~Кто|getmək|almaq
mən|getməliyəm|almalıyam
sən|getməlisən|almalısan
o|getməlidir|almalıdır
biz|getməliyik|almalıyıq
siz|getməlisiniz|almalısınız
onlar|getməlidirlər|almalıdırlar`,
ex: `İndi getməliyəm.|I must go now.|Мне пора идти.
Bu ərizəni doldurmalısınız.|You must fill in this application.|Вы должны заполнить это заявление.
Biz işi bu gün bitirməliyik.|We must finish the work today.|Мы должны закончить работу сегодня.`},
{h: ["It is needed: lazımdır", "Нужно: lazımdır"],
p: ["**Lazımdır** is even easier. For a thing: Mənə pasport **lazımdır**, I need a passport. For an action use the dictionary form: Getmək **lazımdır**, it is necessary to go.",
"**Lazımdır** ещё проще. О вещи: Mənə pasport **lazımdır**, мне нужен паспорт. О действии с формой из словаря: Getmək **lazımdır**, надо идти."],
ex: `Sizə nə lazımdır?|What do you need?|Что вам нужно?
İki şəkil lazımdır.|Two photos are needed.|Нужны две фотографии.
Tələsmək lazım deyil.|There is no need to hurry.|Спешить не нужно.`}],
dialog: {t: ["At the service centre", "В центре услуг"], l: `
A|Salam, mənə yaşayış icazəsi lazımdır.|Hello, I need a residence permit.|Здравствуйте, мне нужен вид на жительство.
B|Bu ərizəni doldurmalısınız.|You must fill in this application.|Вы должны заполнить это заявление.
A|Hansı sənədlər lazımdır?|Which documents are needed?|Какие документы нужны?
B|Pasport və iki şəkil.|A passport and two photos.|Паспорт и две фотографии.
A|Haraya imza atmalıyam?|Where must I sign?|Где я должен подписать?
B|Buraya. Mütləq oxuyun!|Here. Be sure to read it!|Здесь. Обязательно прочитайте!`},
note: ["Many state services are in one place called **ASAN xidmət**. **Asan** means easy. Take a number, wait for it on the screen, and say your sentence: **Mənə … lazımdır**.",
"Многие государственные услуги собраны в одном месте, **ASAN xidmət**. **Asan** значит «легко». Возьмите номер, ждите его на экране и скажите: **Mənə … lazımdır**."],
quiz: `
Mən indi get___.|məliyəm,malıyam,məlisən|I must go now.|Мне пора идти.|After e comes -məli, I: -yəm.|После e идёт -məli, я: -yəm.
Siz bu ərizəni doldur___.|malısınız,məlisiniz,malıyam|You must fill in this application.|Вы должны заполнить это заявление.|After u comes -malı.|После u идёт -malı.
Mən___ pasport lazımdır.|ə,i,də|I need a passport.|Мне нужен паспорт.|Needed to me: mənə.|Нужно мне: mənə.
Tələsmək lazım ___.|deyil,yox,yoxdur|There is no need to hurry.|Спешить не нужно.|Not needed: lazım deyil.|Не нужно: lazım deyil.
Biz işi bitir___.|məliyik,malıyıq,məliyəm|We must finish the work.|Мы должны закончить работу.|We: -məliyik.|Мы: -məliyik.
Onu unut___san.|mamalı,məməli,malı deyil|You must not forget it.|Ты не должен это забывать.|Must not, after u: -mamalı.|Не должен, после u: -mamalı.`,
talk: `
c|At the counter the clerk looks up.|Служащий за окном смотрит на вас.|Buyurun, sizə nə lazımdır?|Mənə bu sənəd lazımdır.|I need this document.|Мне нужен этот документ.|Mən sənəd deyiləm.|Dünən lazımdır.
w|It is late and you are visiting. Say that you must go.|Уже поздно, вы в гостях. Скажите, что вам пора идти.|Bir çay da için!|Sağ olun, getməliyəm. / Çox sağ olun, artıq getməliyəm. / Getməliyəm.|Thank you, I must go.|Спасибо, мне пора идти.|getmeliyem`,
say: `
Hansı sənədlər lazımdır?|Which documents are needed?|Какие документы нужны?|Hangi belgeler gerekli?|7
Haraya imza atım?|Where shall I sign?|Где подписать?|Nereye imza atayım?|7
Mənə kömək lazımdır.|I need help.|Мне нужна помощь.|Yardıma ihtiyacım var.|8`,
hear: `
Gözləmək lazımdı.|Gözləmək lazımdır.|You need to wait.|Нужно подождать.
Sənədiniz var?|Sənədiniz varmı?|Do you have your papers?|У вас есть документы?`
});

DAY({
n: 24, title: ["Wants and likes", "Желания и вкусы"],
goal: ["Say what you want to do and what you like.", "Говорить, что вы хотите делать и что вам нравится."],
words: `
xoşlamaq|to like|любить, нравиться|hoşlanmak
musiqi|music|музыка|müzik
idman|sport|спорт|spor
futbol|football|футбол|futbol
şəkil çəkmək|to take a photo|фотографировать|fotoğraf çekmek
gəzmək|to walk, to stroll|гулять|gezmek
dincəlmək|to rest, to relax|отдыхать|dinlenmek
qulaq asmaq|to listen|слушать|dinlemek
maraqlı|interesting|интересный|ilginç
darıxmaq|to be bored, to miss|скучать|sıkılmak, özlemek
asudə|free (time)|свободный (о времени)|boş (zaman)
birinci|first|первый|birinci`,
grammar: [
{h: ["I want to do it", "Хочу сделать"],
p: ["The dictionary form + **istəyirəm**: Dincəl**mək istəyirəm**, I want to rest. It works like in English and nothing changes.",
"Форма из словаря + **istəyirəm**: Dincəl**mək istəyirəm**, хочу отдохнуть. Всё как в русском, ничего не меняется."],
ex: `Çay içmək istəyirəm.|I want to drink tea.|Я хочу выпить чаю.
Nə yemək istəyirsən?|What do you want to eat?|Что ты хочешь поесть?
Futbol oynamaq istəmirəm.|I don't want to play football.|Я не хочу играть в футбол.
Səninlə danışmaq istəyirəm.|I want to talk with you.|Я хочу поговорить с тобой.`},
{h: ["I like it: xoşuma gəlir", "Мне нравится: xoşuma gəlir"],
p: ["Word for word: it comes to my pleasure. Only the middle changes: xoş**uma**, xoş**una**, xoş**unuza**. For loving something deeply use **sevirəm**. For an activity: Gəzmə**yi xoşlayıram**, I like walking.",
"Дословно «приходит мне в приятность». Меняется только середина: xoş**uma**, xoş**una**, xoş**unuza**. О сильной любви говорят **sevirəm**. О занятии: Gəzmə**yi xoşlayıram**, люблю гулять."],
t: `Who~Кому|likes it~нравится|doesn't~не нравится
mənim|xoşuma gəlir|xoşuma gəlmir
sənin|xoşuna gəlir|xoşuna gəlmir
onun|xoşuna gəlir|xoşuna gəlmir
bizim|xoşumuza gəlir|xoşumuza gəlmir
sizin|xoşunuza gəlir|xoşunuza gəlmir`,
ex: `Bu mahnı xoşuma gəlir.|I like this song.|Мне нравится эта песня.
Bakı xoşunuza gəlir?|Do you like Baku?|Вам нравится Баку?
Soyuq hava xoşuma gəlmir.|I don't like cold weather.|Мне не нравится холодная погода.
Gəzməyi xoşlayıram.|I like walking.|Я люблю гулять.`}],
dialog: {t: ["Free time", "Свободное время"], l: `
A|Asudə vaxtında nə edirsən?|What do you do in your free time?|Что ты делаешь в свободное время?
B|Musiqiyə qulaq asıram və gəzirəm. Bəs sən?|I listen to music and walk. And you?|Слушаю музыку и гуляю. А ты?
A|İdman xoşuma gəlir. Futbol oynayıram.|I like sport. I play football.|Мне нравится спорт. Я играю в футбол.
B|Sabah bulvarda gəzmək istəyirsən?|Do you want to walk on the boulevard tomorrow?|Хочешь завтра погулять по бульвару?
A|Çox istəyirəm! Saat neçədə?|I'd love to! At what time?|Очень хочу! Во сколько?`},
note: ["**Xoşuma gəldi** in the past is a nice thing to say after a meal, a film or a visit. People also ask visitors **Azərbaycan xoşunuza gəlir?** Have an answer ready: **Çox xoşuma gəlir!**",
"**Xoşuma gəldi** в прошедшем приятно сказать после обеда, фильма или визита. Приезжих всегда спрашивают **Azərbaycan xoşunuza gəlir?** Держите ответ наготове: **Çox xoşuma gəlir!**"],
quiz: `
Mən çay iç___ istəyirəm.|mək,maq,mə|I want to drink tea.|Я хочу выпить чаю.|To do, after i: -mək.|Делать, после i: -mək.
Bu mahnı mənim xoş___ gəlir.|uma,una,umuza|I like this song.|Мне нравится эта песня.|To my liking: xoşuma.|Мне: xoşuma.
Bakı sizin xoş___ gəlir?|unuza,uma,una|Do you like Baku?|Вам нравится Баку?|To your liking: xoşunuza.|Вам: xoşunuza.
O, futbol oyna___ istəmir.|maq,mək,yır|He doesn't want to play football.|Он не хочет играть в футбол.|To do, after a: -maq.|Делать, после a: -maq.
Gəzmə___ xoşlayıram.|yi,ni,yə|I like walking.|Я люблю гулять.|gəzmək + i: k becomes y.|gəzmək + i: k становится y.
Musiqi___ qulaq asıram.|yə,ni,də|I listen to music.|Я слушаю музыку.|You give ear to it: -yə.|Дословно «даю ухо чему»: -yə.`,
talk: `
c|A taxi driver asks if you like Baku.|Таксист спрашивает, нравится ли вам Баку.|Bakı xoşunuza gəlir?|Bəli, çox xoşuma gəlir!|Yes, I like it very much!|Да, очень нравится!|Bakıya gəlir.|Xeyr, mən taksiyəm.
w|A friend asks what you want to do in the evening. Say you want to rest or to walk.|Друг спрашивает, что вы хотите делать вечером. Скажите, что хотите отдохнуть или погулять.|Axşam nə etmək istəyirsən?|Dincəlmək istəyirəm. / Gəzmək istəyirəm.|I want to rest.|Я хочу отдохнуть.|dincelmek~gezmek,isteyirem`,
say: `
Azərbaycan çox xoşuma gəlir.|I like Azerbaijan very much.|Мне очень нравится Азербайджан.|Azerbaycan çok hoşuma gidiyor.|0
Şəkil çəkə bilərəm?|May I take a photo?|Можно сфотографировать?|Fotoğraf çekebilir miyim?|2
Azərbaycanca danışmaq istəyirəm.|I want to speak Azerbaijani.|Я хочу говорить по-азербайджански.|Azerice konuşmak istiyorum.|1`,
hear: `
Xoşuna gəlir?|Xoşuna gəlirmi?|Do you like it?|Тебе нравится?
Nə istiyirsən?|Nə istəyirsən?|What do you want?|Что ты хочешь?`
});

DAY({
n: 25, title: ["Body and health", "Тело и здоровье"],
goal: ["Tell a doctor or pharmacist what is wrong.", "Объяснить врачу или аптекарю, что болит."],
words: `
baş|head|голова|baş
qarın|stomach, belly|живот|karın
boğaz|throat|горло|boğaz
diş|tooth|зуб|diş
göz|eye|глаз|göz
əl|hand|рука (кисть)|el
ayaq|foot, leg|нога|ayak
ağrımaq|to hurt|болеть|ağrımak
dərman|medicine|лекарство|ilaç
qızdırma|fever, temperature|температура (жар)|ateş
öskürək|cough|кашель|öksürük
sağlam|healthy|здоровый|sağlıklı`,
grammar: [
{h: ["My head hurts", "У меня болит голова"],
p: ["The part of the body gets **my** or **your** and then **ağrıyır**: Baş**ım ağrıyır**. The doctor asks **Haranız ağrıyır?** Where does it hurt? Watch **qarın**: qar**nım**.",
"Часть тела получает окончание «мой» или «ваш», затем **ağrıyır**: Baş**ım ağrıyır**. Врач спросит **Haranız ağrıyır?** Где болит? Внимание, **qarın**: qar**nım**."],
t: `Part~Часть тела|my… hurts~у меня болит
baş|başım ağrıyır
boğaz|boğazım ağrıyır
qarın|qarnım ağrıyır
diş|dişim ağrıyır
ayaq|ayağım ağrıyır`,
ex: `Başım ağrıyır.|I have a headache.|У меня болит голова.
Uşağın qarnı ağrıyır.|The child has a stomach ache.|У ребёнка болит живот.
Haranız ağrıyır?|Where does it hurt?|Где у вас болит?
Qızdırmam var.|I have a fever.|У меня температура.`},
{h: ["How long: -dır ki", "Сколько времени: -dır ki"],
p: ["To say since when, use the time + **-dır**: Üç gün**dür** xəstəyəm, I have been ill for three days. How often: **gündə iki dəfə**, twice a day.",
"Чтобы сказать «уже столько времени», добавьте **-dır**: Üç gün**dür** xəstəyəm, болею уже три дня. Как часто: **gündə iki dəfə**, два раза в день."],
ex: `İki gündür öskürürəm.|I have been coughing for two days.|Я кашляю уже два дня.
Bu dərmanı gündə üç dəfə için.|Take this medicine three times a day.|Принимайте это лекарство три раза в день.
Yeməkdən sonra için.|Take it after food.|Принимайте после еды.`}],
dialog: {t: ["At the doctor's", "У врача"], l: `
A|Buyurun, nə olub?|Please, what is the matter?|Слушаю вас, что случилось?
B|Boğazım ağrıyır, qızdırmam var.|My throat hurts, I have a fever.|Болит горло, температура.
A|Neçə gündür?|For how many days?|Сколько дней?
B|İki gündür. Başım da ağrıyır.|Two days. My head hurts too.|Два дня. Голова тоже болит.
A|Ağzınızı açın. Bu dərmanı gündə üç dəfə için.|Open your mouth. Take this medicine three times a day.|Откройте рот. Это лекарство три раза в день.
B|Yeməkdən əvvəl, yoxsa sonra?|Before food or after?|До еды или после?`},
note: ["To someone who is ill say **Keçmiş olsun!** or **Allah şəfa versin!** The ambulance is **103**, and the general emergency number is **112**. Short: **Təcili yardım lazımdır!**",
"Больному говорят **Keçmiş olsun!** или **Allah şəfa versin!** Скорая помощь **103**, единый номер спасения **112**. Коротко: **Təcili yardım lazımdır!**"],
quiz: `
Mənim baş___ ağrıyır.|ım,ın,ı|I have a headache.|У меня болит голова.|My: -ım.|Мой: -ım.
Sizin hara___ ağrıyır?|nız,mız,m|Where does it hurt?|Где у вас болит?|Your: -nız.|Ваш: -nız.
Üç gün___ xəstəyəm.|dür,də,dən|I have been ill for three days.|Я болею уже три дня.|For so long already: -dür.|Уже столько времени: -dür.
Uşağın qızdırma___ var.|sı,ı,m|The child has a fever.|У ребёнка температура.|His, after a vowel: -sı.|Его, после гласной: -sı.
Bu dərmanı gün___ iki dəfə için.|də,ə,dür|Take this medicine twice a day.|Принимайте это лекарство два раза в день.|In a day: gündə.|В день: gündə.
Yemək___ sonra için.|dən,də,ə|Take it after food.|Принимайте после еды.|After something: -dən sonra.|После чего-то: -dən sonra.`,
talk: `
c|A friend coughs and has a fever.|Друг кашляет, у него температура.|Xəstəyəm, qızdırmam var.|Keçmiş olsun!|Get well soon!|Выздоравливай!|Təbrik edirəm!|Nuş olsun!
w|You are at the pharmacy with a headache. Say what is wrong.|Вы в аптеке, болит голова. Скажите, что с вами.|Buyurun, nə lazımdır?|Başım ağrıyır, dərman var? / Başım ağrıyır.|I have a headache, do you have medicine?|У меня болит голова, есть лекарство?|basim,agriyir`,
say: `
Mənə həkim lazımdır.|I need a doctor.|Мне нужен врач.|Doktora ihtiyacım var.|6
Buram ağrıyır.|It hurts here.|Болит вот здесь.|Buram ağrıyor.|6
Təcili yardım çağırın!|Call an ambulance!|Вызовите скорую!|Ambulans çağırın!|8`,
hear: `
Haran ağrıyır?|Haran ağrıyır?|Where does it hurt?|Где болит?
Keçmiş olsun.|Keçmiş olsun.|Get well soon.|Выздоравливайте.`
});

DAY({
n: 26, title: ["In a restaurant", "В ресторане"],
goal: ["Order food, say with or without, ask for the bill.", "Заказывать еду, говорить «с» и «без», просить счёт."],
words: `
menyu|menu|меню|menü
şorba|soup|суп|çorba
toyuq|chicken|курица|tavuk
balıq|fish|рыба|balık
düyü|rice|рис|pirinç
duz|salt|соль|tuz
istiot|pepper|перец (молотый)|karabiber
meyvə|fruit|фрукты|meyve
dadlı|tasty|вкусный|lezzetli
sifariş|order|заказ|sipariş
hesab|bill, account|счёт|hesap
ac|hungry|голодный|aç`,
grammar: [
{h: ["With and without: -lı and -sız", "С и без: -lı и -sız"],
p: ["**Süd**lü çay is tea with milk, **şəkər**siz çay is tea without sugar. The endings follow harmony: -lı, -li, -lu, -lü and -sız, -siz, -suz, -süz.",
"**Süd**lü çay это чай с молоком, **şəkər**siz çay без сахара. Окончания подчиняются гармонии: -lı, -li, -lu, -lü и -sız, -siz, -suz, -süz."],
t: `Thing~Вещь|with~с|without~без
şəkər|şəkərli|şəkərsiz
duz|duzlu|duzsuz
ət|ətli|ətsiz
süd|südlü|südsüz
qaz|qazlı|qazsız`,
ex: `Şəkərsiz çay, zəhmət olmasa.|Tea without sugar, please.|Чай без сахара, пожалуйста.
Qazsız su var?|Do you have still water?|Есть вода без газа?
Ətsiz yemək istəyirəm.|I want a dish without meat.|Я хочу блюдо без мяса.`},
{h: ["Together with: ilə or -la", "Вместе с: ilə или -la"],
p: ["For with a person or by means of something say **ilə**, usually joined as **-la** or **-lə**: dostum**la**, with my friend, maşın**la**, by car. After a vowel it stays apart or becomes **-yla**.",
"«С кем» и «чем» это **ilə**, обычно слитно **-la** или **-lə**: dostum**la**, с другом, maşın**la**, на машине. После гласной пишут отдельно или **-yla**."],
ex: `Dostumla gəldim.|I came with my friend.|Я пришёл с другом.
Taksi ilə gedirik.|We are going by taxi.|Мы едем на такси.
Düyü ilə toyuq istəyirəm.|I want chicken with rice.|Я хочу курицу с рисом.
Səninlə gedə bilərəm?|May I go with you?|Можно пойти с тобой?`}],
dialog: {t: ["Ordering dinner", "Заказ ужина"], l: `
A|Xoş gəlmisiniz! Neçə nəfərsiniz?|Welcome! How many are you?|Добро пожаловать! Сколько вас?
B|İki nəfərik. Menyu olar?|Two. May we have the menu?|Двое. Можно меню?
A|Buyurun. Nə sifariş edirsiniz?|Here you are. What would you like to order?|Пожалуйста. Что будете заказывать?
B|Bir şorba, bir də düyü ilə balıq.|One soup and one fish with rice.|Один суп и рыбу с рисом.
A|İçməyə nə istəyirsiniz?|What would you like to drink?|Что будете пить?
B|Qazsız su. Və hesabı gətirin, zəhmət olmasa.|Still water. And bring the bill, please.|Воду без газа. И принесите счёт, пожалуйста.`},
note: ["Try **plov**, **dolma**, **qutab** and **düşbərə**. To the cook say **Əlinizə sağlıq!**, health to your hands. In many places a service charge is already in the bill, so look for **xidmət haqqı**.",
"Попробуйте **plov**, **dolma**, **qutab** и **düşbərə**. Повару скажите **Əlinizə sağlıq!**, здоровья вашим рукам. Во многих местах обслуживание уже включено в счёт, ищите строку **xidmət haqqı**."],
quiz: `
Şəkər___ çay, zəhmət olmasa.|siz,sız,süz|Tea without sugar, please.|Чай без сахара, пожалуйста.|Without, after ə: -siz.|Без, после ə: -siz.
Süd___ qəhvə istəyirəm.|lü,li,lu|I want coffee with milk.|Я хочу кофе с молоком.|With, after ü: -lü.|С, после ü: -lü.
Dostum___ gəldim.|la,lə,da|I came with my friend.|Я пришёл с другом.|Together with, after u: -la.|Вместе с, после u: -la.
Şorba çox duz___dur.|lu,lü,suz|The soup is very salty.|Суп очень солёный.|With salt: duzlu.|С солью: duzlu.
Hesab___ gətirin, zəhmət olmasa.|ı,i,a|Bring the bill, please.|Принесите счёт, пожалуйста.|The exact thing: -ı.|Определённый предмет: -ı.
Qaz___ su var?|sız,siz,suz|Do you have still water?|Есть вода без газа?|Without, after a: -sız.|Без, после a: -sız.`,
talk: `
c|The waiter comes after your meal.|После еды подходит официант.|Başqa nə istəyirsiniz?|Hesab, zəhmət olmasa.|The bill, please.|Счёт, пожалуйста.|Mən hesabam.|Xoş gəlmisiniz!
w|The waiter asks about your tea. Ask for tea without sugar.|Официант спрашивает про чай. Попросите чай без сахара.|Çay necə olsun?|Şəkərsiz, zəhmət olmasa. / Şəkərsiz çay, zəhmət olmasa.|Without sugar, please.|Без сахара, пожалуйста.|sekersiz`,
say: `
Hesab, zəhmət olmasa.|The bill, please.|Счёт, пожалуйста.|Hesap, lütfen.|5
Bu yeməkdə ət var?|Is there meat in this dish?|В этом блюде есть мясо?|Bu yemekte et var mı?|5
Çox dadlıdır!|It's very tasty!|Очень вкусно!|Çok lezzetli!|5`,
hear: `
Nə içirsiz?|Nə içirsiniz?|What will you drink?|Что будете пить?
Acı olsun?|Acı olsun?|Would you like it spicy?|Сделать острым?`
});

DAY({
n: 27, title: ["Better, cheaper, the best", "Лучше, дешевле, самый лучший"],
goal: ["Compare things and buy clothes.", "Сравнивать вещи и покупать одежду."],
words: `
paltar|clothes|одежда|giysi, elbise
köynək|shirt|рубашка|gömlek
şalvar|trousers|брюки|pantolon
ayaqqabı|shoes|обувь|ayakkabı
gödəkçə|jacket|куртка|ceket, mont
ölçü|size|размер|beden, ölçü
geymək|to wear, to put on|носить, надевать|giymek
dəyişmək|to change, to exchange|менять, обменивать|değiştirmek
uzun|long|длинный|uzun
qısa|short|короткий|kısa
daha|more|более, ещё|daha
ən|the most|самый|en`,
grammar: [
{h: ["More: daha. The most: ən", "Более: daha. Самый: ən"],
p: ["Put **daha** or **ən** in front: **daha ucuz**, cheaper, **ən ucuz**, the cheapest. Compared **with** something takes **-dan**: Bu, on**dan** ucuzdur, this is cheaper than that. Then daha is not needed.",
"Поставьте впереди **daha** или **ən**: **daha ucuz**, дешевле, **ən ucuz**, самый дешёвый. «Чем» выражается через **-dan**: Bu, on**dan** ucuzdur, это дешевле того. Тогда daha не нужно."],
t: `Word~Слово|more~более|the most~самый
yaxşı|daha yaxşı|ən yaxşı
böyük|daha böyük|ən böyük
baha|daha baha|ən baha
yaxın|daha yaxın|ən yaxın`,
ex: `Daha ucuzu var?|Is there a cheaper one?|Есть подешевле?
Bu köynək ondan yaxşıdır.|This shirt is better than that one.|Эта рубашка лучше той.
Bakı ən böyük şəhərdir.|Baku is the biggest city.|Баку самый большой город.
Metro avtobusdan tezdir.|The metro is quicker than the bus.|Метро быстрее автобуса.`},
{h: ["Too much, as much as", "Слишком, такой же"],
p: ["**Çox** also means too: Bu, mənə **çox** böyükdür, this is too big for me. The same as: **kimi** or **qədər**: Dağ **kimi**, like a mountain.",
"**Çox** значит и «слишком»: Bu, mənə **çox** böyükdür, это мне слишком велико. «Как»: **kimi** или **qədər**: Dağ **kimi**, как гора."],
ex: `Bu şalvar mənə çox uzundur.|These trousers are too long for me.|Эти брюки мне слишком длинные.
Süd kimi ağdır.|It is as white as milk.|Белый как молоко.`}],
dialog: {t: ["Trying on a jacket", "Примерка куртки"], l: `
A|Bu gödəkçəni geyə bilərəm?|May I try on this jacket?|Можно примерить эту куртку?
B|Əlbəttə. Ölçünüz neçədir?|Of course. What is your size?|Конечно. Какой у вас размер?
A|Qırx səkkiz. Bu, mənə böyükdür. Daha kiçiyi var?|Forty-eight. This is big for me. Is there a smaller one?|Сорок восьмой. Эта мне велика. Есть поменьше?
B|Buyurun, bu, ondan kiçikdir.|Here you are, this is smaller than that.|Пожалуйста, эта меньше той.
A|Yaxşıdır, amma bahadır. Endirim olacaq?|It's good but expensive. Will there be a discount?|Хорошая, но дорогая. Скидка будет?
B|Sizin üçün on faiz.|For you, ten percent.|Для вас десять процентов.`},
note: ["When you try something on, people say **Mübarək olsun!** for a new thing, and **Yaraşır!** It suits you! To keep your options open say **Fikirləşərəm**, I'll think about it.",
"Когда вы покупаете новую вещь, говорят **Mübarək olsun!** А если идёт: **Yaraşır!** Вам идёт! Чтобы не решать сразу, скажите **Fikirləşərəm**, я подумаю."],
quiz: `
Bu, on___ ucuzdur.|dan,da,a|This is cheaper than that.|Это дешевле того.|Than: -dan.|Чем: -dan.
Bu, ___ böyük mağazadır.|ən,daha çox,heç|This is the biggest shop.|Это самый большой магазин.|The most: ən.|Самый: ən.
Daha ucuz___ var?|u,dur,dan|Is there a cheaper one?|Есть подешевле?|A cheaper one: ucuzu.|Дешевле из них: ucuzu.
Metro avtobus___ tezdir.|dan,dən,a|The metro is quicker than the bus.|Метро быстрее автобуса.|Than, after u: -dan.|Чем, после u: -dan.
Bu şalvar mən___ uzundur.|ə,i,dən|These trousers are long for me.|Эти брюки мне длинные.|For me: mənə.|Мне: mənə.
Süd ___ ağdır.|kimi,üçün,dan|It is as white as milk.|Белый как молоко.|Like: kimi.|Как: kimi.`,
talk: `
c|The seller shows you a shirt that is too big.|Продавец показывает рубашку, она вам велика.|Necədir?|Böyükdür, daha kiçiyi var?|It's big, is there a smaller one?|Велика, есть поменьше?|Mən kiçikəm.|Çox dadlıdır!
w|You like shoes but they cost too much. Ask for cheaper ones.|Вам нравятся туфли, но они дорогие. Спросите подешевле.|Yüz iyirmi manat.|Daha ucuzu var? / Çox bahadır, daha ucuzu var?|Is there a cheaper one?|Есть подешевле?|ucuz`,
say: `
Daha ucuzu var?|Is there a cheaper one?|Есть подешевле?|Daha ucuzu var mı?|3
Bunu geyib baxa bilərəm?|May I try this on?|Можно это примерить?|Bunu deneyebilir miyim?|3
Bunu dəyişmək istəyirəm.|I want to exchange this.|Я хочу это обменять.|Bunu değiştirmek istiyorum.|3`,
hear: `
Ən ucuzu budu.|Ən ucuzu budur.|This is the cheapest.|Это самое дешёвое.
Ölçünüz neçədi?|Ölçünüz neçədir?|What is your size?|Какой у вас размер?`
});

DAY({
n: 28, test: 1, title: ["Week 4 test", "Тест недели 4"],
goal: ["Handle a full day in the city by yourself.", "Провести целый день в городе самостоятельно."],
words: `
mərkəz|centre|центр|merkez
park|park|парк|park
muzey|museum|музей|müze
körpü|bridge|мост|köprü
turist|tourist|турист|turist
xəritə|map|карта (местности)|harita
yanında|next to|рядом с|yanında
qarşısında|opposite, in front of|напротив, перед|karşısında`,
grammar: [
{h: ["Next to, behind, inside", "Рядом, за, внутри"],
p: ["These work like **Leyla's car**: the place takes -ın, then comes the position word: bank**ın yanında**, next to the bank. After mənim: mənim **yanımda**, next to me.",
"Они работают как **машина Лейлы**: место получает -ın, потом слово положения: bank**ın yanında**, рядом с банком. С mənim: mənim **yanımda**, рядом со мной."],
t: `Where~Где|Azerbaijani~По-азербайджански
next to~рядом с|evin yanında
in front of~перед|evin qarşısında
behind~за|evin arxasında
inside~внутри|evin içində
under~под|masanın altında
on top of~на|masanın üstündə
between~между|iki evin arasında`,
ex: `Muzey parkın yanındadır.|The museum is next to the park.|Музей рядом с парком.
Metronun qarşısında gözləyirəm.|I am waiting in front of the metro.|Я жду перед метро.
Açar kitabın altındadır.|The key is under the book.|Ключ под книгой.
Mağaza bankın arxasındadır.|The shop is behind the bank.|Магазин за банком.`}],
dialog: {t: ["Meeting in the centre", "Встреча в центре"], l: `
A|Haradasan? Mən muzeyin qarşısındayam.|Where are you? I'm in front of the museum.|Ты где? Я перед музеем.
B|Mən hələ metrodayam. On dəqiqəyə gəlirəm.|I'm still in the metro. I'll be there in ten minutes.|Я ещё в метро. Буду через десять минут.
A|Yaxşı. Kafe parkın yanındadır, orada gözləyirəm.|OK. The café is next to the park, I'll wait there.|Хорошо. Кафе рядом с парком, жду там.
B|Mənə bir çay sifariş edə bilərsən?|Can you order me a tea?|Можешь заказать мне чай?
A|Əlbəttə. Şəkərli, yoxsa şəkərsiz?|Of course. With sugar or without?|Конечно. С сахаром или без?
B|Şəkərsiz. Tələsirəm, gəldim!|Without. I'm hurrying, I'm coming!|Без. Спешу, уже иду!`},
note: ["**Gəldim!** I came! is what people shout when they are still **on the way**. In the same way **getdim** can mean I'm off now.",
"**Gəldim!** Я пришёл! кричат, когда ещё **только идут**. Так же **getdim** может значить «ну, я пошёл»."],
quiz: `
Muzey park___ yanındadır.|ın,ı,da|The museum is next to the park.|Музей рядом с парком.|The place takes -ın.|Место получает -ın.
Mən sənə kömək et___.|məliyəm,malıyam,mək|I must help you.|Я должен тебе помочь.|After e comes -məliyəm.|После e идёт -məliyəm.
O, bu gün gəl___ bilmir.|ə,a,mək|He can't come today.|Сегодня он не может прийти.|gəl + ə bilmir.|gəl + ə bilmir.
Bu küçə o küçə___ uzundur.|dən,dan,yə|This street is longer than that one.|Эта улица длиннее той.|Than, after ə: -dən.|Чем, после ə: -dən.
Bu şəhər xoşu___ gəlir.|ma,na,muza|I like this city. (say it about yourself)|Мне нравится этот город.|To my liking: xoşuma.|Мне: xoşuma.
Açar kitabın alt___dır.|ında,ı,ından|The key is under the book.|Ключ под книгой.|Under: altında.|Под: altında.`,
talk: `
c|A friend can't find you in the centre.|Друг не может найти вас в центре.|Haradasan?|Metronun qarşısındayam.|I'm in front of the metro.|Я перед метро.|Metroya gəldi.|Metro yaxşıdır.
w|A tourist asks you where the museum is. Say it is next to the park.|Турист спрашивает, где музей. Скажите, что рядом с парком.|Bağışlayın, muzey haradadır?|Muzey parkın yanındadır. / Parkın yanındadır. / Parkın yanında.|It is next to the park.|Рядом с парком.|parkin,yaninda`,
say: `
Metro haradadır?|Where is the metro?|Где метро?|Metro nerede?|4
Bu yerə necə gedə bilərəm?|How can I get to this place?|Как мне добраться до этого места?|Bu yere nasıl gidebilirim?|4
Yolda qalmışam.|I'm stuck on the way.|Я застрял в дороге.|Yolda kaldım.|4`,
hear: `
Elə bu qədər?|Elə bu qədər?|Is that all?|Это всё?
Endirim eləyərik.|Endirim edərik.|We'll give you a discount.|Сделаем скидку.`,
story: {t: ["A day in the Old City", "День в Старом городе"], l: `
Şənbə günü Anna İçərişəhərə getdi.|On Saturday Anna went to the Old City.|В субботу Анна поехала в Старый город.
Dar küçələrdə gəzdi və şəkil çəkdi.|She walked in the narrow streets and took photos.|Она гуляла по узким улицам и фотографировала.
Qız qalası çox xoşuna gəldi.|She liked the Maiden Tower very much.|Ей очень понравилась Девичья башня.
Sonra yolu itirdi, telefonu da işləmədi.|Then she lost her way, and her phone didn't work.|Потом она заблудилась, а телефон не работал.
Bir qoca kişidən soruşdu: metro haradadır?|She asked an old man: where is the metro?|Она спросила старика: где метро?
Kişi onunla metroya qədər getdi.|The man went with her to the metro.|Он дошёл с ней до метро.
Anna dedi: çox sağ olun, azərbaycanlılar yaxşı insanlardır!|Anna said: thank you, Azerbaijanis are good people!|Анна сказала: большое спасибо, азербайджанцы хорошие люди!`, q: `
Anna nə vaxt getdi?|şənbə günü|bazar günü|cümə günü|When did Anna go?|Когда Анна поехала?
Onun nəyi işləmədi?|telefonu|saatı|kartı|What of hers did not work?|Что у неё не работало?
Kişi nə etdi?|metroya qədər getdi|taksi çağırdı|xəritə verdi|What did the man do?|Что сделал старик?`}
});
