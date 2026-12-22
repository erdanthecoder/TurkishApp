DAY({
n: 22, title: ["Commands, let's, shall I?", "Приказы, «давай» и «сделать ли мне?»"],
goal: ["Tell people what to do politely and make suggestions.", "Вежливо просить что-то сделать и предлагать."],
words: `
durmak|to stop, to stand|останавливаться, стоять|dayanmaq, durmaq
haydi|come on, let's go|давай, ну|gəl, haydı
dikkat etmek|to pay attention, to be careful|быть внимательным|diqqət etmək
acele etmek|to hurry|спешить|tələsmək
tekrar|again|снова, ещё раз|təkrar, yenə
sessiz|quiet|тихий, тихо|sakit
yasak|forbidden|запрещено|qadağan
çekmek|to pull, to withdraw (money)|тянуть, снимать (деньги)|çəkmək
itmek|to push|толкать|itələmək
imzalamak|to sign|подписывать|imzalamaq
doldurmak|to fill, to fill in|заполнять|doldurmaq
göndermek|to send|отправлять|göndərmək
kimlik|ID card, identity|удостоверение личности|şəxsiyyət vəsiqəsi
pasaport|passport|паспорт|pasport
banka|bank|банк|bank
birisi|somebody|кто-то|kimsə`,
grammar: [
{h: ["Commands", "Повелительное наклонение"],
p: ["To a friend, use the bare stem: **Gel! Bak!** To a stranger or several people, add **-(y)In**: **Gelin! Bakın!** On signs you will see the very formal **-(y)InIz**: **Çekiniz** (pull), **İtiniz** (push). For \"don't\", add **-mA**: **Gelme! Gelmeyin!**",
"Другу говорят просто основу: **Gel! Bak!** Незнакомому или нескольким людям добавляют **-(y)In**: **Gelin! Bakın!** На табличках пишут очень вежливое **-(y)InIz**: **Çekiniz** (на себя), **İtiniz** (от себя). «Не делай» это **-mA**: **Gelme! Gelmeyin!**"],
t: `sen|siz|Don't! (sen)~Не…! (ты)|Don't! (siz)~Не…! (вы)
gel|gelin|gelme|gelmeyin
otur|oturun|oturma|oturmayın
oku|okuyun|okuma|okumayın
git|gidin|gitme|gitmeyin`,
ex: `Lütfen bekleyin.|Please wait.|Подождите, пожалуйста.
Unutma!|Don't forget!|Не забудь!
Buraya imzalayın.|Sign here.|Подпишите здесь.
Dikkat edin!|Be careful!|Осторожно!`},
{h: ["Let me, let's: -(y)AyIm, -(y)AlIm", "Давай я, давайте мы: -(y)AyIm, -(y)AlIm"],
p: ["**-(y)AyIm** = let me, **-(y)AlIm** = let's. As a question they mean \"Shall I?\" and \"Shall we?\".",
"**-(y)AyIm** = давай я, **-(y)AlIm** = давайте. С вопросом получается «Мне сделать?» и «Сделаем?»."],
t: `Verb~Глагол|Let me~Давай я|Let's~Давайте
gitmek|gideyim|gidelim
yapmak|yapayım|yapalım
okumak|okuyayım|okuyalım`,
ex: `Hadi gidelim!|Come on, let's go!|Давай, пошли!
Pencereyi açayım mı?|Shall I open the window?|Мне открыть окно?
Ne yapalım?|What shall we do?|Что будем делать?
Çay içelim mi?|Shall we have tea?|Попьём чаю?`},
{h: ["Let him, may he: -sIn", "Пусть он: -sIn"],
p: ["**-sIn** is used for a third person: **Gelsin** = Let him come. Many everyday wishes use it: **Geçmiş olsun**, **Kolay gelsin**.",
"**-sIn** говорят о третьем лице: **Gelsin** = Пусть придёт. На нём построены многие пожелания: **Geçmiş olsun**, **Kolay gelsin**."],
ex: `Ali de gelsin.|Let Ali come too.|Пусть Али тоже придёт.
Kolay gelsin!|May it come easily! (said to someone working)|Лёгкой работы! (говорят тому, кто работает)
Geçmiş olsun.|Get well soon.|Выздоравливайте.`}],
dialog: {t: ["At the bank", "В банке"], l: `
A|Buyurun, oturun. Nasıl yardımcı olayım?|Please sit down. How shall I help?|Садитесь, пожалуйста. Чем могу помочь?
B|Hesap açmak istiyorum.|I want to open an account.|Я хочу открыть счёт.
A|Pasaportunuzu verin, lütfen.|Give me your passport, please.|Дайте паспорт, пожалуйста.
B|Buyurun. Bu formu doldurayım mı?|Here you are. Shall I fill in this form?|Вот. Мне заполнить эту форму?
A|Evet, doldurun ve buraya imzalayın.|Yes, fill it in and sign here.|Да, заполните и подпишите здесь.
B|Tamam. Biraz yavaş konuşun, lütfen.|OK. Please speak a little slowly.|Хорошо. Говорите чуть медленнее, пожалуйста.`},
az: ["Commands are nearly identical: **gəl, gəlin, gəlmə, gəlməyin**. \"Let's go\" is **gedək** (the ending is **-ək/-aq**, not -elim). To hurry is **tələsmək**. An ID card is **şəxsiyyət vəsiqəsi**: offices ask for it all the time.",
"Команды почти одинаковы: **gəl, gəlin, gəlmə, gəlməyin**. «Пошли!» будет **gedək** (окончание **-ək/-aq**, а не -elim). Спешить это **tələsmək**. Удостоверение личности **şəxsiyyət vəsiqəsi**: его постоянно спрашивают в учреждениях."],
quiz: `
Lütfen otur___.|un,ın,sun|Please sit down. (polite)|Садитесь, пожалуйста.|siz command: -In; u gives u.|Команда на «вы»: -In; u даёт u.
Çocuklar, koş___!|mayın,meyin,mıyor|Children, don't run!|Дети, не бегайте!|-mA + yIn; o gives a.|-mA + yIn; o даёт a.
Hadi sinemaya gid___!|elim,eyim,in|Let's go to the cinema!|Пойдём в кино!|Let's = -(y)AlIm.|Давайте = -(y)AlIm.
Sana yardım ed___ mi?|eyim,elim,in|Shall I help you?|Тебе помочь?|Shall I = -(y)AyIm mI.|Мне сделать? = -(y)AyIm mI.
Ayşe de gel___.|sin,in,sun|Let Ayşe come too.|Пусть Айше тоже придёт.|Third person = -sIn.|Третье лицо = -sIn.
Kapıda "İtiniz": kapıyı ___.|push (толкать),pull (тянуть),close (закрыть)|A door says "İtiniz".|На двери написано «İtiniz».|itmek = to push, çekmek = to pull.|itmek = толкать, çekmek = тянуть.`
});

DAY({
n: 23, title: ["Can and can't", "Могу и не могу"],
goal: ["Say what you can do and ask for permission.", "Говорить, что вы умеете, и просить разрешения."],
words: `
yüzmek|to swim|плавать|üzmək
koşmak|to run|бегать|qaçmaq
taşımak|to carry|носить, нести|daşımaq
tamir etmek|to repair|чинить|təmir etmək
değiştirmek|to change, to exchange|менять|dəyişmək, dəyişdirmək
duymak|to hear|слышать|eşitmək
hatırlamak|to remember|помнить, вспоминать|xatırlamaq, yada salmaq
açıklamak|to explain|объяснять|izah etmək
kaybetmek|to lose|терять|itirmək
nasıl|how|как|necə
hızlı|fast|быстрый, быстро|sürətli, tez
kolaylık|ease, convenience|лёгкость, удобство|asanlıq, rahatlıq
dil|language, tongue|язык|dil
kelime|word|слово|söz, kəlmə
cümle|sentence|предложение|cümlə
soru|question|вопрос|sual`,
grammar: [
{h: ["Can: -(y)Abil", "Мочь: -(y)Abil"],
p: ["Add **-(y)Abil** to the stem and then a tense, most often the aorist: yap**abil**irim = I can do it. **-bil never changes**. It covers \"can\", \"be able to\" and \"may\".",
"К основе добавляют **-(y)Abil**, а потом время, чаще всего аорист: yap**abil**irim = я могу сделать. **-bil никогда не меняется**. Это и «могу», и «умею», и «можно»."],
t: `Person~Лицо|gelmek|yapmak
ben|gelebilirim|yapabilirim
sen|gelebilirsin|yapabilirsin
o|gelebilir|yapabilir
biz|gelebiliriz|yapabiliriz
siz|gelebilirsiniz|yapabilirsiniz
onlar|gelebilirler|yapabilirler`,
ex: `Türkçe konuşabilirim.|I can speak Turkish.|Я могу говорить по-турецки.
Yarın gelebilirim.|I can come tomorrow.|Я могу прийти завтра.
Yağmur yağabilir.|It may rain.|Может пойти дождь.`},
{h: ["Can't: -(y)AmA", "Не мочь: -(y)AmA"],
p: ["In the negative **bil disappears**: yap**a**mam = I can't do it. Compare: yap**mam** = I don't do it, yap**amam** = I can't do it. One vowel makes the difference, so pronounce it clearly.",
"В отрицании **bil исчезает**: yap**a**mam = я не могу сделать. Сравните: yap**mam** = я не делаю, yap**amam** = я не могу. Вся разница в одной гласной, произносите её чётко."],
t: `don't~не делаю|can't~не могу
gelmem|gelemem
yapmam|yapamam
gelmiyorum|gelemiyorum
gelmedim|gelemedim`,
ex: `Yarın gelemem.|I can't come tomorrow.|Завтра я не могу прийти.
Seni duyamıyorum.|I can't hear you.|Я тебя не слышу.
Dün uyuyamadım.|I couldn't sleep yesterday.|Вчера я не мог уснуть.
Anahtarımı bulamıyorum.|I can't find my key.|Не могу найти свой ключ.`},
{h: ["May I? Could you?", "Можно? Не могли бы вы?"],
p: ["**-(y)Abilir miyim?** = May I? **-(y)Abilir misiniz?** = Could you? These two questions make you polite everywhere.",
"**-(y)Abilir miyim?** = Можно мне? **-(y)Abilir misiniz?** = Не могли бы вы? С этими двумя вопросами вы вежливы везде."],
ex: `Girebilir miyim?|May I come in?|Можно войти?
Yavaş konuşabilir misiniz?|Could you speak slowly?|Вы можете говорить медленнее?
Bir soru sorabilir miyim?|May I ask a question?|Можно задать вопрос?
Bu kelimeyi açıklayabilir misiniz?|Could you explain this word?|Вы можете объяснить это слово?`}],
dialog: {t: ["Can you help me?", "Вы можете мне помочь?"], l: `
A|Affedersiniz, bana yardım edebilir misiniz?|Excuse me, could you help me?|Извините, вы можете мне помочь?
B|Tabii, ne oldu?|Of course, what happened?|Конечно, что случилось?
A|Çantamı kaybettim, bulamıyorum.|I've lost my bag, I can't find it.|Я потерял сумку, не могу найти.
B|Nerede kaybettiniz, hatırlıyor musunuz?|Do you remember where you lost it?|Помните, где потеряли?
A|Hayır, hatırlamıyorum. Belki otobüste.|No, I don't remember. Maybe on the bus.|Нет, не помню. Может, в автобусе.
B|Otobüs şirketini arayabiliriz.|We can phone the bus company.|Мы можем позвонить в автобусную компанию.`},
az: ["Azerbaijani says it with two words: gəl**ə bilərəm** = gel**ebilirim**, gəl**ə bilmirəm** = gel**emiyorum**. Notice that bil stays in the negative. Useful in Baku: **Kömək edə bilərsiniz?** = Could you help? To hear is **eşitmək**.",
"В азербайджанском это два слова: gəl**ə bilərəm** = gel**ebilirim**, gəl**ə bilmirəm** = gel**emiyorum**. Здесь bil остаётся и в отрицании. Полезно в Баку: **Kömək edə bilərsiniz?** = Можете помочь? Слышать это **eşitmək**."],
quiz: `
Ben araba kullan___.|abilirim,ebilirim,abılırım|I can drive a car.|Я умею водить машину.|a gives -abil, and bil never changes.|a даёт -abil, а bil не меняется.
Seni anla___.|yamıyorum,mıyorum,abiliyorum|I can't understand you.|Я не могу тебя понять.|Can't = -(y)AmA: anla-ya-mı-yorum.|Не могу = -(y)AmA: anla-ya-mı-yorum.
Dün gel___.|emedim,medim,ebildim|I couldn't come yesterday.|Вчера я не смог прийти.|gelmedim = didn't come, gelemedim = couldn't come.|gelmedim = не пришёл, gelemedim = не смог прийти.
İçeri gir___ miyim?|ebilir,ebilirim,er|May I come in?|Можно войти?|The person goes on mi: girebilir miyim.|Лицо стоит на mi: girebilir miyim.
Bana yardım ed___ misiniz?|ebilir,ebilirsiniz,emez|Could you help me?|Вы можете мне помочь?|edebilir + misiniz.|edebilir + misiniz.
Çocuk henüz yürü___.|yemiyor,yebiliyor,yecek|The child can't walk yet.|Ребёнок ещё не умеет ходить.|Can't = -(y)AmA.|Не могу = -(y)AmA.`
});

DAY({
n: 24, title: ["Must, need, health", "Должен, нужно, здоровье"],
goal: ["Say what is necessary and explain a health problem.", "Говорить, что нужно сделать, и объяснять врачу, что болит."],
words: `
baş|head|голова|baş
diş|tooth|зуб|diş
karın|stomach, belly|живот|qarın
boğaz|throat|горло|boğaz
göz|eye|глаз|göz
kulak|ear|ухо|qulaq
el|hand|рука (кисть)|əl
ayak|foot|нога (ступня)|ayaq
ağrımak|to hurt, to ache|болеть (о части тела)|ağrımaq
ateş|fever, fire|температура, огонь|qızdırma, od
öksürük|cough|кашель|öskürək
grip|flu|грипп|qrip
ilaç|medicine|лекарство|dərman
gerek|necessary|нужно, необходимо|lazım, gərək
dinlenmek|to rest|отдыхать|dincəlmək, istirahət etmək
ambulans|ambulance|скорая помощь|təcili yardım`,
grammar: [
{h: ["Must, should: -mAlI", "Должен: -mAlI"],
p: ["Add **-mAlI** and the \"to be\" endings: git**meli**yim = I must go. The negative is **-mAmAlI**. It expresses the speaker's own advice or feeling of duty.",
"Добавьте **-mAlI** и окончания «быть»: git**meli**yim = я должен идти. Отрицание: **-mAmAlI**. Это совет или чувство долга самого говорящего."],
t: `Person~Лицо|gitmek|yapmak
ben|gitmeliyim|yapmalıyım
sen|gitmelisin|yapmalısın
o|gitmeli|yapmalı
biz|gitmeliyiz|yapmalıyız
siz|gitmelisiniz|yapmalısınız
onlar|gitmeliler|yapmalılar`,
ex: `Doktora gitmelisin.|You should go to the doctor.|Тебе надо к врачу.
Çok su içmeliyiz.|We must drink a lot of water.|Мы должны пить много воды.
Bunu yememelisin.|You shouldn't eat this.|Тебе нельзя это есть.`},
{h: ["Need to: -mAk lazım, -mAm gerek", "Нужно: -mAk lazım, -mAm gerek"],
p: ["In conversation this is more common than -mAlI. In general: **gitmek lazım** (one must go). For a person, add the \"my, your\" ending: git**mem lazım** = I need to go, git**men lazım** = you need to go. **zorunda** means \"to have no choice\": gitmek zorunda**yım**.",
"В разговоре это чаще, чем -mAlI. Вообще: **gitmek lazım** (надо идти). Для конкретного лица добавляют окончание «мой, твой»: git**mem lazım** = мне надо идти, git**men lazım** = тебе надо идти. **zorunda** значит «вынужден»: gitmek zorunda**yım**."],
ex: `Şimdi gitmem lazım.|I need to go now.|Мне сейчас надо идти.
İlaç almam gerek.|I need to buy medicine.|Мне нужно купить лекарство.
Para lazım değil.|Money isn't needed.|Деньги не нужны.
Yarın çalışmak zorundayım.|I have to work tomorrow.|Завтра я вынужден работать.`},
{h: ["What hurts?", "Что болит?"],
p: ["Use the body part with \"my\" and the verb **ağrıyor**: Baş**ım** ağrıyor = my head hurts. Some words lose a vowel: karın → **karnım**, burun → **burnum**.",
"Часть тела с окончанием «мой» и глагол **ağrıyor**: Baş**ım** ağrıyor = у меня болит голова. В некоторых словах выпадает гласная: karın → **karnım**, burun → **burnum**."],
ex: `Başım ağrıyor.|I have a headache.|У меня болит голова.
Karnım çok ağrıyor.|My stomach hurts a lot.|У меня сильно болит живот.
Ateşim var.|I have a fever.|У меня температура.
Ambulans çağırın!|Call an ambulance!|Вызовите скорую!`}],
dialog: {t: ["At the doctor's", "У врача"], l: `
A|Geçmiş olsun, neyiniz var?|I hope you feel better. What's wrong?|Что у вас болит?
B|Boğazım ağrıyor ve ateşim var.|My throat hurts and I have a fever.|Болит горло, и температура.
A|Ne zamandan beri?|Since when?|С каких пор?
B|İki gündür.|For two days.|Уже два дня.
A|Grip olmuşsunuz. Dinlenmelisiniz.|You've got the flu. You must rest.|У вас грипп. Вам надо отдыхать.
B|İlaç almam lazım mı?|Do I need to take medicine?|Мне нужно принимать лекарства?
A|Evet, bu ilacı günde üç kez alın.|Yes, take this medicine three times a day.|Да, принимайте это лекарство три раза в день.`},
az: ["**-malı/-məli** and **lazım** are the same: Getmə**liyəm** = Gitme**liyim**. Medicine is **dərman**, a pharmacy is **aptek**, and an ambulance is **təcili yardım**. The ambulance number in Azerbaijan is **103**, and **112** is the emergency hotline.",
"**-malı/-məli** и **lazım** такие же: Getmə**liyəm** = Gitme**liyim**. Лекарство **dərman**, аптека **aptek**, скорая помощь **təcili yardım**. Номер скорой в Азербайджане **103**, горячая линия экстренных служб **112**."],
quiz: `
Sen dinlen___.|melisin,malısın,meli|You should rest.|Тебе надо отдохнуть.|e gives -meli, plus -sin.|e даёт -meli, плюс -sin.
Baş___ ağrıyor.|ım,ı,ın|My head hurts.|У меня болит голова.|My = -Im.|Мой = -Im.
Şimdi git___ lazım.|mem,mek,men|I need to go now.|Мне сейчас надо идти.|For "I", use -mAm.|Для «мне» нужна форма -mAm.
Kar___ ağrıyor.|nım,ınım,ım|My stomach hurts.|У меня болит живот.|karın loses ı: karnım.|В karın выпадает ı: karnım.
Burada sigara iç___.|memelisin,melisin,mek lazım|You mustn't smoke here.|Здесь нельзя курить.|Negative = -mAmAlI.|Отрицание = -mAmAlI.
Yarın çalışmak ___.|zorundayım,lazımım,meliyim|I have to work tomorrow.|Завтра я вынужден работать.|Infinitive + zorunda + ending.|Инфинитив + zorunda + окончание.`
});

DAY({
n: 25, title: ["Apparently: the -miş past", "Оказывается: прошедшее на -miş"],
goal: ["Report what you heard or just noticed.", "Передавать то, что вы услышали или только что заметили."],
words: `
haber|news|новость, новости|xəbər
duydum ki|I heard that|я слышал, что|eşitdim ki
galiba|probably, I think|наверное, кажется|deyəsən, yəqin
gerçek|real, truth|настоящий, правда|həqiqi, gerçək
yalan|lie|ложь|yalan
sürpriz|surprise|сюрприз|sürpriz
evlenmek|to get married|жениться, выходить замуж|evlənmək
doğmak|to be born, to rise|родиться, восходить|doğulmaq, doğmaq
ölmek|to die|умирать|ölmək
kaza|accident|авария, несчастный случай|qəza
hikâye|story|рассказ, история|hekayə
masal|fairy tale|сказка|nağıl
eskiden|in the past, formerly|раньше, прежде|əvvəllər, qabaqlar
bozulmak|to break down, to go bad|ломаться, портиться|xarab olmaq
uyanmak|to wake up|просыпаться|oyanmaq
kızmak|to get angry|сердиться|hirslənmək`,
grammar: [
{h: ["-DI or -mIş?", "-DI или -mIş?"],
p: ["Turkish has two past tenses. **-DI**: I saw it or I know it. **-mIş**: I **heard** it, I **worked it out**, or I'm **surprised** by it. Ali gel**di** = Ali came (I saw). Ali gel**miş** = Ali has come, I'm told (or I see his shoes).",
"В турецком два прошедших времени. **-DI**: я сам видел или точно знаю. **-mIş**: я **услышал**, **догадался** или **удивлён**. По-русски это слова «оказывается», «говорят», «кажется». Ali gel**di** = Али пришёл (я видел). Ali gel**miş** = Али, оказывается, пришёл."],
t: `Person~Лицо|gelmek|almak|uyumak
ben|gelmişim|almışım|uyumuşum
sen|gelmişsin|almışsın|uyumuşsun
o|gelmiş|almış|uyumuş
biz|gelmişiz|almışız|uyumuşuz
siz|gelmişsiniz|almışsınız|uyumuşsunuz
onlar|gelmişler|almışlar|uyumuşlar`,
ex: `Yağmur yağmış.|It has rained (the street is wet).|Оказывается, прошёл дождь.
Ayşe evlenmiş.|Ayşe got married, I hear.|Говорят, Айше вышла замуж.
Uyuyakalmışım.|I must have fallen asleep.|Я, кажется, заснул.
Telefonumu evde unutmuşum.|I seem to have left my phone at home.|Оказывается, я забыл телефон дома.`},
{h: ["Negative, question, and nouns", "Отрицание, вопрос и имена"],
p: ["Negative: gel**me**miş. Question: gelmiş **mi?** On nouns and adjectives use **-(y)mIş**: hasta**ymış** = he is ill, they say. **Var** gives **varmış**, and all fairy tales begin **Bir varmış, bir yokmuş**.",
"Отрицание: gel**me**miş. Вопрос: gelmiş **mi?** С именами **-(y)mIş**: hasta**ymış** = говорят, он болен. От **var** получается **varmış**. Все сказки начинаются словами **Bir varmış, bir yokmuş** (жили-были)."],
ex: `Ali bugün gelmemiş.|Ali didn't come today, I'm told.|Говорят, Али сегодня не пришёл.
Hava yarın soğukmuş.|They say it'll be cold tomorrow.|Говорят, завтра будет холодно.
Çok güzelmiş!|Oh, it's lovely!|Ого, как красиво!`},
{h: ["-mIş as an adjective", "-mIş как причастие"],
p: ["Before a noun, -mIş means \"which has been …\": **pişmiş et** = cooked meat, **donmuş balık** = frozen fish. There is no hearsay here.",
"Перед существительным -mIş это причастие: **pişmiş et** = приготовленное мясо, **donmuş balık** = замороженная рыба. Значения «говорят» здесь нет."],
ex: `Et iyi pişmiş mi?|Is the meat well cooked?|Мясо хорошо прожарено?`}],
dialog: {t: ["Have you heard?", "Ты слышал?"], l: `
A|Duydun mu? Kemal evlenmiş!|Did you hear? Kemal got married!|Слышал? Кемаль, оказывается, женился!
B|Gerçekten mi? Kiminle?|Really? Who to?|Правда? На ком?
A|Bir öğretmenle. Geçen ay tanışmışlar.|To a teacher. They met last month, apparently.|На учительнице. Говорят, познакомились месяц назад.
B|Çok hızlı olmuş!|That was very fast!|Как быстро!
A|Evet. Bakü'ye taşınmışlar.|Yes. I hear they've moved to Baku.|Да. Говорят, переехали в Баку.
B|Onlara mutluluklar!|I wish them happiness!|Счастья им!`},
az: ["A very important difference. In Azerbaijani **-mış** is an ordinary past with **no hearsay**: **Mən gəlmişəm** simply means \"I have come\". In Turkish **gelmişim** sounds like \"apparently I came\". So when an Azerbaijani says **yemişəm**, understand Turkish **yedim**.",
"Очень важное отличие. В азербайджанском **-mış** это обычное прошедшее **без «оказывается»**: **Mən gəlmişəm** значит просто «я пришёл». В турецком **gelmişim** звучит как «оказывается, я пришёл». Если азербайджанец говорит **yemişəm**, это турецкое **yedim**."],
quiz: `
Bak, kar yağ___!|mış,dı mı,ıyormuş mu|Look, it has snowed! (you see it now)|Смотри, снег выпал! (только заметили)|You only see the result, so -mIş.|Вы видите только результат, поэтому -mIş.
Dün ben sinemaya git___.|tim,mişim,miş|I went to the cinema yesterday.|Вчера я ходил в кино.|Your own action that you remember: -DI.|Ваше собственное действие, вы его помните: -DI.
Komşular taşın___.|mışlar,mişler,muşlar|The neighbours have moved, I hear.|Говорят, соседи переехали.|ı gives -mış.|ı даёт -mış.
Ali hasta___.|ymış,mış,ymiş|Ali is ill, they say.|Говорят, Али болен.|Noun or adjective after a vowel: -ymIş.|Имя после гласной: -ymIş.
Çok uyu___.|muşum,müşüm,mışım|I must have slept a lot.|Я, кажется, долго спал.|u gives -muş and -um.|u даёт -muş и -um.
Bir ___, bir yokmuş.|varmış,vardı,varsa|Once upon a time…|Жили-были…|The fixed beginning of fairy tales.|Постоянное начало сказок.`
});

DAY({
n: 26, title: ["If", "Если"],
goal: ["Make conditions: if it rains, if I can, if I had.", "Строить условия: если пойдёт дождь, если смогу, если бы было."],
words: `
eğer|if|если|əgər
yoksa|or else, otherwise|или же, иначе|yoxsa
şans|luck, chance|удача, шанс|şans, bəxt
fikir|idea|идея, мысль|fikir
karar vermek|to decide|решать, принимать решение|qərar vermək
kazanmak|to win, to earn|выигрывать, зарабатывать|qazanmaq
çözmek|to solve|решать (задачу)|həll etmək
sorun|problem|проблема|problem
mümkün|possible|возможно|mümkün
inşallah|hopefully, God willing|надеюсь, даст бог|inşallah
keşke|if only, I wish|если бы, вот бы|kaş ki
zengin|rich|богатый|zəngin
fakir|poor|бедный|kasıb
boş|empty, free|пустой, свободный|boş
dolu|full, busy|полный, занятый|dolu
trafik|traffic|движение, пробки|tıxac, yol hərəkəti`,
grammar: [
{h: ["Real conditions: tense + -sA", "Реальное условие: время + -sA"],
p: ["Take the aorist and add **-sA** with the short past endings (-m, -n, —, -k, -nIz, -lAr): gelir**sem** = if I come. The result is in the aorist, the future or a command. **eğer** at the beginning is optional.",
"К аористу добавляют **-sA** и короткие окончания прошедшего (-m, -n, —, -k, -nIz, -lAr): gelir**sem** = если приду. Во второй части аорист, будущее или приказ. Слово **eğer** в начале необязательно."],
t: `Person~Лицо|gelmek|yapmak|not~отрицание
ben|gelirsem|yaparsam|gelmezsem
sen|gelirsen|yaparsan|gelmezsen
o|gelirse|yaparsa|gelmezse
biz|gelirsek|yaparsak|gelmezsek
siz|gelirseniz|yaparsanız|gelmezseniz
onlar|gelirlerse|yaparlarsa|gelmezlerse`,
ex: `Yağmur yağarsa evde kalırız.|If it rains, we'll stay at home.|Если пойдёт дождь, останемся дома.
Zamanın varsa gel.|If you have time, come.|Если есть время, приходи.
Eğer gelmezsen kızarım.|If you don't come, I'll be angry.|Если не придёшь, я рассержусь.
İstersen gidelim.|If you want, let's go.|Если хочешь, пойдём.`},
{h: ["If with nouns, var and yok", "«Если» с именами, var и yok"],
p: ["Add **-(y)sA**: hasta**ysa** = if he is ill, **varsa** = if there is, **yoksa** = if there isn't. **yoksa** also means \"or else\".",
"Добавьте **-(y)sA**: hasta**ysa** = если он болен, **varsa** = если есть, **yoksa** = если нет. **yoksa** ещё значит «а то, иначе» и «или»."],
ex: `Hastaysan dinlen.|If you are ill, rest.|Если ты болен, отдыхай.
Sorun yoksa başlayalım.|If there's no problem, let's start.|Если нет проблем, давайте начнём.`},
{h: ["Unreal conditions and wishes", "Нереальные условия и мечты"],
p: ["Put **-sA** directly on the stem and **-(A)rdI** in the result: Param **olsa** araba **alırdım** = If I had money, I would buy a car. For the past use **-sAydI**: **bilseydim** = if I had known. **Keşke** makes a wish.",
"**-sA** ставится прямо к основе, а во второй части **-(A)rdI**: Param **olsa** araba **alırdım** = Если бы у меня были деньги, я бы купил машину. О прошлом: **-sAydI**: **bilseydim** = если бы я знал. **Keşke** выражает мечту: «вот бы»."],
ex: `Zengin olsam dünyayı gezerdim.|If I were rich, I'd travel the world.|Если бы я был богат, я бы объездил весь мир.
Bilseydim gelirdim.|If I had known, I would have come.|Если бы я знал, я бы пришёл.
Keşke burada olsan!|I wish you were here!|Вот бы ты был здесь!`}],
dialog: {t: ["Weekend plans", "Планы на выходные"], l: `
A|Hafta sonu ne yapalım?|What shall we do at the weekend?|Что будем делать в выходные?
B|Hava güzel olursa denize gidelim.|If the weather is nice, let's go to the sea.|Если будет хорошая погода, поедем на море.
A|Ya yağmur yağarsa?|And if it rains?|А если пойдёт дождь?
B|Yağmur yağarsa sinemaya gideriz.|If it rains, we'll go to the cinema.|Если пойдёт дождь, сходим в кино.
A|İyi fikir! Biletleri ben alırım.|Good idea! I'll get the tickets.|Хорошая идея! Билеты куплю я.
B|Param olsa seni restorana götürürdüm!|If I had money, I'd take you to a restaurant!|Были бы деньги, я бы повёл тебя в ресторан!`},
az: ["The real condition differs: Turkish gel**irse** = Azerbaijani gəl**sə**. In Azerbaijani the short -sə form covers real conditions: **Vaxtın olsa, gəl** = Zamanın olursa gel. \"I wish\" is **kaş** or **kaş ki**. A traffic jam is **tıxac**.",
"Реальное условие отличается: турецкое gel**irse** = азербайджанское gəl**sə**. В азербайджанском короткая форма на -sə годится и для реального условия: **Vaxtın olsa, gəl** = Zamanın olursa gel. «Вот бы» это **kaş** или **kaş ki**. Пробка на дороге **tıxac**."],
quiz: `
Erken gel___ konuşuruz.|irsen,ersen,irsan|If you come early, we'll talk.|Если придёшь рано, поговорим.|gel is one of the 13: gelir + sen.|gel из списка 13: gelir + sen.
Zamanım var___ gelirim.|sa,se,dı|If I have time, I'll come.|Если будет время, приду.|var + sa.|var + sa.
Çalışmaz___ sınavı geçemezsin.|san,sen,sa|If you don't study, you can't pass the exam.|Не будешь заниматься, не сдашь экзамен.|You = -n: çalışmazsan.|Ты = -n: çalışmazsan.
Param ol___ ev alırdım.|sa,ursa,du|If I had money, I'd buy a house.|Были бы деньги, я бы купил дом.|Unreal: -sA goes straight on the stem.|Нереальное условие: -sA прямо к основе.
Bil___ söylerdim.|seydim,irsem,dim|If I had known, I would have said so.|Если бы я знал, я бы сказал.|Past unreal: -sAydIm.|Нереальное прошлое: -sAydIm.
___ bugün tatil olsa!|Keşke,Eğer,Yoksa|I wish today were a holiday!|Вот бы сегодня был выходной!|A wish starts with keşke.|Мечта начинается с keşke.`
});

DAY({
n: 27, title: ["Joining sentences", "Соединяем предложения"],
goal: ["Say \"before, after, while, because, by doing\".", "Говорить «перед тем как, после того как, пока, потому что»."],
words: `
çünkü|because|потому что|çünki
bu yüzden|so, for this reason|поэтому|buna görə
aslında|actually|на самом деле|əslində
hemen|immediately|сразу, немедленно|dərhal, tez
henüz|yet, still|ещё (не)|hələ
artık|any more, from now on|уже (не), больше (не)|artıq, daha
yani|I mean, that is|то есть, значит|yəni
mesela|for example|например|məsələn
özellikle|especially|особенно|xüsusilə
rağmen|in spite of|несмотря на|baxmayaraq
hazırlamak|to prepare|готовить, подготавливать|hazırlamaq
duş almak|to take a shower|принимать душ|duş qəbul etmək
yolculuk|journey|поездка, путешествие|səfər, səyahət
alışveriş|shopping|покупки|alış-veriş
devam etmek|to continue|продолжать|davam etmək
son|last, end|последний, конец|son, axır`,
grammar: [
{h: ["-(y)Ip: do this and then that", "-(y)Ip: сделать одно, потом другое"],
p: ["Instead of repeating the tense, put **-(y)Ip** on the first verb. Only the last verb has a tense: Eve gel**ip** uyudum = I came home and slept. It is the Turkish way to say \"and\" between verbs.",
"Чтобы не повторять время, к первому глаголу добавляют **-(y)Ip**. Время стоит только у последнего: Eve gel**ip** uyudum = Я пришёл домой и заснул. Похоже на деепричастие «придя»."],
ex: `Kahvaltı yapıp işe gittim.|I had breakfast and went to work.|Я позавтракал и пошёл на работу.
Oturup konuşalım.|Let's sit down and talk.|Давай сядем и поговорим.`},
{h: ["Before, after, while, when", "До, после, пока, когда"],
p: ["Learn each one as a block. The person is shown by the main verb or by a pronoun at the start.",
"Учите каждую форму как готовый блок. Лицо видно по главному глаголу или по местоимению в начале."],
t: `Ending~Окончание|Meaning~Значение|gelmek
-mAdAn önce|before doing~перед тем как|gelmeden önce
-DIktAn sonra|after doing~после того как|geldikten sonra
-(y)ken|while doing~пока, во время|gelirken
-(y)IncA|when, as soon as~когда, как только|gelince
-(y)ArAk|by doing~делая|gelerek
-mAdAn|without doing~не делая|gelmeden`,
ex: `Yatmadan önce kitap okurum.|I read before going to bed.|Перед сном я читаю.
Yemek yedikten sonra çay içeriz.|After eating we drink tea.|После еды мы пьём чай.
Yürürken müzik dinliyorum.|I listen to music while walking.|Я слушаю музыку, когда хожу.
Eve gelince seni ararım.|I'll call you when I get home.|Как приду домой, позвоню.
Dinleyerek öğreniyorum.|I learn by listening.|Я учусь, слушая.`},
{h: ["Because, so, although", "Потому что, поэтому, хотя"],
p: ["**çünkü** works like \"because\" and starts the second half. A noun can take **yüzünden** (because of, bad things) or **-A rağmen** (in spite of).",
"**çünkü** работает как «потому что» и начинает вторую часть. К существительному можно добавить **yüzünden** (из-за) или **-A rağmen** (несмотря на)."],
ex: `Gelmedim çünkü hastaydım.|I didn't come because I was ill.|Я не пришёл, потому что болел.
Hastaydım, bu yüzden gelmedim.|I was ill, so I didn't come.|Я болел, поэтому не пришёл.
Yağmura rağmen çıktık.|We went out in spite of the rain.|Мы вышли, несмотря на дождь.
Trafik yüzünden geç kaldım.|I was late because of the traffic.|Я опоздал из-за пробок.`}],
dialog: {t: ["Why are you late?", "Почему ты опоздал?"], l: `
A|Neden geç kaldın?|Why are you late?|Почему ты опоздал?
B|Çünkü otobüsü kaçırdım. Koşarak geldim.|Because I missed the bus. I came running.|Потому что опоздал на автобус. Я бежал.
A|Evden çıkmadan önce beni arasaydın!|You should have called me before leaving home!|Позвонил бы мне перед выходом!
B|Haklısın. Yürürken aramak istedim ama telefonum kapandı.|You're right. I wanted to call while walking, but my phone died.|Ты прав. Хотел позвонить по дороге, но телефон сел.
A|Neyse. Bir çay içip başlayalım.|Never mind. Let's have a tea and start.|Ладно. Выпьем чаю и начнём.`},
az: ["Most are close: **-ıb/-ib** = -ıp/-ip (gəl**ib**), **-əndə** = when (gəl**əndə** = geldiğinde, gelince), **-məzdən əvvəl** = -meden önce, **-dıqdan sonra** = -dıktan sonra. For \"because\", people say **çünki**, and for \"so\" **ona görə**.",
"Почти всё похоже: **-ıb/-ib** = -ıp/-ip (gəl**ib**), **-əndə** = когда (gəl**əndə** = gelince), **-məzdən əvvəl** = -meden önce, **-dıqdan sonra** = -dıktan sonra. «Потому что» это **çünki**, а «поэтому» **ona görə**."],
quiz: `
Eve gel___ yemek yaptım.|ip,di,en|I came home and cooked.|Я пришёл домой и приготовил еду.|-(y)Ip joins two actions.|-(y)Ip соединяет два действия.
Yemek ye___ önce elini yıka.|meden,dikten,rken|Wash your hands before eating.|Мой руки перед едой.|before = -mAdAn önce.|перед = -mAdAn önce.
Film bit___ sonra eve gittik.|tikten,meden,ince|After the film ended we went home.|После фильма мы пошли домой.|after = -DIktAn sonra; t gives t.|после = -DIktAn sonra; после t идёт t.
Araba kullanır___ telefonla konuşma.|ken,ip,ınca|Don't talk on the phone while driving.|Не говори по телефону за рулём.|while = aorist + ken; it never changes.|пока = аорист + ken; не меняется.
Geç kaldım ___ trafik vardı.|çünkü,bu yüzden,rağmen|I was late because there was traffic.|Я опоздал, потому что были пробки.|The reason comes after çünkü.|После çünkü идёт причина.
Soğuğ___ rağmen yürüdük.|a,u,un|We walked in spite of the cold.|Мы шли пешком, несмотря на холод.|rağmen needs -(y)A.|rağmen требует -(y)A.`
});
