/* Tense guide, Turkish bridge, phrase topics and the stories between the weekly tests. */
window.TOPICS = [["Getting to know people", "Знакомство и общение"], ["When you don't understand", "Когда вы не понимаете"], ["Polite words", "Вежливые слова"], ["Shopping", "Покупки"], ["Getting around", "Дорога и транспорт"], ["Eating", "Еда"], ["Health", "Здоровье"], ["Home, papers, services", "Дом, документы, услуги"], ["Emergencies", "Экстренные случаи"], ["Visits and wishes", "Гости и пожелания"]];

/* id matches js/verbs.js. */
window.TENSES = [
{id: "pres", day: 8, name: "indiki zaman", t: ["Present", "Настоящее"], f: "-(y)ır + -am", use: ["Now, or regularly.", "Сейчас или регулярно."], signal: "indi, bu gün, hər gün"},
{id: "past", day: 16, name: "keçmiş zaman, -dı", t: ["Past", "Прошедшее"], f: "-dı + -m", use: ["It happened at a certain moment.", "Это произошло в определённый момент."], signal: "dünən, keçən həftə, iki gün əvvəl"},
{id: "fut", day: 19, name: "gələcək zaman", t: ["Future", "Будущее"], f: "-(y)acaq + -am", use: ["A plan or a firm promise.", "План или твёрдое обещание."], signal: "sabah, gələn həftə, tezliklə"},
{id: "let", day: 32, name: "əmr və arzu", t: ["Do it, let's", "Сделай, давай"], f: "-ım, –, -sın, -aq, -ın", use: ["Commands, offers, suggestions, wishes.", "Приказы, предложения, пожелания."], signal: "gəl, qoy, zəhmət olmasa"},
{id: "can", day: 22, name: "bacarıq, -a bilmək", t: ["Can", "Могу"], f: "-(y)a + bilirəm", use: ["Ability and possibility. For permission: -a bilərəm?", "Умение и возможность. Для разрешения: -a bilərəm?"], signal: "bəlkə"},
{id: "must", day: 23, name: "vacib forma, -malı", t: ["Must", "Должен"], f: "-malı + -yam", use: ["Duty or strong advice.", "Обязанность или настойчивый совет."], signal: "mütləq"},
{id: "aor", day: 29, name: "qeyri-qəti gələcək, -ar", t: ["Offers, habits", "Предложения, привычки"], f: "-(y)ar + -am", use: ["I'd gladly, I probably will, usually.", "Охотно, наверное, обычно."], signal: "adətən, bəzən, tez-tez"},
{id: "perf", day: 30, name: "keçmiş zaman, -mış / -ıb", t: ["Has done, it turns out", "Уже сделал, оказывается"], f: "-mış + -am, -ıb", use: ["The result matters now, or you only heard about it.", "Важен результат, или вы узнали об этом от других."], signal: "artıq, hələ, deyəsən"},
{id: "cond", day: 31, name: "şərt forması, -sa", t: ["If", "Если"], f: "-sa + -m", use: ["A condition.", "Условие."], signal: "əgər"},
{id: "prog", day: 37, name: "davam edən keçmiş, -ırdı", t: ["Was doing, used to", "Делал тогда, бывало"], f: "-(y)ır + -dı + -m", use: ["The background of a story, or an old habit.", "Фон рассказа или старая привычка."], signal: "o vaxt, qabaqlar"}
];

/* Words that look Turkish but mean something else: Azerbaijani|meaning here|meaning in Turkish */
window.TRAPS = `
sabah|tomorrow~завтра|morning~утро
baba|grandfather~дедушка|father~папа
yaz|spring~весна|summer~лето
düşmək|to get off, to fall~выходить (из транспорта), падать|only: to fall~только «падать»
kişi|man~мужчина|person~человек
subay|unmarried~холостой|army officer~офицер
pis|bad~плохой|dirty~грязный
uşaq|child~ребёнок|servant~слуга
qoca|old person~старый человек|husband~муж
çörək|bread~хлеб|sweet bun~сладкая булочка
pul|money~деньги|postage stamp~почтовая марка
danışmaq|to speak~говорить|to ask for advice~советоваться
tapmaq|to find~находить|to worship~поклоняться
kənd|village~деревня|city (kent)~город (kent)
bacarmaq|to be able~уметь|to succeed~добиться успеха
dayanmaq|to stop, to stand~останавливаться, стоять|to endure, to lean~терпеть, опираться`;

/* Short stories on ordinary days. The weekly test days carry their own. */
{
const STORY = (n, t, l, q) => { COURSE[n - 1].story = {t, l, q}; };
STORY(10, ["At the market", "На базаре"], `
Bu gün Anna bazara gedir.|Today Anna is going to the market.|Сегодня Анна идёт на базар.
O, alma və pomidor istəyir.|She wants apples and tomatoes.|Она хочет яблоки и помидоры.
Satıcı deyir: almalar çox şirindir.|The seller says: the apples are very sweet.|Продавец говорит: яблоки очень сладкие.
Anna iki kilo alma alır.|Anna buys two kilos of apples.|Анна покупает два кило яблок.
Pomidoru almır, çünki bahadır.|She doesn't buy the tomatoes because they are expensive.|Помидоры не покупает, потому что дорого.
Satıcı ona bir alma da verir.|The seller gives her one more apple.|Продавец даёт ей ещё одно яблоко.
Anna gülür və sağ olun deyir.|Anna laughs and says thank you.|Анна смеётся и говорит спасибо.`, `
Anna nə alır?|alma|pomidor|çörək|What does Anna buy?|Что покупает Анна?
Pomidoru niyə almır?|bahadır|şirindir|yaxşıdır|Why doesn't she buy the tomatoes?|Почему она не покупает помидоры?
Satıcı ona nə verir?|bir alma|pul|bir çay|What does the seller give her?|Что даёт ей продавец?`);
STORY(12, ["Which bus?", "Какой автобус?"], `
Murad dayanacaqda avtobus gözləyir.|Murad is waiting for a bus at the stop.|Мурад ждёт автобус на остановке.
Bir qadın ondan soruşur: bu avtobus metroya gedir?|A woman asks him: does this bus go to the metro?|Женщина спрашивает его: этот автобус идёт до метро?
Murad deyir: yox, beş nömrə gedir.|Murad says: no, number five goes there.|Мурад говорит: нет, идёт пятый номер.
Qadın başqa avtobusa minir.|The woman gets on another bus.|Женщина садится в другой автобус.
Murad pəncərədən baxır və gülür.|Murad looks from the window and laughs.|Мурад смотрит в окно и смеётся.
O, düz deyil: beş nömrə də metroya getmir!|He is wrong: number five doesn't go to the metro either!|Он не прав: пятый тоже не идёт до метро!
Metro o tərəfdədir, piyada beş dəqiqə.|The metro is that way, five minutes on foot.|Метро в той стороне, пять минут пешком.`, `
Murad harada gözləyir?|dayanacaqda|metroda|evdə|Where is Murad waiting?|Где ждёт Мурад?
Qadın hara gedir?|metroya|bazara|evə|Where is the woman going?|Куда едет женщина?
Metro piyada neçə dəqiqədir?|beş|on|iki|How many minutes is the metro on foot?|Сколько минут пешком до метро?`);
STORY(17, ["Rain in the mountains", "Дождь в горах"], `
Keçən həftə biz dağa getdik.|Last week we went to the mountains.|На прошлой неделе мы поехали в горы.
Əvvəlcə hava isti və gözəl idi.|At first the weather was warm and lovely.|Сначала погода была тёплая и прекрасная.
Sonra birdən yağış başladı.|Then suddenly it began to rain.|Потом вдруг начался дождь.
Biz kiçik bir evə qaçdıq.|We ran to a small house.|Мы побежали к маленькому домику.
Orada qoca bir kişi yaşayırdı.|An old man lived there.|Там жил старик.
O, bizə isti çay və çörək verdi.|He gave us hot tea and bread.|Он дал нам горячего чая и хлеба.
Axırda evə gec qayıtdıq, amma çox xoşbəxt idik.|In the end we got home late, but we were very happy.|В конце мы вернулись поздно, но очень счастливые.`, `
Biz hara getdik?|dağa|dənizə|bazara|Where did we go?|Куда мы поехали?
Birdən nə başladı?|yağış|film|dərs|What suddenly began?|Что вдруг началось?
Qoca kişi bizə nə verdi?|çay və çörək|pul|maşın|What did the old man give us?|Что дал нам старик?`);
STORY(24, ["The first song", "Первая песня"], `
Leyla mahnı oxumağı çox sevir.|Leyla loves singing very much.|Лейла очень любит петь.
Amma başqa insanların yanında oxuya bilmir.|But she can't sing in front of other people.|Но при других петь не может.
Dostları onu bir kafeyə çağırır.|Her friends invite her to a café.|Друзья зовут её в кафе.
Orada musiqi var, hamı oxuyur.|There is music there, everybody sings.|Там музыка, все поют.
Dostu deyir: Leyla, sən də oxumalısan!|Her friend says: Leyla, you must sing too!|Друг говорит: Лейла, ты тоже должна спеть!
Leyla əvvəlcə istəmir, sonra bir mahnı oxuyur.|At first Leyla doesn't want to, then she sings a song.|Сначала Лейла не хочет, потом поёт песню.
Mahnı hamının xoşuna gəlir.|Everybody likes the song.|Песня всем нравится.`, `
Leyla nəyi sevir?|mahnı oxumağı|futbolu|yatmağı|What does Leyla love?|Что любит Лейла?
Dostları onu hara çağırır?|kafeyə|dənizə|məktəbə|Where do her friends invite her?|Куда зовут её друзья?
Mahnı kimin xoşuna gəlir?|hamının|heç kimin|bir uşağın|Who likes the song?|Кому нравится песня?`);
STORY(26, ["The wrong order", "Не тот заказ"], `
Biz axşam restorana getdik.|In the evening we went to a restaurant.|Вечером мы пошли в ресторан.
Mən ətsiz şorba istədim.|I wanted a soup without meat.|Я хотел суп без мяса.
Amma ofisiant mənə ətli plov gətirdi.|But the waiter brought me plov with meat.|Но официант принёс мне плов с мясом.
Dedim: bağışlayın, bu, mənim sifarişim deyil.|I said: excuse me, this is not my order.|Я сказал: извините, это не мой заказ.
O, çox üzr istədi və şorba gətirdi.|He apologised a lot and brought the soup.|Он очень извинялся и принёс суп.
Şorba çox dadlı idi.|The soup was very tasty.|Суп был очень вкусный.
Hesabda plov yox idi, şirniyyat da pulsuz idi.|The plov was not on the bill, and the dessert was free.|Плова в счёте не было, а десерт был бесплатный.`, `
Mən nə istədim?|ətsiz şorba|ətli plov|balıq|What did I want?|Что я хотел?
Ofisiant əvvəlcə nə gətirdi?|plov|şorba|şirniyyat|What did the waiter bring first?|Что официант принёс сначала?
Nə pulsuz idi?|şirniyyat|şorba|su|What was free?|Что было бесплатно?`);
STORY(31, ["If I had a car", "Если будет машина"], `
Rəşad hər gün avtobusla işə gedir.|Rashad goes to work by bus every day.|Рашад каждый день ездит на работу на автобусе.
O deyir: maşınım olsa, tez çataram.|He says: if I have a car, I'll get there quickly.|Он говорит: будет машина, буду доезжать быстро.
Axırda bir maşın aldı.|In the end he bought a car.|В конце концов он купил машину.
İlk gün yolda çox maşın var idi.|On the first day there were many cars on the road.|В первый день на дороге было много машин.
Avtobus onun yanından keçdi.|The bus passed by him.|Автобус проехал мимо него.
Dostları avtobusdan ona baxıb güldülər.|His friends looked at him from the bus and laughed.|Друзья посмотрели на него из автобуса и засмеялись.
İndi Rəşad yenə avtobusla gedir.|Now Rashad goes by bus again.|Теперь Рашад снова ездит на автобусе.`, `
Rəşad axırda nə aldı?|maşın|bilet|ev|What did Rashad buy in the end?|Что в конце купил Рашад?
Yolda nə çox idi?|maşın|yağış|uşaq|What was there a lot of on the road?|Чего на дороге было много?
İndi işə necə gedir?|avtobusla|maşınla|piyada|How does he go to work now?|Как он теперь ездит на работу?`);
STORY(38, ["The repairman", "Мастер"], `
Səhər paltaryuyan işləmədi.|In the morning the washing machine didn't work.|Утром не заработала стиральная машина.
Anna ustaya zəng etdi.|Anna called a repairman.|Анна позвонила мастеру.
Usta gəldi, baxdı və güldü.|The repairman came, looked and laughed.|Мастер пришёл, посмотрел и засмеялся.
Dedi: hər şey düzgündür, sadəcə işıq yoxdur.|He said: everything is fine, there is just no electricity.|Он сказал: всё в порядке, просто нет света.
Bütün binada işıqlar sönmüşdü.|The power was out in the whole building.|Света не было во всём доме.
Anna utandı və ona çay təklif etdi.|Anna felt embarrassed and offered him tea.|Анна смутилась и предложила ему чай.
Usta dedi: çayı qaz ilə bişirsək, olar!|The repairman said: we can, if we make the tea on gas!|Мастер сказал: можно, если вскипятим на газу!`, `
Səhər nə işləmədi?|paltaryuyan|soyuducu|telefon|What didn't work in the morning?|Что не работало утром?
Nə yox idi?|işıq|su|çay|What was missing?|Чего не было?
Anna ustaya nə təklif etdi?|çay|pul|kabab|What did Anna offer the repairman?|Что Анна предложила мастеру?`);
}

/* A sentence for every word that the lessons themselves show only in a list: word|sentence|English|Russian */
window.SAMPLES = `
bağışlayın|Bağışlayın, bilmirəm.|Sorry, I don't know.|Извините, я не знаю.
sabahınız xeyir|Sabahınız xeyir! Necəsiniz?|Good morning! How are you?|Доброе утро! Как вы?
xudahafiz|Çox sağ olun, xudahafiz!|Thank you, goodbye!|Большое спасибо, до свидания!
su|Su, zəhmət olmasa.|Water, please.|Воды, пожалуйста.
sağ ol|Yaxşıyam, sağ ol.|I'm fine, thanks.|Хорошо, спасибо.
sən|Salam! Sən necəsən?|Hi! How are you?|Привет! Как ты?
ad|Mənim adım Annadır.|My name is Anna.|Меня зовут Анна.
hə|Hə, mən tələbəyəm.|Yes, I'm a student.|Да, я студент.
rus|Mən rus deyiləm.|I'm not Russian.|Я не русский.
qapı|Bu, qapıdır.|This is a door.|Это дверь.
dörd|Dörd çay, zəhmət olmasa.|Four teas, please.|Четыре чая, пожалуйста.
yemək|Nə yemək istəyirsiniz?|What do you want to eat?|Что вы хотите поесть?
axşam|Axşam evdəyəm.|I'm at home in the evening.|Вечером я дома.
xiyar|Bir kilo xiyar, zəhmət olmasa.|A kilo of cucumbers, please.|Кило огурцов, пожалуйста.
kartof|Kartof neçəyədir?|How much are the potatoes?|Почём картошка?
pendir|Çörək və pendir istəyirəm.|I want bread and cheese.|Я хочу хлеб и сыр.
yumurta|On yumurta, zəhmət olmasa.|Ten eggs, please.|Десять яиц, пожалуйста.
iş|İş çoxdur.|There is a lot of work.|Работы много.
yol|Bu yol hara gedir?|Where does this road go?|Куда ведёт эта дорога?
dayanacaq|Dayanacaq haradadır?|Where is the bus stop?|Где остановка?
minmək|Mən avtobusa minirəm.|I'm getting on the bus.|Я сажусь в автобус.
sürücü|Sürücü yaxşıdır.|The driver is good.|Водитель хороший.
taksi|Taksi buradadır.|The taxi is here.|Такси здесь.
xəstəxana|Xəstəxana uzaqdır?|Is the hospital far?|Больница далеко?
bacı|Mənim bir bacım var.|I have one sister.|У меня одна сестра.
oğul|Onun iki oğlu var.|He has two sons.|У него два сына.
ər|Mənim ərim həkimdir.|My husband is a doctor.|Мой муж врач.
arvad|Onun arvadı müəllimdir.|His wife is a teacher.|Его жена учительница.
iş yeri|Mənim iş yerim yaxındır.|My workplace is near.|Моё место работы близко.
ağ|Onun ağ maşını var.|He has a white car.|У него белая машина.
göy|Dəniz göydür.|The sea is blue.|Море синее.
satmaq|Biz maşını satdıq.|We sold the car.|Мы продали машину.
bağlamaq|Qapını bağladın?|Did you close the door?|Ты закрыл дверь?
səfər|Səfər çox yaxşı oldu.|The trip went very well.|Поездка прошла очень хорошо.
yarım|Yarım kilo pendir, zəhmət olmasa.|Half a kilo of cheese, please.|Полкило сыра, пожалуйста.
ay|İki ay əvvəl gəldim.|I came two months ago.|Я приехал два месяца назад.
il|Bir il burada yaşadım.|I lived here for a year.|Я прожил здесь год.
bazar ertəsi|Bazar ertəsi işləyirəm.|I work on Monday.|В понедельник я работаю.
tez|Tez gəl, avtobus gedir!|Come quickly, the bus is leaving!|Иди скорее, автобус уходит!
hazırlamaq|Sənədləri sabah hazırlayacağam.|I'll prepare the papers tomorrow.|Я подготовлю документы завтра.
göndərmək|Sizə şəkil göndərəcəyəm.|I will send you a photo.|Я отправлю вам фото.
aparmaq|Uşağı məktəbə mən aparacağam.|I will take the child to school.|Я отведу ребёнка в школу.
plan|Yaxşı bir planımız var.|We have a good plan.|У нас есть хороший план.
bilet|Bir bilet neçəyədir?|How much is one ticket?|Сколько стоит один билет?
təyyarə|Təyyarə nə vaxt gələcək?|When will the plane arrive?|Когда прилетит самолёт?
xahiş etmək|Xahiş edirəm, gözləyin.|I ask you to wait, please.|Прошу вас, подождите.
dayanmaq|Burada dayanın, zəhmət olmasa.|Stop here, please.|Остановите здесь, пожалуйста.
təkrar etmək|Bir də təkrar edin, zəhmət olmasa.|Repeat it once more, please.|Повторите ещё раз, пожалуйста.
sakit|Uşaq yatır, sakit olun.|The child is sleeping, be quiet.|Ребёнок спит, тише.
diqqət|Diqqət! Qapılar bağlanır.|Attention! The doors are closing.|Внимание! Двери закрываются.
həyat|Həyat gözəldir!|Life is beautiful!|Жизнь прекрасна!
xəbər|Yaxşı xəbərim var.|I have good news.|У меня хорошая новость.
yadda saxlamaq|Bu sözü yadda saxla.|Remember this word.|Запомни это слово.
mahnı|Bu mahnı çox gözəldir.|This song is very beautiful.|Эта песня очень красивая.
oynamaq|Uşaqlar həyətdə oynayırlar.|The children are playing in the yard.|Дети играют во дворе.
ödəmək|Mən nağd ödəyirəm.|I pay in cash.|Я плачу наличными.
girmək|Zəhmət olmasa, içəri girin.|Please come in.|Пожалуйста, входите.
mümkün|Bu gün mümkün deyil.|It's not possible today.|Сегодня невозможно.
bəlkə|Bəlkə, sabah gələcək.|Maybe he will come tomorrow.|Может быть, он придёт завтра.
vacib|Bu sənəd çox vacibdir.|This document is very important.|Этот документ очень важный.
tələsmək|Tələsmə, vaxtımız var.|Don't hurry, we have time.|Не спеши, у нас есть время.
idarə|İdarə saat doqquzda açılır.|The office opens at nine.|Учреждение открывается в девять.
pulsuz|Bu xidmət pulsuzdur.|This service is free.|Эта услуга бесплатная.
şəkil çəkmək|Burada şəkil çəkmək olar?|Is it OK to take photos here?|Здесь можно фотографировать?
dincəlmək|Axşam evdə dincəlirik.|In the evening we rest at home.|Вечером мы отдыхаем дома.
maraqlı|Bu kitab çox maraqlıdır.|This book is very interesting.|Эта книга очень интересная.
darıxmaq|Sənin üçün darıxmışam.|I've missed you.|Я соскучился по тебе.
birinci|Birinci küçədən sağa dönün.|Turn right at the first street.|На первой улице поверните направо.
qarın|Uşağın qarnı ağrıyır.|The child has a stomach ache.|У ребёнка болит живот.
diş|Dişim çox ağrıyır.|My tooth hurts a lot.|У меня очень болит зуб.
göz|Gözlərim ağrıyır.|My eyes hurt.|У меня болят глаза.
əl|Əlini ver.|Give me your hand.|Дай руку.
ayaq|Ayağım ağrıyır.|My foot hurts.|У меня болит нога.
öskürək|Öskürəyim var.|I have a cough.|У меня кашель.
sağlam|Uşaqlar sağlamdır.|The children are healthy.|Дети здоровы.
istiot|İstiot istəmirəm.|I don't want pepper.|Перца не хочу.
meyvə|Meyvəni çox xoşlayıram.|I like fruit a lot.|Я очень люблю фрукты.
ac|Acsan? Gəl yemək yeyək.|Are you hungry? Let's eat.|Ты голодный? Давай поедим.
paltar|Bu paltar mənə böyükdür.|These clothes are too big for me.|Эта одежда мне велика.
ayaqqabı|Yeni ayaqqabı lazımdır.|I need new shoes.|Нужна новая обувь.
dəyişmək|Bu köynəyi dəyişə bilərəm?|Can I exchange this shirt?|Можно обменять эту рубашку?
qısa|Bu yol daha qısadır.|This way is shorter.|Эта дорога короче.
mərkəz|Mərkəzə necə gedə bilərəm?|How can I get to the centre?|Как мне доехать до центра?
körpü|Körpünün yanında düşürəm.|I'm getting off next to the bridge.|Я выхожу рядом с мостом.
turist|Bakıda çox turist var.|There are many tourists in Baku.|В Баку много туристов.
xəritə|Xəritədə göstərə bilərsiniz?|Could you show me on the map?|Можете показать на карте?
bəzən|Bəzən evdən işləyirəm.|Sometimes I work from home.|Иногда я работаю из дома.
tez-tez|Biz tez-tez görüşürük.|We meet often.|Мы часто встречаемся.
dəvət etmək|Bizi qonaq dəvət etdilər.|They invited us as guests.|Нас пригласили в гости.
hədiyyə|Bu hədiyyə sizə.|This present is for you.|Этот подарок вам.
süfrə|Süfrədə hər şey var.|There is everything on the table.|На столе есть всё.
kabab|İki toyuq kababı, zəhmət olmasa.|Two chicken kebabs, please.|Два куриных кебаба, пожалуйста.
bayram|Bu gün bayramdır.|Today is a holiday.|Сегодня праздник.
vəd|Vəd verirəm, gələcəyəm.|I promise I will come.|Обещаю, я приду.
doğulmaq|Mən Moskvada doğulmuşam.|I was born in Moscow.|Я родился в Москве.
ölmək|Bu gül ölüb.|This flower has died.|Этот цветок погиб.
bişmək|Plov bişib, gəlin!|The plov is ready, come!|Плов готов, идите!
indiyə qədər|İndiyə qədər heç kim gəlməyib.|Nobody has come until now.|До сих пор никто не пришёл.
yəqin|Yəqin, sabah yağış yağacaq.|It will probably rain tomorrow.|Наверное, завтра будет дождь.
əgər|Əgər istəsən, gəl.|If you want, come.|Если хочешь, приходи.
istifadə etmək|Telefonunuzdan istifadə edə bilərəm?|May I use your phone?|Можно воспользоваться вашим телефоном?
şərt|Mənim bir şərtim var.|I have one condition.|У меня есть одно условие.
düzgün|Düzgün yazmışam?|Have I written it correctly?|Я правильно написал?
inanmaq|Mən sənə inanıram.|I believe you.|Я тебе верю.
məsləhət|Mənə bir məsləhət ver.|Give me some advice.|Дай мне совет.
imkan|İmkan olsa, gələrəm.|If possible, I'll come.|Если будет возможность, приду.
konsert|Konsert saat yeddidə başlayır.|The concert starts at seven.|Концерт начинается в семь.
təklif|Yaxşı bir təklifim var.|I have a good suggestion.|У меня хорошее предложение.
seçmək|Hansını seçək?|Which one shall we choose?|Какой выберем?
rahat|Bu ayaqqabı çox rahatdır.|These shoes are very comfortable.|Эта обувь очень удобная.
düşünmək|Nə düşünürsən?|What are you thinking?|О чём ты думаешь?
yalan|Bu, yalandır!|That's a lie!|Это неправда!
səbəb|Səbəbi nədir?|What is the reason?|В чём причина?
qabaq|İki gün qabaq gəldim.|I came two days ago.|Я приехал два дня назад.
eyni|Biz eyni evdə yaşayırıq.|We live in the same building.|Мы живём в одном доме.
söhbət|Dostumla çox söhbət etdik.|I chatted with my friend a lot.|Мы с другом долго беседовали.
nahar|Naharda nə yedin?|What did you have for lunch?|Что ты ел на обед?
şam yeməyi|Şam yeməyi hazırdır.|Dinner is ready.|Ужин готов.
yuxu|Dünən bir yuxu gördüm.|I had a dream last night.|Вчера мне приснился сон.
oyanmaq|Saat yeddidə oyanıram.|I wake up at seven.|Я просыпаюсь в семь.
gənc|Orada gənc bir qadın oturur.|A young woman is sitting there.|Там сидит молодая женщина.
hündür|Qardaşım çox hündürdür.|My brother is very tall.|Мой брат очень высокий.
saç|Onun saçı qaradır.|Her hair is black.|У неё чёрные волосы.
müştəri|Müştərilər növbədə gözləyir.|The customers are waiting in the queue.|Клиенты ждут в очереди.
qabaqlar|Qabaqlar burada bağ var idi.|In the old days there was a garden here.|Раньше здесь был сад.
bağ|Babamın bağında çox ağac var.|There are many trees in my grandfather's garden.|В саду у дедушки много деревьев.
təmir|Mənzildə təmir gedir.|Repairs are going on in the flat.|В квартире идёт ремонт.
neynəmək|Axşam neynirsən?|What are you doing this evening?|Что делаешь вечером?
yəni|Yəni sabah gəlmirsən?|So you mean you're not coming tomorrow?|То есть завтра ты не придёшь?
baxım|Göstər, baxım.|Show me, let me see.|Покажи, дай посмотрю.
imtahan|Sabah imtahanım var.|I have an exam tomorrow.|Завтра у меня экзамен.
cümlə|Bu cümləni oxuya bilirsən?|Can you read this sentence?|Ты можешь прочитать это предложение?
məqsəd|Mənim məqsədim danışmaqdır.|My goal is to speak.|Моя цель говорить.
uğur|Sizə uğur arzulayıram!|I wish you success!|Желаю вам успеха!`;
