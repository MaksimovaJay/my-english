import { GrammarTopic, Phrase, Topic, Word } from '@/types/models';
import { DATE, phrases, words } from './turkish';

/** Turkish, level 2: «мой / твой», the present tense, where / to / from, questions, time, the café. */

export const TURKISH_LEVEL2_TOPICS: Topic[] = [
  { id: 'tr-family', title: '7. Семья и «мой / твой»', emoji: '👨‍👩‍👦', group: 'class', order: 207, lang: 'tr', level: 2 },
  { id: 'tr-present', title: '8. Сейчас делаю: -iyor', emoji: '⏳', group: 'class', order: 208, lang: 'tr', level: 2 },
  { id: 'tr-places', title: '9. Где? Куда? Откуда?', emoji: '🗺️', group: 'class', order: 209, lang: 'tr', level: 2 },
  { id: 'tr-questions', title: '10. Вопросы и «не»', emoji: '❓', group: 'class', order: 210, lang: 'tr', level: 2 },
  { id: 'tr-time', title: '11. Дни и время', emoji: '🕐', group: 'class', order: 211, lang: 'tr', level: 2 },
  { id: 'tr-cafe', title: '12. В кафе и магазине', emoji: '☕', group: 'class', order: 212, lang: 'tr', level: 2 },
];

export const turkishLevel2Words: Word[] = [
  ...words('tr-family', [
    ['aile', 'семья', 'аиле', 'Ailem büyük.', 'У меня большая семья.'],
    ['anne', 'мама', 'анне', 'Annem öğretmen.', 'Моя мама — учитель.'],
    ['baba', 'папа', 'баба', 'Baban nerede?', 'Где твой папа?'],
    ['kardeş', 'брат / сестра', 'кардеш', 'İki kardeşim var.', 'У меня двое братьев / сестёр.', 'обычно младшие; пол не важен'],
    ['abla', 'старшая сестра', 'абла', 'Ablam evli.', 'Моя старшая сестра замужем.', 'так зовут и просто старшую девушку / женщину'],
    ['abi', 'старший брат', 'аби', 'Abim doktor.', 'Мой старший брат — врач.', 'полностью: ağabey'],
    ['eş', 'муж / жена (супруг)', 'эш', 'Eşim çalışıyor.', 'Мой муж (моя жена) работает.', 'нейтрально и вежливо'],
    ['oğul', 'сын', 'оуль', 'Oğlum dört yaşında.', 'Моему сыну четыре года.', 'oğul + um = oğlum (u выпадает)'],
    ['arkadaş', 'друг / подруга', 'аркадаш', 'O benim arkadaşım.', 'Он(а) мой друг.'],
    ['büyük', 'большой / старший', 'бюйюк'],
    ['küçük', 'маленький / младший', 'кючюк', 'Küçük kızım', 'моя младшая дочь'],
  ]),
  ...words('tr-present', [
    ['gelmek', 'приходить / приезжать', 'гельмек', 'Geliyorum!', 'Иду! (уже иду)'],
    ['gitmek', 'идти / ехать (туда)', 'гитмек', 'Eve gidiyorum.', 'Я иду домой.', 't → d: gidiyorum'],
    ['yemek', 'есть (кушать) / еда', 'йемек', 'Ne yiyorsun?', 'Что ты ешь?', 'исключение: yiyorum'],
    ['içmek', 'пить', 'ичмек', 'Çay içiyoruz.', 'Мы пьём чай.'],
    ['yapmak', 'делать', 'япмак', 'Ne yapıyorsun?', 'Что делаешь?'],
    ['okumak', 'читать', 'окумак', 'Kitap okuyorum.', 'Я читаю книгу.'],
    ['çalışmak', 'работать / заниматься', 'чалышмак', 'Eşim çalışıyor.', 'Муж (жена) работает.'],
    ['konuşmak', 'говорить / разговаривать', 'конушмак', 'Türkçe konuşuyor musun?', 'Ты говоришь по-турецки?'],
    ['anlamak', 'понимать', 'анламак', 'Anlıyorum.', 'Я понимаю.'],
    ['bilmek', 'знать', 'бильмек', 'Biliyorum.', 'Я знаю.'],
    ['sevmek', 'любить', 'севмек', 'Seni seviyorum.', 'Я тебя люблю.'],
    ['istemek', 'хотеть', 'истемек', 'Su istiyorum.', 'Я хочу воды.'],
    ['öğrenmek', 'учить / узнавать', 'ёренмек', 'Türkçe öğreniyorum.', 'Я учу турецкий.'],
    ['beklemek', 'ждать', 'беклемек', 'Seni bekliyorum.', 'Я тебя жду.'],
    ['yaşamak', 'жить', 'яшамак', "Kırgızistan'da yaşıyorum.", 'Я живу в Кыргызстане.'],
    ['uyumak', 'спать', 'уюмак', 'Çocuk uyuyor.', 'Ребёнок спит.'],
  ]),
  ...words('tr-places', [
    ['şehir', 'город', 'шехир', 'Şehir çok büyük.', 'Город очень большой.'],
    ['deniz', 'море', 'дениз', 'Denize gidiyoruz.', 'Мы едем на море.'],
    ['plaj', 'пляж', 'плаж', 'Plajda çocuklar var.', 'На пляже есть дети.'],
    ['otel', 'отель', 'отель', 'Otel nerede?', 'Где отель?'],
    ['market', 'магазин (продукты)', 'маркет', 'Marketten geliyorum.', 'Я иду из магазина.', 'markette — в магазине (t твёрдая → -te)'],
    ['hastane', 'больница', 'хастане'],
    ['eczane', 'аптека', 'эджзане', 'Eczane nerede?', 'Где аптека?'],
    ['iş', 'работа', 'иш', 'İşe gidiyorum.', 'Я иду на работу.'],
    ['burada', 'здесь', 'бурада'],
    ['orada', 'там', 'орада'],
    ['nereye', 'куда', 'нерейе', 'Nereye gidiyorsun?', 'Куда идёшь?'],
    ['nereden', 'откуда', 'нереден'],
    ['sağ', 'право / направо', 'саа', 'Sağa dönün.', 'Поверните направо.'],
    ['sol', 'лево / налево', 'соль', 'Sola dönün.', 'Поверните налево.'],
    ['düz', 'прямо', 'дюз', 'Düz gidin.', 'Идите прямо.'],
  ]),
  ...words('tr-questions', [
    ['ne zaman', 'когда', 'нэ заман', 'Ne zaman geliyorsun?', 'Когда ты приезжаешь?'],
    ['neden', 'почему', 'неден', 'Neden gelmiyorsun?', 'Почему ты не приходишь?', 'разговорное: niye'],
    ['nasıl', 'как', 'насыл', 'Nasıl gidiyoruz?', 'Как мы поедем?'],
    ['kaç', 'сколько (штук)', 'кач', 'Kaç çocuğun var?', 'Сколько у тебя детей?'],
    ['hangi', 'какой / который', 'ханги', 'Hangi otel?', 'Какой отель?'],
    ['çünkü', 'потому что', 'чюнкю', 'Gelmiyorum, çünkü yorgunum.', 'Я не приду, потому что устала.'],
    ['ama', 'но', 'ама'],
    ['ve', 'и', 'вэ', 'Anne ve baba', 'мама и папа'],
    ['şimdi', 'сейчас', 'шимди', 'Şimdi çalışıyorum.', 'Сейчас я работаю.'],
    ['sonra', 'потом / после', 'сонра'],
    ['belki', 'может быть', 'бельки'],
  ]),
  ...words('tr-time', [
    ['bugün', 'сегодня', 'бугюн', 'Bugün çalışmıyorum.', 'Сегодня я не работаю.'],
    ['yarın', 'завтра', 'ярын', 'Yarın görüşürüz.', 'Увидимся завтра.'],
    ['dün', 'вчера', 'дюн'],
    ['sabah', 'утро / утром', 'сабах'],
    ['akşam', 'вечер / вечером', 'акшам', 'Akşam ne yapıyorsun?', 'Что делаешь вечером?'],
    ['gece', 'ночь / ночью', 'гедже'],
    ['hafta', 'неделя', 'хафта'],
    ['hafta sonu', 'выходные', 'хафта сону', 'Hafta sonu ne yapıyorsun?', 'Что делаешь на выходных?'],
    ['saat', 'час / часы / время', 'саат', 'Saat kaç?', 'Который час?'],
    ['buçuk', 'половина (о времени)', 'бучук', 'Saat üç buçuk.', 'Половина четвёртого (3:30).'],
    ['pazartesi', 'понедельник', 'пазартеси'],
    ['salı', 'вторник', 'салы'],
    ['çarşamba', 'среда', 'чаршамба'],
    ['perşembe', 'четверг', 'першембе'],
    ['cuma', 'пятница', 'джума'],
    ['cumartesi', 'суббота', 'джумартеси'],
    ['pazar', 'воскресенье / рынок', 'пазар', undefined, undefined, 'два значения: «воскресенье» и «базар»'],
  ]),
  ...words('tr-cafe', [
    ['hesap', 'счёт', 'хесап', 'Hesap lütfen.', 'Счёт, пожалуйста.'],
    ['menü', 'меню', 'меню'],
    ['kahvaltı', 'завтрак', 'кахвалты', 'Kahvaltı kaçta?', 'Во сколько завтрак?'],
    ['peynir', 'сыр', 'пейнир'],
    ['yumurta', 'яйцо', 'юмурта'],
    ['et', 'мясо', 'эт'],
    ['tavuk', 'курица', 'тавук'],
    ['balık', 'рыба', 'балык', 'Balık istiyorum.', 'Я хочу рыбу.'],
    ['çorba', 'суп', 'чорба'],
    ['salata', 'салат', 'салата'],
    ['meyve', 'фрукты', 'мейве'],
    ['tatlı', 'десерт / сладкий', 'татлы'],
    ['sıcak', 'горячий / жарко', 'сыджак'],
    ['soğuk', 'холодный', 'соук'],
    ['lezzetli', 'вкусный', 'леззетли', 'Çok lezzetli!', 'Очень вкусно!'],
    ['ucuz', 'дешёвый', 'уджуз'],
    ['pahalı', 'дорогой (по цене)', 'пахалы', 'Çok pahalı!', 'Очень дорого!'],
  ]),
];

export const turkishLevel2Phrases: Phrase[] = [
  ...phrases('tr-family', [
    ['Bu benim ailem.', 'Это моя семья.'],
    ['Kardeşin var mı?', 'У тебя есть брат или сестра?'],
    ['Çocuğun var mı?', 'У тебя есть ребёнок?'],
    ['Bir oğlum var.', 'У меня есть сын.'],
    ['Eşim Türkçe biliyor.', 'Мой муж знает турецкий.'],
  ]),
  ...phrases('tr-present', [
    ['Şimdi ne yapıyorsun?', 'Что ты сейчас делаешь?'],
    ['Kahve içiyorum.', 'Я пью кофе.'],
    ['Onlar evde oturuyor.', 'Они сидят дома.'],
    ['Biz yarın geliyoruz.', 'Мы приезжаем завтра.'],
  ]),
  ...phrases('tr-places', [
    ['Nerelisin?', 'Откуда ты (родом)?'],
    ["Rusya'danım.", 'Я из России.'],
    ['Tuvalet nerede?', 'Где туалет?'],
    ['Otele gidiyoruz.', 'Мы едем в отель.'],
    ['Düz gidin, sonra sağa dönün.', 'Идите прямо, потом поверните направо.'],
  ]),
  ...phrases('tr-questions', [
    ['Anlamıyorum.', 'Я не понимаю.'],
    ['Bilmiyorum.', 'Я не знаю.'],
    ['Türkçe biliyor musun?', 'Ты знаешь турецкий?'],
    ['Yavaş konuşur musunuz?', 'Говорите помедленнее, пожалуйста.'],
    ['Bu ne demek?', 'Что это значит?'],
  ]),
  ...phrases('tr-time', [
    ['Saat kaçta?', 'Во сколько?'],
    ['Saat beşte geliyorum.', 'Я приду в пять.'],
    ['Cuma günü çalışıyorum.', 'В пятницу я работаю.'],
  ]),
  ...phrases('tr-cafe', [
    ['Bir çay lütfen.', 'Один чай, пожалуйста.'],
    ['Ne kadar?', 'Сколько стоит?'],
    ['Menüyü alabilir miyim?', 'Можно меню?'],
    ['Şeker istemiyorum.', 'Мне без сахара (сахар не хочу).'],
    ['Kartla ödeyebilir miyim?', 'Можно оплатить картой?'],
  ]),
];

export const turkishLevel2Grammar: GrammarTopic[] = [
  {
    id: 'seed-tr-grammar-possessive',
    topicId: 'tr-family',
    title: '«Мой, твой, его» — окончания принадлежности',
    explanation: `## Главное
В турецком «мой / твой / его» — это окончание на самом слове: ev — дом, evim — мой дом, evin — твой дом.
Слова «мой» (benim), «твой» (senin) можно добавить, но не обязательно: benim evim = evim.

## Окончания после согласной
мой: -ım / -im / -um / -üm — evim, adım, okulum, gözüm
твой: -ın / -in / -un / -ün — evin, adın (Adın ne? — Как тебя зовут?)
его / её: -ı / -i / -u / -ü — evi, adı
наш: -ımız / -imiz… — evimiz · ваш: -ınız / -iniz… — eviniz
их: -ları / -leri — evleri

## Окончания после гласной — короче
anne → annem (моя мама), annen (твоя мама), annesi (его мама)
araba → arabam, araban, arabası, arabamız, arabanız, arabaları
💡 «его / её» после гласной — с -s-: annesi, arabası.

## Какую гласную выбрать — гармония из 4 вариантов
Смотрим на последнюю гласную слова:
a, ı → ı (adım) · e, i → i (evim, kedim) · o, u → u (okulum) · ö, ü → ü (gözüm)

## Смягчение на конце
Если слово кончается на p, ç, t, k, а дальше гласная — буква часто смягчается:
kitap → kitabım, çocuk → çocuğum, köpek → köpeğim
oğul → oğlum (u выпадает — просто запомнить)

## «У меня есть» = «мой … есть»
Arabam var. — У меня есть машина (дословно «моя машина есть»).
Param yok. — У меня нет денег.
Kardeşin var mı? — У тебя есть брат / сестра?

## Где чаще всего ошибаются
✘ ben ev → ✔ evim (моё — окончанием)
✘ annesim → ✔ annem (после гласной просто -m)
✘ kitapım → ✔ kitabım`,
    examples: ['evim — мой дом', 'adın — твоё имя', 'annesi — его / её мама', 'arabamız — наша машина', 'Arabam var. — У меня есть машина.', 'çocuğum — мой ребёнок'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-possessive-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильную форму.',
        items: [
          { question: 'мой дом', options: ['evim', 'evm', 'evum'], correctIndex: 0 },
          { question: 'твоя мама', options: ['annem', 'annen', 'annesi'], correctIndex: 1 },
          { question: 'его машина', options: ['arabası', 'arabam', 'arabai'], correctIndex: 0 },
          { question: 'моя школа', options: ['okulim', 'okulum', 'okulüm'], correctIndex: 1 },
          { question: 'наш дом', options: ['evimiz', 'evmiz', 'evlerim'], correctIndex: 0 },
          { question: 'моя книга', options: ['kitapım', 'kitabım', 'kitabim'], correctIndex: 1 },
        ],
      },
      {
        id: 'seed-tr-grammar-possessive-ex2',
        type: 'fill-blank',
        instruction: 'Допишите окончание.',
        items: [
          { text: 'Ad___ ne? (твоё имя)', blanks: [['ın']] },
          { text: 'Ev___ büyük. (мой дом)', blanks: [['im']] },
          { text: 'Anne___ öğretmen. (моя мама)', blanks: [['m']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-present',
    topicId: 'tr-present',
    title: 'Настоящее время на -iyor: «делаю сейчас»',
    explanation: `## Главное
Это самое нужное время в разговоре: «я иду», «ты работаешь», «мы пьём чай». Им же говорят про ближайшие планы: Yarın geliyorum. — Завтра приезжаю.
Формула: основа глагола + ıyor / iyor / uyor / üyor + окончание лица.

## Как найти основу
Глагол в словаре кончается на -mak / -mek: gelmek, yapmak. Отрежьте его — это основа: gel, yap.

## Основа на согласную
Добавляем гласную по гармонии (4 варианта по последней гласной основы) + yor:
gel → geliyor, yap → yapıyor, oku… (см. ниже), konuş → konuşuyor, gör → görüyor
a, ı → ı · e, i → i · o, u → u · ö, ü → ü

## Основа на гласную
Конечные a / e выпадают, и ставится гласная по предыдущему слогу:
bekle → bekliyor, anla → anlıyor, iste → istiyor
o, u, ı, i на конце остаются: oku → okuyor

## Лица (окончание после -yor всегда с «u»)
ben geliyorum — я прихожу
sen geliyorsun — ты приходишь
o geliyor — он / она приходит
biz geliyoruz — мы приходим
siz geliyorsunuz — вы приходите
onlar geliyorlar — они приходят (часто просто geliyor)
💡 Часть -yor никогда не меняется — гармония идёт только до неё.

## Исключения — запомнить
gitmek → gidiyorum (t → d), etmek → ediyorum
yemek → yiyorum, demek → diyorum

## Где чаще всего ошибаются
✘ ben gel → ✔ geliyorum
✘ yemiyorum (ем) → ✔ yiyorum (yemiyorum — «не ем»)
✘ gitiyorum → ✔ gidiyorum`,
    examples: ['Geliyorum! — Иду!', 'Ne yapıyorsun? — Что делаешь?', 'Kitap okuyorum. — Я читаю книгу.', 'Seni seviyorum. — Я тебя люблю.', 'Eve gidiyoruz. — Мы идём домой.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-present-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильную форму.',
        items: [
          { question: 'я прихожу', options: ['geliyorum', 'gelyorum', 'geliyörüm'], correctIndex: 0 },
          { question: 'ты работаешь', options: ['çalışıyorum', 'çalışiyorsun', 'çalışıyorsun'], correctIndex: 2 },
          { question: 'он читает', options: ['okuyor', 'okıyor', 'okuyur'], correctIndex: 0 },
          { question: 'я ем', options: ['yemiyorum', 'yiyorum', 'yemekyorum'], correctIndex: 1 },
          { question: 'мы идём', options: ['gidiyoruz', 'gitiyoruz', 'gidiyorlar'], correctIndex: 0 },
          { question: 'я жду', options: ['bekleyorum', 'bekliyorum', 'beklıyorum'], correctIndex: 1 },
        ],
      },
      {
        id: 'seed-tr-grammar-present-ex2',
        type: 'fill-blank',
        instruction: 'Допишите окончание.',
        items: [
          { text: 'Ben Türkçe öğren___. (учу)', blanks: [['iyorum']] },
          { text: 'Sen ne yap___? (делаешь)', blanks: [['ıyorsun']] },
          { text: 'Biz kahve iç___. (пьём)', blanks: [['iyoruz']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-places',
    topicId: 'tr-places',
    title: 'Где? Куда? Откуда? — -de, -e, -den',
    explanation: `## Главное
Предлогов «в, на, из» нет — вместо них окончания на конце слова:
где? -de / -da — evde (дома, в доме)
куда? -e / -a — eve (домой, в дом)
откуда? -den / -dan — evden (из дома)

## Выбор гласной — 2 варианта
Последняя гласная a, ı, o, u → -da, -a, -dan: okulda, okula, okuldan
Последняя гласная e, i, ö, ü → -de, -e, -den: evde, eve, evden

## Твёрдые согласные: d → t
Если слово кончается на ç, f, h, k, p, s, ş, t, то -de / -den становятся -te / -ten:
market → markette, marketten · kitap → kitapta · üç → üçte
💡 Запоминалка: «Fıstıkçı Şahap» — в ней все эти буквы.

## «Куда?» после гласной — с -y-
oda → odaya, Antalya → Antalya'ya, hastane → hastaneye

## Имена и города — через апостроф
İstanbul'da — в Стамбуле, İstanbul'a — в Стамбул, Rusya'dan — из России

## Вопросы
Nerede? — Где? · Nereye? — Куда? · Nereden? — Откуда?
Nerelisin? — Откуда ты родом?

## Где чаще всего ошибаются
✘ Ben gidiyorum ev. → ✔ Eve gidiyorum. (куда — окончание, глагол в конце)
✘ marketde → ✔ markette
✘ okule → ✔ okula`,
    examples: ['Evdeyim. — Я дома.', 'Eve gidiyorum. — Я иду домой.', "İstanbul'dan geliyoruz. — Мы едем из Стамбула.", 'Markette su var mı? — В магазине есть вода?', 'Denize gidiyoruz. — Мы едем на море.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-places-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильную форму.',
        items: [
          { question: 'в школе', options: ['okulda', 'okulde', 'okula'], correctIndex: 0 },
          { question: 'домой (в дом)', options: ['evde', 'eve', 'evden'], correctIndex: 1 },
          { question: 'из Стамбула', options: ["İstanbul'dan", "İstanbul'den", "İstanbul'da"], correctIndex: 0 },
          { question: 'в магазине', options: ['markette', 'marketde', 'marketta'], correctIndex: 0 },
          { question: 'в комнату', options: ['odaya', 'odaa', 'odada'], correctIndex: 0 },
          { question: 'Где аптека?', options: ['Eczane nereye?', 'Eczane nerede?', 'Eczane nereden?'], correctIndex: 1 },
        ],
      },
      {
        id: 'seed-tr-grammar-places-ex2',
        type: 'fill-blank',
        instruction: 'Допишите окончание.',
        items: [
          { text: 'Ev___ gidiyorum. (домой)', blanks: [['e']] },
          { text: 'Çocuklar okul___. (в школе)', blanks: [['da']] },
          { text: 'Otel___ geliyorum. (из отеля)', blanks: [['den']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-questions',
    topicId: 'tr-questions',
    title: '«Не делаю» и «делаешь?»: отрицание и вопросы',
    explanation: `## «Не» — -mı- / -mi- / -mu- / -mü- перед -yor
gel → gelmiyorum — я не прихожу
yap → yapmıyorum — я не делаю
oku → okumuyorum — я не читаю
gör → görmüyorum — я не вижу
Гласная — по последней гласной основы (4 варианта): a, ı → ı · e, i → i · o, u → u · ö, ü → ü
anla → anlamıyorum — я не понимаю · bil → bilmiyorum — я не знаю

## Вопрос «да / нет» — отдельное слово mu
После -yor всегда mu (из-за «o»), и окончание лица переходит на него:
geliyor muyum? — я прихожу?
geliyor musun? — ты приходишь?
geliyor mu? — он приходит?
geliyor muyuz? — мы приходим?
geliyor musunuz? — вы приходите?
geliyorlar mı? — они приходят?
💡 Ответ: Evet, geliyorum. / Hayır, gelmiyorum.

## Вопросительные слова — без mu
ne — что, kim — кто, nerede — где, nereye — куда, ne zaman — когда, neden — почему, nasıl — как, kaç — сколько, hangi — какой
Ne yapıyorsun? — Что делаешь?
Nereye gidiyorsun? — Куда идёшь?
💡 Вопросительное слово обычно стоит прямо перед глаголом.

## Где чаще всего ошибаются
✘ Ne yapıyor musun? → ✔ Ne yapıyorsun? (с вопросительным словом mu не нужен)
✘ gidiyorsun mu? → ✔ gidiyor musun?
✘ anlıyorum değil → ✔ anlamıyorum`,
    examples: ['Anlamıyorum. — Я не понимаю.', 'Bilmiyorum. — Я не знаю.', 'Geliyor musun? — Ты придёшь?', 'Nereye gidiyorsun? — Куда идёшь?', 'Neden gelmiyorsun? — Почему ты не приходишь?'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-questions-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'я не понимаю', options: ['anlamıyorum', 'anlamiyorum', 'anlıyorum değil'], correctIndex: 0 },
          { question: 'ты идёшь?', options: ['gidiyor musun?', 'gidiyorsun mı?', 'gidiyor misin?'], correctIndex: 0 },
          { question: 'он не работает', options: ['çalışmıyor', 'çalışmiyor', 'çalışmuyor'], correctIndex: 0 },
          { question: 'Что ты делаешь?', options: ['Ne yapıyorsun?', 'Ne yapıyor musun?'], correctIndex: 0 },
          { question: 'почему', options: ['nasıl', 'neden', 'ne zaman'], correctIndex: 1 },
        ],
      },
      {
        id: 'seed-tr-grammar-questions-ex2',
        type: 'fill-blank',
        instruction: 'Допишите.',
        items: [
          { text: 'Ben bil___. (не знаю)', blanks: [['miyorum']] },
          { text: 'Kahve içiyor ___? (ты пьёшь?)', blanks: [['musun']] },
          { text: 'Ne ___ geliyorsun? (когда)', blanks: [['zaman']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-time',
    topicId: 'tr-time',
    title: 'Дни недели и «который час?»',
    explanation: `## Дни недели
pazartesi — понедельник, salı — вторник, çarşamba — среда, perşembe — четверг,
cuma — пятница, cumartesi — суббота, pazar — воскресенье
«В понедельник» — просто pazartesi или pazartesi günü: Cuma günü çalışıyorum. — В пятницу я работаю.

## Когда?
bugün — сегодня, yarın — завтра, dün — вчера
sabah — утром, akşam — вечером, gece — ночью, hafta sonu — на выходных
💡 Эти слова не требуют окончаний: Yarın geliyorum. — Завтра приду.

## Который час? — Saat kaç?
Saat üç. — Три часа.
Saat üç buçuk. — Половина четвёртого (3:30).
Saat on iki. — Двенадцать.
💡 «Половина первого» — особая: yarım (12:30 = saat yarım).

## Во сколько? — Saat kaçta?
Ответ — число + -de / -da (-te / -ta после твёрдых):
birde (в 1), ikide (в 2), üçte (в 3), dörtte (в 4), beşte (в 5), altıda (в 6), yedide (в 7), sekizde (в 8), dokuzda (в 9), onda (в 10)
Saat beşte geliyorum. — Я приду в пять.

## Где чаще всего ошибаются
✘ Saat ne? → ✔ Saat kaç?
✘ beşde → ✔ beşte (ş — твёрдая)
✘ pazar = только «рынок» → ✔ ещё и «воскресенье»`,
    examples: ['Saat kaç? — Который час?', 'Saat üç buçuk. — Половина четвёртого.', 'Saat kaçta? — Во сколько?', 'Saat beşte. — В пять.', 'Yarın görüşürüz. — Увидимся завтра.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-time-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'вторник', options: ['salı', 'cuma', 'pazar'], correctIndex: 0 },
          { question: 'завтра', options: ['dün', 'yarın', 'bugün'], correctIndex: 1 },
          { question: 'в пять (часов)', options: ['beşte', 'beşde', 'beşta'], correctIndex: 0 },
          { question: '3:30', options: ['üç buçuk', 'üç yarım', 'buçuk üç'], correctIndex: 0 },
          { question: 'пятница', options: ['perşembe', 'cuma', 'cumartesi'], correctIndex: 1 },
        ],
      },
      {
        id: 'seed-tr-grammar-time-ex2',
        type: 'fill-blank',
        instruction: 'Допишите.',
        items: [
          { text: 'Saat ___? (который час)', blanks: [['kaç']] },
          { text: 'Yarın saat iki___ geliyorum. (в два)', blanks: [['de']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-cafe',
    topicId: 'tr-cafe',
    title: 'Как заказать и спросить цену',
    explanation: `## Заказать
… lütfen — … пожалуйста: Bir çay lütfen. — Один чай, пожалуйста.
… istiyorum — я хочу …: Balık istiyorum. — Я хочу рыбу.
… alabilir miyim? — можно мне …?: Su alabilir miyim? — Можно воды?
💡 alabilir miyim — готовая вежливая фраза, разбирать её пока не нужно.

## Числа и количество
После числа — без -lar: iki çay — два чая, üç bilet — три билета.
bir = «один» и «какой-то»: bir kahve — (один) кофе.

## Не хочу
istiyorum → istemiyorum: Şeker istemiyorum. — Мне без сахара.

## Цена
Ne kadar? — Сколько стоит?
Bu kaç lira? — Сколько это лир?
Çok pahalı! — Очень дорого! · Ucuz. — Дёшево.

## В конце
Hesap lütfen. — Счёт, пожалуйста.
Kartla ödeyebilir miyim? — Можно картой?
Çok lezzetli, teşekkürler! — Очень вкусно, спасибо!

## Где чаще всего ошибаются
✘ iki çaylar → ✔ iki çay
✘ Ben istiyorum çay. → ✔ Çay istiyorum. (глагол в конце)`,
    examples: ['Bir çay lütfen. — Один чай, пожалуйста.', 'Balık istiyorum. — Я хочу рыбу.', 'Su alabilir miyim? — Можно воды?', 'Ne kadar? — Сколько стоит?', 'Hesap lütfen. — Счёт, пожалуйста.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-cafe-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'Счёт, пожалуйста.', options: ['Hesap lütfen.', 'Para lütfen.', 'Menü lütfen.'], correctIndex: 0 },
          { question: 'два чая', options: ['iki çaylar', 'iki çay'], correctIndex: 1 },
          { question: 'Сколько стоит?', options: ['Ne kadar?', 'Ne zaman?', 'Nasıl?'], correctIndex: 0 },
          { question: 'Очень вкусно!', options: ['Çok lezzetli!', 'Çok pahalı!', 'Çok soğuk!'], correctIndex: 0 },
          { question: 'Я хочу рыбу.', options: ['Balık istiyorum.', 'İstiyorum balık.', 'Balık var istiyorum.'], correctIndex: 0 },
        ],
      },
      {
        id: 'seed-tr-grammar-cafe-ex2',
        type: 'fill-blank',
        instruction: 'Допишите.',
        items: [
          { text: 'Bir kahve ___. (хочу)', blanks: [['istiyorum']] },
          { text: 'Su alabilir ___? (можно мне?)', blanks: [['miyim']] },
          { text: 'Şeker ___. (не хочу)', blanks: [['istemiyorum']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
];
