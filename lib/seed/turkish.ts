import { GrammarTopic, Phrase, Topic, Word } from '@/types/models';
import { createInitialReviewState } from '@/lib/learning/review';

/**
 * Turkish A1, for self-study (no teacher): the first steps in order.
 * `english` holds the Turkish text — it is the field for the language being learned.
 */

export const TURKISH_TOPICS: Topic[] = [
  { id: 'tr-my-words', title: 'Мои слова', emoji: '✍️', group: 'class', order: 0, lang: 'tr' }, // «+ слово»; hidden while empty
  { id: 'tr-alphabet', title: '1. Алфавит и произношение', emoji: '🔤', group: 'class', order: 201, lang: 'tr', level: 1 },
  { id: 'tr-greetings', title: '2. Привет и вежливость', emoji: '👋', group: 'class', order: 202, lang: 'tr', level: 1 },
  { id: 'tr-numbers', title: '3. Числа', emoji: '🔢', group: 'class', order: 203, lang: 'tr', level: 1 },
  { id: 'tr-pronouns', title: '4. Я, ты, он + «быть»', emoji: '🙋', group: 'class', order: 204, lang: 'tr', level: 1 },
  { id: 'tr-plural', title: '5. Гармония гласных и -lar / -ler', emoji: '🎵', group: 'class', order: 205, lang: 'tr', level: 1 },
  { id: 'tr-var-yok', title: '6. Есть / нет: var / yok', emoji: '🏠', group: 'class', order: 206, lang: 'tr', level: 1 },
];

export const DATE = '2026-12-08';
const review = () => createInitialReviewState(new Date(`${DATE}T00:00:00Z`));
const slug = (s: string) => s.replace(/[?!.,]/g, '').replace(/\s+/g, '-').toLowerCase();

export type Entry = [turkish: string, russian: string, sound: string, example?: string, exampleRu?: string, notes?: string];

export function words(category: string, entries: Entry[]): Word[] {
  return entries.map(([english, translation, ruPronunciation, example, exampleTranslation, notes]) => ({
    id: `seed-tr-word-${slug(english)}`,
    english,
    translation,
    ruPronunciation,
    ...(example && { example }),
    ...(exampleTranslation && { exampleTranslation }),
    ...(notes && { notes }),
    category,
    tags: [],
    dateAdded: DATE,
    review: review(),
  }));
}

export function phrases(category: string, entries: [string, string][]): Phrase[] {
  return entries.map(([english, translation]) => ({
    id: `seed-tr-phrase-${slug(english)}`,
    english,
    translation,
    category,
    tags: [],
    dateAdded: DATE,
    review: review(),
  }));
}

export const turkishWords: Word[] = [
  ...words('tr-alphabet', [
    ['çay', 'чай', 'чай', 'Çay lütfen.', 'Чай, пожалуйста.', 'ç = «ч»'],
    ['şeker', 'сахар', 'шекер', 'Şeker var mı?', 'Сахар есть?', 'ş = «ш»'],
    ['cam', 'стекло', 'джам', undefined, undefined, 'c = «дж», а не «ц»!'],
    ['dağ', 'гора', 'даа', 'Dağ çok güzel.', 'Гора очень красивая.', 'ğ не читается — тянет гласную: «даа»'],
    ['kız', 'девочка / дочь', 'кыз', 'Bu kız benim kızım.', 'Эта девочка — моя дочь.', 'ı (без точки) = «ы»'],
    ['göz', 'глаз', 'гёз', undefined, undefined, 'ö = «ё» как в «мёд»'],
    ['gül', 'роза', 'гюль', undefined, undefined, 'ü = «ю» как в «тюль»'],
    ['yol', 'дорога', 'йол', undefined, undefined, 'y = «й»'],
    ['hava', 'погода / воздух', 'хава', 'Hava güzel.', 'Погода хорошая.', 'h — лёгкое «х» на выдохе'],
    ['güzel', 'красивый / хороший', 'гюзель', 'Çok güzel!', 'Очень красиво!'],
    ['çok', 'очень / много', 'чок', 'Çok teşekkürler.', 'Большое спасибо.'],
  ]),
  ...words('tr-greetings', [
    ['merhaba', 'здравствуйте / привет', 'мерхаба', 'Merhaba, nasılsın?', 'Привет, как ты?', 'подходит всегда и всем'],
    ['selam', 'привет', 'селям', undefined, undefined, 'по-дружески'],
    ['günaydın', 'доброе утро', 'гюнайдын', 'Günaydın anne!', 'Доброе утро, мама!'],
    ['iyi akşamlar', 'добрый вечер', 'ийи акшамлар'],
    ['iyi geceler', 'спокойной ночи', 'ийи геджелер'],
    ['hoşça kal', 'пока (говорит тот, кто уходит)', 'хошча кал', undefined, undefined, 'отвечают: güle güle'],
    ['güle güle', 'пока (говорит тот, кто остаётся)', 'гюле гюле', undefined, undefined, 'дословно «смеясь, смеясь» — иди с улыбкой'],
    ['nasılsın', 'как ты? / как дела?', 'насылсын', 'Nasılsın? — İyiyim, teşekkürler.', 'Как ты? — Хорошо, спасибо.', 'на «вы»: nasılsınız'],
    ['iyiyim', 'я в порядке / хорошо', 'ийийим'],
    ['teşekkür ederim', 'спасибо', 'тешеккюр эдерим', undefined, undefined, 'проще: teşekkürler / sağ ol'],
    ['sağ ol', 'спасибо (просто, по-дружески)', 'саа ол'],
    ['lütfen', 'пожалуйста (когда просишь)', 'лютфен', 'Su lütfen.', 'Воды, пожалуйста.'],
    ['rica ederim', 'пожалуйста / не за что (в ответ на спасибо)', 'риджа эдерим'],
    ['evet', 'да', 'эвет'],
    ['hayır', 'нет', 'хайыр'],
    ['tamam', 'хорошо / ладно / ок', 'тамам'],
    ['özür dilerim', 'извините (я виновата)', 'озюр дилерим'],
    ['affedersiniz', 'извините (чтобы обратиться)', 'аффедерсиниз', 'Affedersiniz, tuvalet nerede?', 'Извините, где туалет?'],
    ['memnun oldum', 'приятно познакомиться', 'мемнун олдум'],
  ]),
  ...words('tr-numbers', [
    ['sıfır', '0', 'сыфыр'],
    ['bir', '1', 'бир'],
    ['iki', '2', 'ики'],
    ['üç', '3', 'юч'],
    ['dört', '4', 'дёрт'],
    ['beş', '5', 'беш'],
    ['altı', '6', 'алты'],
    ['yedi', '7', 'йеди'],
    ['sekiz', '8', 'секиз'],
    ['dokuz', '9', 'докуз'],
    ['on', '10', 'он'],
    ['yirmi', '20', 'йирми'],
    ['otuz', '30', 'отуз'],
    ['kırk', '40', 'кырк'],
    ['elli', '50', 'элли'],
    ['altmış', '60', 'алтмыш'],
    ['yetmiş', '70', 'йетмиш'],
    ['seksen', '80', 'сексен'],
    ['doksan', '90', 'доксан'],
    ['yüz', '100', 'юз'],
  ]),
  ...words('tr-pronouns', [
    ['ben', 'я', 'бен'],
    ['sen', 'ты', 'сен'],
    ['o', 'он / она / оно', 'о', undefined, undefined, 'одно слово для «он», «она» и «оно»'],
    ['biz', 'мы', 'биз'],
    ['siz', 'вы', 'сиз', undefined, undefined, 'и «вы» нескольким, и вежливое «Вы» одному'],
    ['onlar', 'они', 'онлар'],
    ['öğrenci', 'студент(ка) / ученик', 'ёренджи', 'Ben öğrenciyim.', 'Я студентка.'],
    ['öğretmen', 'учитель', 'ёретмен', 'O öğretmen.', 'Она учитель.'],
    ['doktor', 'врач', 'доктор'],
    ['mutlu', 'счастливый', 'мутлу', 'Biz mutluyuz.', 'Мы счастливы.'],
    ['yorgun', 'уставший', 'йоргун', 'Yorgun musun?', 'Ты устала?'],
    ['aç', 'голодный', 'ач', 'Ben açım.', 'Я голодна.'],
    ['evli', 'женат / замужем', 'эвли', 'Evli misin?', 'Ты замужем / женат?'],
    ['Rus', 'русский / русская', 'рус', 'Ben Rusum.', 'Я русская.'],
    ['Türk', 'турок / турчанка', 'тюрк'],
    ['değil', 'не (не являюсь)', 'деиль', 'Ben yorgun değilim.', 'Я не устала.'],
  ]),
  ...words('tr-plural', [
    ['ev', 'дом', 'эв', 'Evler', 'дома'],
    ['kitap', 'книга', 'китап', 'Kitaplar', 'книги'],
    ['araba', 'машина', 'араба', 'Arabalar', 'машины'],
    ['okul', 'школа', 'окул', 'Okullar', 'школы'],
    ['kedi', 'кошка', 'кеди', 'Kediler', 'кошки'],
    ['köpek', 'собака', 'кёпек', 'Köpekler', 'собаки'],
    ['çocuk', 'ребёнок', 'чоджук', 'Çocuklar', 'дети'],
    ['kadın', 'женщина', 'кадын', 'Kadınlar', 'женщины'],
    ['adam', 'мужчина', 'адам', 'Adamlar', 'мужчины'],
    ['gün', 'день', 'гюн', 'Günler', 'дни'],
    ['el', 'рука (кисть)', 'эль', 'Eller', 'руки'],
  ]),
  ...words('tr-var-yok', [
    ['var', 'есть / имеется', 'вар', 'Evde ekmek var.', 'Дома есть хлеб.'],
    ['yok', 'нет / отсутствует', 'йок', 'Süt yok.', 'Молока нет.'],
    ['bu', 'это / этот', 'бу', 'Bu ne?', 'Что это?'],
    ['şu', 'вот то / вон тот', 'шу'],
    ['ne', 'что', 'нэ'],
    ['kim', 'кто', 'ким', 'Bu kim?', 'Кто это?'],
    ['nerede', 'где', 'нереде', 'Otel nerede?', 'Где отель?'],
    ['su', 'вода', 'су'],
    ['ekmek', 'хлеб', 'экмек'],
    ['kahve', 'кофе', 'кахве'],
    ['süt', 'молоко', 'сют'],
    ['masa', 'стол', 'маса'],
    ['sandalye', 'стул', 'сандалье'],
    ['oda', 'комната', 'ода'],
    ['para', 'деньги', 'пара', 'Param yok.', 'У меня нет денег.'],
  ]),
];

export const turkishPhrases: Phrase[] = [
  ...phrases('tr-greetings', [
    ['Adın ne?', 'Как тебя зовут?'],
    ['Benim adım Jay.', 'Меня зовут Джей.'],
    ['Sen nasılsın?', 'А ты как?'],
    ['Ben de iyiyim, teşekkürler.', 'Я тоже хорошо, спасибо.'],
    ['Görüşürüz!', 'Увидимся!'],
    ['Türkçe öğreniyorum.', 'Я учу турецкий.'],
    ['Anlamadım.', 'Я не поняла.'],
    ['Tekrar eder misiniz?', 'Повторите, пожалуйста?'],
  ]),
  ...phrases('tr-numbers', [
    ['Kaç yaşındasın?', 'Сколько тебе лет?'],
    ['Otuz yaşındayım.', 'Мне тридцать лет.'],
    ['Bu kaç lira?', 'Сколько это стоит (лир)?'],
  ]),
  ...phrases('tr-pronouns', [
    ['Ben öğrenciyim.', 'Я студентка.'],
    ['Sen yorgun musun?', 'Ты устала?'],
    ['O doktor.', 'Он врач.'],
    ['Biz mutluyuz.', 'Мы счастливы.'],
    ['Ben yorgun değilim.', 'Я не устала.'],
    ['Siz öğretmen misiniz?', 'Вы учитель?'],
  ]),
  ...phrases('tr-plural', [
    ['İki kitap var.', 'Есть две книги.'],
    ['Çocuklar okulda.', 'Дети в школе.'],
  ]),
  ...phrases('tr-var-yok', [
    ['Evde ekmek var mı?', 'Дома есть хлеб?'],
    ['Evet, var.', 'Да, есть.'],
    ['Hayır, yok.', 'Нет, нету.'],
    ['Bu bir kitap.', 'Это книга.'],
    ['Odada iki sandalye var.', 'В комнате два стула.'],
  ]),
];

export const turkishGrammar: GrammarTopic[] = [
  {
    id: 'seed-tr-grammar-alphabet',
    topicId: 'tr-alphabet',
    title: 'Турецкий алфавит: как читать',
    explanation: `## Главное
Турецкий читается так, как пишется: одна буква — один звук. Выучите 8 «особых» букв — и сможете прочитать любое слово, даже не зная его.
Алфавит латинский, 29 букв. Букв q, w, x нет.

## Буквы, которые читаются не как в английском
c — «дж»: cam (джам) — стекло, cadde (джадде) — проспект
ç — «ч»: çay (чай) — чай
ş — «ш»: şeker (шекер) — сахар
ğ — не читается, просто удлиняет гласную перед ней: dağ (даа) — гора
ı (без точки) — «ы»: kız (кыз) — девочка
i (с точкой) — «и»: iki (ики) — два
ö — «ё» как в «мёд»: göz (гёз) — глаз
ü — «ю» как в «тюль»: gül (гюль) — роза
y — «й»: yol (йол) — дорога
j — «ж», h — лёгкое «х» на выдохе, e — «э / е»

## Большие и маленькие I
I ı — без точки («ы»), İ i — с точкой («и»). Это две разные буквы!
İstanbul — с точкой даже в большой букве.
💡 Ставя точку не туда, можно сказать совсем другое слово, поэтому смотрите на точки.

## Ударение
Обычно на последний слог: merhaBA, güzEL.
Исключения есть (например, многие названия городов: ANkara, İZmir) — их запоминаем на слух. Нажимайте 🔊, чтобы слышать.

## Где чаще всего ошибаются
✘ cam как «кам» или «цам» → ✔ «джам»
✘ dağ как «даг» → ✔ «даа»
✘ kız как «киз» → ✔ «кыз»`,
    examples: ['çay — чай', 'şeker — сахар', 'cam — стекло (джам)', 'dağ — гора (даа)', 'kız — девочка (кыз)'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-alphabet-ex1',
        type: 'multiple-choice',
        instruction: 'Как это читается?',
        items: [
          { question: 'çay', options: ['чай', 'кай', 'сай'], correctIndex: 0 },
          { question: 'cam', options: ['кам', 'цам', 'джам'], correctIndex: 2 },
          { question: 'dağ', options: ['даг', 'даа', 'дах'], correctIndex: 1 },
          { question: 'kız', options: ['киз', 'кыз', 'кис'], correctIndex: 1 },
          { question: 'şeker', options: ['секер', 'шекер', 'чекер'], correctIndex: 1 },
          { question: 'gül', options: ['гуль', 'гюль', 'гель'], correctIndex: 1 },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-greetings',
    topicId: 'tr-greetings',
    title: 'Как здороваться, прощаться и благодарить',
    explanation: `## Привет
merhaba — «здравствуйте / привет», подходит всегда и всем
selam — «привет», с друзьями
günaydın — «доброе утро» (до ~11 часов)
iyi akşamlar — «добрый вечер», iyi geceler — «спокойной ночи»

## Пока — зависит от того, кто уходит
Уходящий говорит: hoşça kal — «оставайся счастливо»
Остающийся отвечает: güle güle — «иди с улыбкой»
💡 Если уходите вы — hoşça kal. Если уходят от вас — güle güle.
Görüşürüz! — «Увидимся!» — говорят оба.

## «Ты» и «Вы»
Nasılsın? — Как ты? (другу)
Nasılsınız? — Как Вы? (вежливо или нескольким)
Ответ: İyiyim, teşekkürler. Sen nasılsın? — Хорошо, спасибо. А ты?

## Спасибо и пожалуйста
teşekkür ederim — спасибо (вежливо); teşekkürler / sağ ol — проще
lütfen — «пожалуйста», когда ПРОСИШЬ: Su lütfen. — Воды, пожалуйста.
rica ederim — «пожалуйста / не за что», когда ОТВЕЧАЕШЬ на спасибо
✘ Teşekkürler! — Lütfen. → ✔ Teşekkürler! — Rica ederim.

## Извините
affedersiniz — чтобы обратиться к кому-то: Affedersiniz, … nerede? — Извините, где …?
özür dilerim — когда виноваты: Özür dilerim! — Простите!`,
    examples: ['Merhaba! Nasılsın? — Привет! Как ты?', 'İyiyim, teşekkürler. — Хорошо, спасибо.', 'Hoşça kal! — Güle güle! — Пока! — Пока!', 'Su lütfen. — Воды, пожалуйста.', 'Teşekkürler! — Rica ederim. — Спасибо! — Не за что.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-greetings-ex1',
        type: 'multiple-choice',
        instruction: 'Что сказать?',
        items: [
          { question: 'Вы уходите из гостей. Вы говорите…', options: ['güle güle', 'hoşça kal', 'günaydın'], correctIndex: 1 },
          { question: 'Гость уходит. Вы (хозяйка) отвечаете…', options: ['güle güle', 'hoşça kal', 'lütfen'], correctIndex: 0 },
          { question: 'Вам сказали «Teşekkürler!». Вы отвечаете…', options: ['Lütfen.', 'Rica ederim.', 'Evet.'], correctIndex: 1 },
          { question: 'Утро, вы здороваетесь…', options: ['İyi geceler', 'Günaydın', 'İyi akşamlar'], correctIndex: 1 },
          { question: 'Вежливо спросить у незнакомого «Как Вы?»', options: ['Nasılsın?', 'Nasılsınız?', 'Adın ne?'], correctIndex: 1 },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-numbers',
    topicId: 'tr-numbers',
    title: 'Числа: как собрать любое число',
    explanation: `## 0–10
sıfır 0 · bir 1 · iki 2 · üç 3 · dört 4 · beş 5 · altı 6 · yedi 7 · sekiz 8 · dokuz 9 · on 10

## Десятки
on 10 · yirmi 20 · otuz 30 · kırk 40 · elli 50 · altmış 60 · yetmiş 70 · seksen 80 · doksan 90 · yüz 100

## Собираем как конструктор: десятки + единицы
11 = on bir (десять один)
25 = yirmi beş
48 = kırk sekiz
99 = doksan dokuz
Сотни: yüz 100, iki yüz 200, beş yüz 500. 1000 — bin.
💡 «Одна сотня» — просто yüz (не bir yüz), «одна тысяча» — просто bin.

## После числа — единственное число!
iki kitap — две книги (дословно «две книга»)
üç çocuk — трое детей
✘ iki kitaplar → ✔ iki kitap

## Полезное
Kaç? — Сколько? · Kaç yaşındasın? — Сколько тебе лет? · Bu kaç lira? — Сколько это стоит?`,
    examples: ['on bir — 11', 'yirmi beş — 25', 'kırk sekiz — 48', 'iki yüz — 200', 'iki kitap — две книги'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-numbers-ex1',
        type: 'fill-blank',
        instruction: 'Напишите число по-турецки.',
        items: [
          { text: '3 = ___', blanks: [['üç']] },
          { text: '7 = ___', blanks: [['yedi']] },
          { text: '12 = ___', blanks: [['on iki']] },
          { text: '25 = ___', blanks: [['yirmi beş']] },
          { text: '40 = ___', blanks: [['kırk']] },
          { text: '100 = ___', blanks: [['yüz']] },
        ],
      },
      {
        id: 'seed-tr-grammar-numbers-ex2',
        type: 'multiple-choice',
        instruction: 'Как правильно?',
        items: [
          { question: 'три книги', options: ['üç kitaplar', 'üç kitap'], correctIndex: 1 },
          { question: '100', options: ['bir yüz', 'yüz'], correctIndex: 1 },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-to-be',
    topicId: 'tr-pronouns',
    title: '«Я есть»: окончания вместо глагола «быть»',
    explanation: `## Главная идея
В турецком нет отдельного «am / is / are». «Быть» — это окончание, которое приклеивается к слову:
öğrenci — студент → öğrenciyim — я студент(ка)
Порядок слов: кто + что/какой + окончание. Глагол (здесь окончание) — всегда в конце.

## Окончания по лицам
ben — -im: öğrenciyim — я студентка
sen — -sin: öğrencisin — ты студентка
o — ничего: o öğrenci — он(а) студент
biz — -iz: öğrenciyiz — мы студенты
siz — -siniz: öğrencisiniz — вы студенты
onlar — (-ler): onlar öğrenci(ler) — они студенты
💡 ben / sen можно не говорить — окончание и так показывает, кто: Yorgunum. — Я устала.

## Гармония: гласная в окончании подстраивается под слово
Смотрим на последнюю гласную слова:
a, ı → ı: aç → açım (я голодна)
e, i → i: evli → evliyim (я замужем)
o, u → u: yorgun → yorgunum (я устала)
ö, ü → ü: Türk → Türküm (я турчанка)
💡 Если слово кончается на гласную, добавляем «y»: öğrenci + y + im = öğrenciyim, mutlu + y + uz = mutluyuz.

## Не: değil + окончание
Ben yorgun değilim. — Я не устала.
O doktor değil. — Он не врач.
Biz evli değiliz. — Мы не женаты.

## Вопрос: mi / mı / mu / mü — пишется отдельно, окончание лица — к нему
Sen yorgun musun? — Ты устала?
O doktor mu? — Он врач?
Siz öğretmen misiniz? — Вы учитель?
Ответ: Evet, yorgunum. / Hayır, yorgun değilim.

## Где чаще всего ошибаются
✘ Ben öğrenci. → ✔ Ben öğrenciyim. (окончание нужно!)
✘ Ben yorgunım. → ✔ Ben yorgunum. (последняя гласная u → um)
✘ Sen yorgunmusun? → ✔ Sen yorgun musun? (mu — отдельно)`,
    examples: ['Ben öğrenciyim. — Я студентка.', 'Sen yorgun musun? — Ты устала?', 'O doktor. — Он врач.', 'Biz mutluyuz. — Мы счастливы.', 'Ben aç değilim. — Я не голодна.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-to-be-ex1',
        type: 'fill-blank',
        instruction: 'Допишите окончание (я / ты / мы …).',
        items: [
          { text: 'Ben öğrenci___. (я студентка)', blanks: [['yim']] },
          { text: 'Ben yorgun___. (я устала)', blanks: [['um']] },
          { text: 'Sen evli___. (ты замужем)', blanks: [['sin']] },
          { text: 'Biz mutlu___. (мы счастливы)', blanks: [['yuz']] },
          { text: 'Ben aç___. (я голодна)', blanks: [['ım']] },
          { text: 'Siz öğretmen___. (вы учитель)', blanks: [['siniz']] },
        ],
      },
      {
        id: 'seed-tr-grammar-to-be-ex2',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'Ты устала?', options: ['Sen yorgun musun?', 'Sen yorgun misin?', 'Sen yorgunmusun?'], correctIndex: 0 },
          { question: 'Я не врач.', options: ['Ben doktor yok.', 'Ben doktor değilim.', 'Ben değil doktor.'], correctIndex: 1 },
          { question: 'Он учитель?', options: ['O öğretmen mi?', 'O öğretmen mu?', 'Mi o öğretmen?'], correctIndex: 0 },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-plural',
    topicId: 'tr-plural',
    title: 'Гармония гласных и множественное число -lar / -ler',
    explanation: `## Гармония гласных — главный закон турецкого
Окончания меняют гласную, чтобы звучать «в тон» слову. Смотрим на ПОСЛЕДНЮЮ гласную слова.
Твёрдые (задние) гласные: a, ı, o, u
Мягкие (передние) гласные: e, i, ö, ü

## Множественное число: -lar или -ler
последняя гласная a, ı, o, u → -lar: kitap → kitaplar, okul → okullar, kadın → kadınlar
последняя гласная e, i, ö, ü → -ler: ev → evler, kedi → kediler, göz → gözler, gün → günler
💡 Это «двойная» гармония (2 варианта: a / e). В окончании «быть» (прошлая тема) — «четверная» (ı / i / u / ü).

## Когда НЕ ставим -lar / -ler
После чисел: iki kitap — две книги (✘ iki kitaplar)
После «много / несколько» тоже обычно без него: çok kitap — много книг

## Примеры
araba → arabalar — машины
çocuk → çocuklar — дети
köpek → köpekler — собаки
el → eller — руки

## Где чаще всего ошибаются
✘ evlar → ✔ evler (e — мягкая)
✘ kitapler → ✔ kitaplar (последняя гласная a)
✘ üç çocuklar → ✔ üç çocuk`,
    examples: ['ev → evler — дома', 'kitap → kitaplar — книги', 'kedi → kediler — кошки', 'okul → okullar — школы', 'İki kitap var. — Есть две книги.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-plural-ex1',
        type: 'fill-blank',
        instruction: 'Поставьте во множественное число: -lar или -ler?',
        items: [
          { text: 'ev → ev___', blanks: [['ler']] },
          { text: 'kitap → kitap___', blanks: [['lar']] },
          { text: 'kedi → kedi___', blanks: [['ler']] },
          { text: 'okul → okul___', blanks: [['lar']] },
          { text: 'göz → göz___', blanks: [['ler']] },
          { text: 'kadın → kadın___', blanks: [['lar']] },
        ],
      },
      {
        id: 'seed-tr-grammar-plural-ex2',
        type: 'multiple-choice',
        instruction: 'Как правильно?',
        items: [
          { question: 'две собаки', options: ['iki köpekler', 'iki köpek', 'iki köpeklar'], correctIndex: 1 },
          { question: 'дети', options: ['çocukler', 'çocuklar'], correctIndex: 1 },
          { question: 'дни', options: ['günlar', 'günler'], correctIndex: 1 },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-var-yok',
    topicId: 'tr-var-yok',
    title: 'var / yok — «есть» и «нет»',
    explanation: `## Что это
var — «есть, имеется», yok — «нет, отсутствует». Стоят в конце предложения.
Evde ekmek var. — Дома есть хлеб.
Süt yok. — Молока нет.

## Вопрос: var mı? / yok mu?
Ekmek var mı? — Хлеб есть?
Ответ: Evet, var. — Да, есть. / Hayır, yok. — Нет.
💡 mı здесь пишется отдельно, как в вопросах с «быть».

## Где? — окончание -de / -da (в, на)
ev → evde — дома (в доме), oda → odada — в комнате, masa → masada — на столе
По гармонии: последняя гласная a, ı, o, u → -da; e, i, ö, ü → -de.
Odada iki sandalye var. — В комнате два стула.

## «У меня есть / нет» — готовые фразы
Param var. — У меня есть деньги. · Param yok. — У меня нет денег.
Zamanım yok. — У меня нет времени.
💡 -m в конце слова значит «мой»: para → param (мои деньги). Подробно — в следующих темах, а пока запомните фразы целиком.

## Это / то: bu, şu, o
bu — это (рядом), şu — вон то (подальше), o — то (далеко)
Bu ne? — Что это? · Bu bir kitap. — Это книга. · Bu kim? — Кто это?

## Где чаще всего ошибаются
✘ Ben yok ekmek. → ✔ Ekmek yok. (var / yok — в конце)
✘ Değil ekmek. → ✔ Ekmek yok. (değil — «не являюсь», а «нету» — yok)`,
    examples: ['Evde ekmek var. — Дома есть хлеб.', 'Süt yok. — Молока нет.', 'Çay var mı? — Чай есть?', 'Odada iki sandalye var. — В комнате два стула.', 'Bu ne? — Что это?'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-var-yok-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'Молока нет.', options: ['Süt değil.', 'Süt yok.', 'Yok süt.'], correctIndex: 1 },
          { question: 'Хлеб есть?', options: ['Ekmek var mı?', 'Ekmek yok değil?', 'Ekmek değil var?'], correctIndex: 0 },
          { question: 'в комнате', options: ['odade', 'odada'], correctIndex: 1 },
          { question: 'дома (в доме)', options: ['evde', 'evda'], correctIndex: 0 },
          { question: 'Что это?', options: ['Bu kim?', 'Bu ne?', 'Nerede bu?'], correctIndex: 1 },
        ],
      },
      {
        id: 'seed-tr-grammar-var-yok-ex2',
        type: 'fill-blank',
        instruction: 'Вставьте var или yok.',
        items: [
          { text: 'Evde su ___. (есть)', blanks: [['var']] },
          { text: 'Param ___. (нет)', blanks: [['yok']] },
          { text: 'Kahve ___ mı? (есть?)', blanks: [['var']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
];
