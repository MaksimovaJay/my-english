import { GrammarTopic, Phrase, Topic, Word } from '@/types/models';
import { DATE, phrases, words } from './turkish';

/** Turkish, level 3 (A2): past and future, «кого / что», can / need / must, comparing and «с». */

export const TURKISH_LEVEL3_TOPICS: Topic[] = [
  { id: 'tr-past', title: '13. Прошедшее: geldim, yaptım', emoji: '⏮️', group: 'class', order: 213, lang: 'tr', level: 3 },
  { id: 'tr-future', title: '14. Будущее: geleceğim', emoji: '⏭️', group: 'class', order: 214, lang: 'tr', level: 3 },
  { id: 'tr-object', title: '15. Кого? Что? Мне, тебе', emoji: '🎯', group: 'class', order: 215, lang: 'tr', level: 3 },
  { id: 'tr-can', title: '16. Могу / не могу: -ebilir', emoji: '💪', group: 'class', order: 216, lang: 'tr', level: 3 },
  { id: 'tr-need', title: '17. Хочу, надо, должен', emoji: '📌', group: 'class', order: 217, lang: 'tr', level: 3 },
  { id: 'tr-compare', title: '18. Больше, самый и «с кем»', emoji: '⚖️', group: 'class', order: 218, lang: 'tr', level: 3 },
];

export const turkishLevel3Words: Word[] = [
  ...words('tr-past', [
    ['görmek', 'видеть', 'гёрмек', 'Dün seni gördüm.', 'Вчера я тебя видела.'],
    ['almak', 'брать / покупать', 'алмак', 'Ekmek aldım.', 'Я купила хлеб.'],
    ['vermek', 'давать', 'вермек', 'Bana su verdi.', 'Он(а) дал(а) мне воды.'],
    ['bulmak', 'находить', 'булмак', 'Anahtarı buldum!', 'Я нашла ключ!'],
    ['söylemek', 'сказать', 'сёйлемек', 'Ne söyledin?', 'Что ты сказал(а)?'],
    ['başlamak', 'начинать(ся)', 'башламак', 'Ders başladı.', 'Урок начался.'],
    ['unutmak', 'забывать', 'унутмак', 'Unuttum!', 'Я забыла!'],
    ['kalmak', 'оставаться', 'калмак', 'Evde kaldım.', 'Я осталась дома.'],
    ['dönmek', 'возвращаться / поворачивать', 'дёнмек', 'Eve döndük.', 'Мы вернулись домой.'],
    ['geçen hafta', 'на прошлой неделе', 'гечен хафта'],
    ['geçen yıl', 'в прошлом году', 'гечен йыл'],
    ['önce', '… назад / до / сначала', 'ёндже', 'İki gün önce', 'два дня назад'],
    ['az önce', 'только что', 'аз ёндже', 'Az önce geldim.', 'Я только что пришла.'],
  ]),
  ...words('tr-future', [
    ['tatil', 'отпуск / каникулы', 'татиль', 'Tatile gideceğiz.', 'Мы поедем в отпуск.'],
    ['bilet', 'билет', 'билет', 'Bilet alacağım.', 'Я куплю билет.'],
    ['havalimanı', 'аэропорт', 'хавалиманы'],
    ['yolculuk', 'поездка / путешествие', 'йолджулук', 'İyi yolculuklar!', 'Хорошей дороги!'],
    ['valiz', 'чемодан', 'вализ'],
    ['yakında', 'скоро', 'якында'],
    ['seneye', 'в следующем году', 'сенейе'],
    ['gelecek hafta', 'на следующей неделе', 'геледжек хафта', 'Gelecek hafta görüşürüz.', 'Увидимся на следующей неделе.'],
  ]),
  ...words('tr-object', [
    ['beni', 'меня', 'бени', 'Beni bekle!', 'Подожди меня!'],
    ['seni', 'тебя', 'сени', 'Seni arayacağım.', 'Я тебе позвоню.'],
    ['onu', 'его / её', 'ону', 'Onu tanıyorum.', 'Я его знаю.'],
    ['bana', 'мне', 'бана', 'Bana yardım et.', 'Помоги мне.'],
    ['sana', 'тебе', 'сана', 'Sana bir şey söyleyeceğim.', 'Я тебе кое-что скажу.'],
    ['ona', 'ему / ей', 'она'],
    ['aramak', 'звонить / искать', 'арамак', 'Annemi aradım.', 'Я позвонила маме.'],
    ['sormak', 'спрашивать', 'сормак', 'Öğretmene sordum.', 'Я спросила учителя.', 'кого спрашивать — с -e: öğretmene'],
    ['beğenmek', 'нравиться (кому-то что-то)', 'беенмек', 'Bu şehri çok beğendim.', 'Мне очень понравился этот город.'],
    ['tanımak', 'знать (человека) / узнавать', 'танымак'],
    ['izlemek', 'смотреть (фильм, ТВ)', 'излемек', 'Film izliyoruz.', 'Мы смотрим фильм.'],
    ['dinlemek', 'слушать', 'динлемек', 'Müzik dinliyorum.', 'Я слушаю музыку.'],
    ['anlatmak', 'рассказывать / объяснять', 'анлатмак'],
    ['göstermek', 'показывать', 'гёстермек', 'Bana gösterir misin?', 'Покажешь мне?'],
  ]),
  ...words('tr-can', [
    ['yardım etmek', 'помогать', 'ярдым этмек', 'Yardım edebilir misiniz?', 'Вы можете помочь?', 'кому — с -e: bana yardım et'],
    ['yüzmek', 'плавать', 'юзмек', 'Yüzebilir misin?', 'Ты умеешь плавать?'],
    ['araba sürmek', 'водить машину', 'араба сюрмек', 'Araba süremem.', 'Я не умею водить машину.'],
    ['şarkı söylemek', 'петь', 'шаркы сёйлемек'],
    ['kolay', 'лёгкий / просто', 'колай', 'Çok kolay!', 'Очень просто!'],
    ['zor', 'трудный', 'зор', 'Türkçe zor mu?', 'Турецкий трудный?'],
    ['tabii', 'конечно', 'табии', 'Tabii, gelebilirim.', 'Конечно, я могу прийти.'],
    ['maalesef', 'к сожалению', 'маалесеф', 'Maalesef gelemem.', 'К сожалению, я не смогу прийти.'],
    ['mümkün', 'возможно', 'мюмкюн', 'Mümkün mü?', 'Это возможно?'],
  ]),
  ...words('tr-need', [
    ['lazım', 'нужно / надо', 'лязым', 'Bana su lazım.', 'Мне нужна вода.'],
    ['gerek', 'нужно / нужда', 'герек', 'Gerek yok.', 'Не нужно.'],
    ['zaman', 'время', 'заман', 'Zamanım yok.', 'У меня нет времени.'],
    ['erken', 'рано', 'эркен'],
    ['geç', 'поздно', 'геч', 'Geç kaldım!', 'Я опоздала!'],
    ['hemen', 'сразу / сейчас же', 'хемен', 'Hemen geliyorum.', 'Сейчас приду.'],
    ['her gün', 'каждый день', 'хер гюн', 'Her gün Türkçe çalışmalıyım.', 'Я должна заниматься турецким каждый день.'],
    ['bazen', 'иногда', 'базен'],
    ['genellikle', 'обычно', 'генелликле'],
    ['acele', 'спешка', 'аджеле', 'Acele etme!', 'Не спеши!'],
  ]),
  ...words('tr-compare', [
    ['daha', 'более / ещё', 'даха', 'Daha yavaş, lütfen.', 'Помедленнее, пожалуйста.'],
    ['en', 'самый', 'эн', 'En güzel şehir', 'самый красивый город'],
    ['ile', 'с (кем / чем)', 'иле', 'Eşimle geldim.', 'Я пришла с мужем.', 'чаще окончанием: -le / -la'],
    ['birlikte', 'вместе', 'бирликте', 'Birlikte gidelim.', 'Пойдём вместе.'],
    ['yalnız', 'один / одна (без никого)', 'ялныз'],
    ['hızlı', 'быстрый', 'хызлы'],
    ['yavaş', 'медленный', 'яваш'],
    ['yeni', 'новый', 'йени'],
    ['eski', 'старый (о вещах)', 'эски'],
    ['uzun', 'длинный / долгий', 'узун'],
    ['kısa', 'короткий', 'кыса'],
    ['otobüs', 'автобус', 'отобюс', 'Otobüsle gidiyorum.', 'Я еду на автобусе.'],
    ['uçak', 'самолёт', 'учак', 'Uçakla geldik.', 'Мы прилетели на самолёте.'],
    ['tren', 'поезд', 'трен'],
  ]),
];

export const turkishLevel3Phrases: Phrase[] = [
  ...phrases('tr-past', [
    ['Dün ne yaptın?', 'Что ты делал(а) вчера?'],
    ['Hiçbir şey yapmadım.', 'Я ничего не делала.'],
    ['Dün evdeydim.', 'Вчера я была дома.'],
    ['Hava çok güzeldi.', 'Погода была очень хорошая.'],
    ['Yemek yedin mi?', 'Ты поел(а)?'],
  ]),
  ...phrases('tr-future', [
    ['Yarın ne yapacaksın?', 'Что будешь делать завтра?'],
    ['Seni arayacağım.', 'Я тебе позвоню.'],
    ['Akşam gelecek misin?', 'Ты придёшь вечером?'],
    ['Bu yaz Türkiye’ye gideceğiz.', 'Этим летом мы поедем в Турцию.'],
  ]),
  ...phrases('tr-object', [
    ['Seni seviyorum.', 'Я тебя люблю.'],
    ['Onu bilmiyorum.', 'Я этого не знаю.'],
    ['Bunu beğendim.', 'Мне это понравилось.'],
    ['Bana yardım eder misin?', 'Поможешь мне?'],
  ]),
  ...phrases('tr-can', [
    ['Türkçe konuşabiliyorum, ama biraz.', 'Я могу говорить по-турецки, но немного.'],
    ['Bir dakika bekleyebilir misiniz?', 'Можете подождать минутку?'],
    ['Bugün gelemem.', 'Сегодня я не смогу прийти.'],
    ['Burada sigara içebilir miyim?', 'Здесь можно курить?'],
  ]),
  ...phrases('tr-need', [
    ['Gitmem lazım.', 'Мне надо идти.'],
    ['Biraz dinlenmem gerek.', 'Мне нужно немного отдохнуть.'],
    ['Daha çok çalışmalıyım.', 'Мне надо больше заниматься.'],
    ['Türkiye’ye gitmek istiyorum.', 'Я хочу поехать в Турцию.'],
  ]),
  ...phrases('tr-compare', [
    ['İstanbul Ankara’dan daha büyük.', 'Стамбул больше Анкары.'],
    ['Bu en iyi restoran.', 'Это лучший ресторан.'],
    ['Arkadaşlarımla buluştum.', 'Я встретилась с друзьями.'],
    ['Taksiyle mi gidiyoruz?', 'Мы едем на такси?'],
  ]),
];

export const turkishLevel3Grammar: GrammarTopic[] = [
  {
    id: 'seed-tr-grammar-past',
    topicId: 'tr-past',
    title: 'Прошедшее время на -di: «сделал(а)»',
    explanation: `## Главное
Прошедшее время — для того, что точно случилось: Dün geldim. — Вчера я пришла.
Формула: основа + dı / di / du / dü + окончание лица.

## Лица — короткие окончания
geldim — я пришла
geldin — ты пришёл
geldi — он / она пришёл(ла)
geldik — мы пришли
geldiniz — вы пришли
geldiler — они пришли
💡 «Мы» здесь на -k: geldik, yaptık.

## Гласная — гармония из 4 вариантов
a, ı → dı (aldım) · e, i → di (geldim) · o, u → du (okudum) · ö, ü → dü (gördüm)

## d → t после твёрдых согласных
После ç, f, h, k, p, s, ş, t вместо d будет t:
yap → yaptım, iç → içtim, git → gittim, konuş → konuştum

## Не сделал: -ma / -me + di
gelmedim — я не пришла, yapmadım — я не сделала, görmedim — я не видела

## Вопрос: окончание лица ДО mi
Geldin mi? — Ты пришёл? · Yaptınız mı? — Вы сделали?
Yemek yedin mi? — Ты поел?

## «Был / была» с существительными: -dı
Evdeyim (я дома) → Evdeydim (я была дома)
Hava güzel → Hava güzeldi (погода была хорошая)
Yorgundum. — Я была уставшая.

## Где чаще всего ошибаются
✘ yapdım → ✔ yaptım (p — твёрдая)
✘ geldimiz → ✔ geldik
✘ Geldi misin? → ✔ Geldin mi?`,
    examples: ['Dün geldim. — Вчера я пришла.', 'Ne yaptın? — Что ты сделал?', 'Kitabı okudum. — Я прочитала книгу.', 'Gitmedik. — Мы не пошли.', 'Hava güzeldi. — Погода была хорошая.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-past-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильную форму.',
        items: [
          { question: 'я сделала', options: ['yapdım', 'yaptım', 'yaptim'], correctIndex: 1 },
          { question: 'мы пришли', options: ['geldimiz', 'geldik', 'geldiler'], correctIndex: 1 },
          { question: 'ты видел?', options: ['Gördün mü?', 'Gördü müsün?', 'Görmedin?'], correctIndex: 0 },
          { question: 'я не пошла', options: ['gitmedim', 'gitmadım', 'gitdim değil'], correctIndex: 0 },
          { question: 'я была дома', options: ['Evdeydim.', 'Evdeyim.', 'Evde oldum değil.'], correctIndex: 0 },
          { question: 'он прочитал', options: ['okudu', 'okutu', 'okudı'], correctIndex: 0 },
        ],
      },
      {
        id: 'seed-tr-grammar-past-ex2',
        type: 'fill-blank',
        instruction: 'Допишите окончание прошедшего времени.',
        items: [
          { text: 'Dün sinemaya git___. (я пошла)', blanks: [['tim']] },
          { text: 'Ekmek al___ mı? (ты купил?)', blanks: [['dın']] },
          { text: 'Biz çay iç___. (мы выпили)', blanks: [['tik']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-future',
    topicId: 'tr-future',
    title: 'Будущее время на -ecek / -acak',
    explanation: `## Главное
Будущее — для планов и обещаний: Yarın arayacağım. — Завтра позвоню.
Формула: основа + ecek / acak (после гласной — yecek / yacak) + лицо.

## Лица
geleceğim — я приду
geleceksin — ты придёшь
gelecek — он / она придёт
geleceğiz — мы придём
geleceksiniz — вы придёте
gelecekler — они придут
💡 Перед гласной k → ğ: gelecek + im = geleceğim, yapacak + ız = yapacağız.

## Гармония — 2 варианта
e, i, ö, ü → ecek (geleceğim, göreceğim)
a, ı, o, u → acak (yapacağım, okuyacağım)
После гласной вставляется y: bekle → bekleyeceğim, oku → okuyacağım

## Исключения
gitmek → gideceğim, etmek → edeceğim, yemek → yiyeceğim, demek → diyeceğim

## Не буду: -me / -ma + y + ecek
gelmeyeceğim — я не приду, yapmayacağım — я не буду делать

## Вопрос — отдельное mi
Gelecek misin? — Ты придёшь? · Yapacak mısınız? — Вы сделаете?

## -iyor или -ecek?
Про ближайшие планы часто говорят -iyor: Yarın geliyorum.
-ecek — когда это решение, обещание или дальше в будущем: Seneye Türkiye'ye gideceğiz.

## Где чаще всего ошибаются
✘ gelecekim → ✔ geleceğim
✘ gitceğim → ✔ gideceğim
✘ yapmacağım → ✔ yapmayacağım`,
    examples: ['Seni arayacağım. — Я тебе позвоню.', 'Yarın ne yapacaksın? — Что будешь делать завтра?', 'Tatile gideceğiz. — Мы поедем в отпуск.', 'Gelmeyeceğim. — Я не приду.', 'Gelecek misin? — Ты придёшь?'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-future-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильную форму.',
        items: [
          { question: 'я приду', options: ['gelecekim', 'geleceğim', 'gelacağım'], correctIndex: 1 },
          { question: 'мы сделаем', options: ['yapacağız', 'yapeceğiz', 'yapacakız'], correctIndex: 0 },
          { question: 'я поеду', options: ['gitceğim', 'gideceğim', 'gidecağım'], correctIndex: 1 },
          { question: 'ты придёшь?', options: ['Gelecek misin?', 'Geleceksin mi?', 'Gelecek mısın?'], correctIndex: 0 },
          { question: 'я не буду ждать', options: ['beklemeyeceğim', 'beklemeceğim', 'bekleyeceğim değil'], correctIndex: 0 },
        ],
      },
      {
        id: 'seed-tr-grammar-future-ex2',
        type: 'fill-blank',
        instruction: 'Допишите окончание будущего времени.',
        items: [
          { text: 'Yarın seni ara___. (я позвоню)', blanks: [['yacağım']] },
          { text: 'Onlar akşam gel___. (они придут)', blanks: [['ecekler']] },
          { text: 'Ne yap___? (ты будешь делать)', blanks: [['acaksın']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-object',
    topicId: 'tr-object',
    title: '«Кого? Что?» (-ı / -i) и «кому?» (-e)',
    explanation: `## Главное
Если объект конкретный («эту книгу», «тебя», «маму»), у него окончание -ı / -i / -u / -ü:
Kitap okuyorum. — Я читаю (какую-то) книгу.
Kitabı okuyorum. — Я читаю (эту, ту самую) книгу.

## Гармония — 4 варианта
a, ı → ı (kitabı) · e, i → i (evi) · o, u → u (okulu) · ö, ü → ü (gözü)
После гласной — с -y-: araba → arabayı, kedi → kediyi
Особые: su → suyu, bu → bunu, şu → şunu, o → onu, ne → neyi

## Личные местоимения
кого? beni (меня), seni (тебя), onu (его / её), bizi (нас), sizi (вас), onları (их)
кому? bana (мне), sana (тебе), ona (ему / ей), bize (нам), size (вам), onlara (им)
Seni seviyorum. — Я тебя люблю. · Bana su ver. — Дай мне воды.

## «Моё» + «кого / что»
annem → annemi (мою маму), arabam → arabamı
его / её: annesi → annesini, arabası → arabasını (появляется -n-)

## Какие глаголы хотят -e (кому / куда)
yardım etmek (помогать кому), sormak (спрашивать кого), telefon etmek (звонить кому), binmek (садиться на)
Bana yardım et. — Помоги мне. · Öğretmene sordum. — Я спросила учителя.
💡 А вот aramak (звонить) — с -ı: Annemi aradım.

## Где чаще всего ошибаются
✘ Ben seviyorum sen. → ✔ Seni seviyorum.
✘ Beni yardım et. → ✔ Bana yardım et.
✘ arabaı → ✔ arabayı`,
    examples: ['Seni seviyorum. — Я тебя люблю.', 'Kitabı okudum. — Я прочитала (эту) книгу.', 'Annemi aradım. — Я позвонила маме.', 'Bana yardım et. — Помоги мне.', 'Bunu beğendim. — Мне это понравилось.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-object-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'Я тебя люблю.', options: ['Sen seviyorum.', 'Seni seviyorum.', 'Sana seviyorum.'], correctIndex: 1 },
          { question: 'Помоги мне.', options: ['Beni yardım et.', 'Bana yardım et.', 'Ben yardım et.'], correctIndex: 1 },
          { question: 'машину (эту)', options: ['arabaı', 'arabayı', 'arabası'], correctIndex: 1 },
          { question: 'воду (эту)', options: ['suyu', 'suı', 'suyı'], correctIndex: 0 },
          { question: 'его маму', options: ['annesini', 'annesi', 'annemi'], correctIndex: 0 },
          { question: 'Я позвонила маме.', options: ['Anneme aradım.', 'Annemi aradım.', 'Annem aradım.'], correctIndex: 1 },
        ],
      },
      {
        id: 'seed-tr-grammar-object-ex2',
        type: 'fill-blank',
        instruction: 'Вставьте местоимение.',
        items: [
          { text: '___ bekle! (меня)', blanks: [['Beni', 'beni']] },
          { text: '___ bir şey söyleyeceğim. (тебе)', blanks: [['Sana', 'sana']] },
          { text: '___ tanıyorum. (его)', blanks: [['Onu', 'onu']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-can',
    topicId: 'tr-can',
    title: '«Могу» и «не могу»: -ebilir / -emez',
    explanation: `## Могу — основа + ebil / abil + ir + лицо
gelebilirim — я могу прийти
gelebilirsin — ты можешь прийти
gelebilir — он / она может
gelebiliriz — мы можем
gelebilirsiniz — вы можете
gelebilirler — они могут
Гармония: e, i, ö, ü → ebil (gelebilirim) · a, ı, o, u → abil (yapabilirim)
После гласной — с y: bekle → bekleyebilirim, oku → okuyabilirim

## Не могу — основа + e / a + m / z…
gelemem — я не могу прийти
gelemezsin — ты не можешь
gelemez — он / она не может
gelemeyiz — мы не можем
gelemezsiniz — вы не можете
gelemezler — они не могут
💡 «bil» в отрицании пропадает: yapamam, okuyamam.

## Вежливые просьбы
… -ebilir misiniz? — Вы можете …?
Yardım edebilir misiniz? — Вы можете помочь?
Yavaş konuşabilir misiniz? — Можете говорить медленнее?
… -ebilir miyim? — Можно мне …? Girebilir miyim? — Можно войти?

## «Не могу сейчас» — с -iyor
Uyuyamıyorum. — Я не могу уснуть. · Anlayamıyorum. — Никак не пойму.

## Где чаще всего ошибаются
✘ gelmebilirim → ✔ gelemem (не могу)
✘ yapebilirim → ✔ yapabilirim
✘ okuabilir → ✔ okuyabilir`,
    examples: ['Yüzebilir misin? — Ты умеешь плавать?', 'Tabii, gelebilirim. — Конечно, я могу прийти.', 'Maalesef gelemem. — К сожалению, не смогу.', 'Yardım edebilir misiniz? — Вы можете помочь?', 'Uyuyamıyorum. — Не могу уснуть.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-can-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильную форму.',
        items: [
          { question: 'я могу сделать', options: ['yapebilirim', 'yapabilirim', 'yapabilerim'], correctIndex: 1 },
          { question: 'я не могу прийти', options: ['gelmebilirim', 'gelemem', 'gelebilmem'], correctIndex: 1 },
          { question: 'Вы можете помочь?', options: ['Yardım edebilir misiniz?', 'Yardım edebilirsiniz mi?', 'Yardım edemez misiniz?'], correctIndex: 0 },
          { question: 'она может читать', options: ['okuabilir', 'okuyabilir', 'okuyebilir'], correctIndex: 1 },
          { question: 'мы не можем', options: ['gelemeyiz', 'gelemezik', 'gelemiyoruz değil'], correctIndex: 0 },
        ],
      },
      {
        id: 'seed-tr-grammar-can-ex2',
        type: 'fill-blank',
        instruction: 'Допишите.',
        items: [
          { text: 'Bugün gel___. (не могу)', blanks: [['emem']] },
          { text: 'Burada otur___ miyim? (можно мне)', blanks: [['abilir']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-need',
    topicId: 'tr-need',
    title: 'Хочу делать, надо, должен',
    explanation: `## Хочу (делать) — -mek / -mak istiyorum
Глагол в словарной форме + istiyorum:
Türkiye'ye gitmek istiyorum. — Я хочу поехать в Турцию.
Uyumak istiyorum. — Я хочу спать.
Ne yapmak istiyorsun? — Что ты хочешь делать?
Не хочу: istemiyorum — Gitmek istemiyorum.

## Нужен / нужно — lazım, gerek
Вещь: Bana su lazım. — Мне нужна вода. · Paraya gerek yok. — Деньги не нужны.
Действие: основа + mem / mam (моё действие) + lazım / gerek:
Gitmem lazım. — Мне надо идти.
Çalışmam gerek. — Мне нужно поработать.
Senin gitmen lazım. — Тебе надо идти. · Onun gitmesi lazım. — Ему надо идти.
💡 -mem / -men / -mesi — это «моё / твоё / его делание».

## Должен — -meli / -malı + лицо
gitmeliyim — я должна пойти
gitmelisin — ты должен
gitmeli — он / она должен
gitmeliyiz — мы должны
gitmelisiniz — вы должны
gitmeliler — они должны
Гармония: e, i, ö, ü → meli · a, ı, o, u → malı (çalışmalıyım)
Не должен: gitmemeliyim — мне не стоит идти

## Где чаще всего ошибаются
✘ Ben istiyorum gitmek. → ✔ Gitmek istiyorum.
✘ Ben lazım gitmek. → ✔ Gitmem lazım.
✘ çalışmeliyim → ✔ çalışmalıyım`,
    examples: ['Türkiye’ye gitmek istiyorum. — Я хочу поехать в Турцию.', 'Bana su lazım. — Мне нужна вода.', 'Gitmem lazım. — Мне надо идти.', 'Daha çok çalışmalıyım. — Мне надо больше заниматься.', 'Gerek yok. — Не нужно.'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-need-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'Я хочу спать.', options: ['Uyumak istiyorum.', 'İstiyorum uyumak.', 'Uyuyorum istiyorum.'], correctIndex: 0 },
          { question: 'Мне надо идти.', options: ['Ben lazım gitmek.', 'Gitmem lazım.', 'Gitmek lazımım.'], correctIndex: 1 },
          { question: 'я должна работать', options: ['çalışmeliyim', 'çalışmalıyım', 'çalışmalım'], correctIndex: 1 },
          { question: 'Не нужно.', options: ['Gerek yok.', 'Lazım değil var.', 'Yok gerek.'], correctIndex: 0 },
          { question: 'мы должны пойти', options: ['gitmeliyiz', 'gitmeliz', 'gitmelik'], correctIndex: 0 },
        ],
      },
      {
        id: 'seed-tr-grammar-need-ex2',
        type: 'fill-blank',
        instruction: 'Допишите.',
        items: [
          { text: 'Türkçe öğren___ istiyorum. (учить)', blanks: [['mek']] },
          { text: 'Eve dön___ lazım. (мне вернуться)', blanks: [['mem']] },
          { text: 'Daha erken kalk___. (ты должен)', blanks: [['malısın']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
  {
    id: 'seed-tr-grammar-compare',
    topicId: 'tr-compare',
    title: 'Сравнение (daha, en) и «с» (-le / -la)',
    explanation: `## Больше / лучше — -den daha
С чем сравниваем, получает -den / -dan («от»), потом daha + прилагательное:
İstanbul Ankara'dan daha büyük. — Стамбул больше Анкары.
Çay kahveden daha ucuz. — Чай дешевле кофе.
💡 daha можно опустить: Benden büyük. — Старше меня.

## Самый — en
en güzel — самый красивый, en iyi — лучший, en çok — больше всего
Bu en iyi restoran. — Это лучший ресторан.
En çok neyi seviyorsun? — Что ты любишь больше всего?

## Так же, как — kadar
Senin kadar hızlı değilim. — Я не такая быстрая, как ты.

## С кем / на чём — ile или -le / -la
ile можно писать отдельно, но чаще окончанием:
eşim ile → eşimle (с мужем), arkadaşlarımla (с друзьями)
otobüs ile → otobüsle (на автобусе), uçakla (на самолёте)
После гласной — -yle / -yla: arabayla (на машине), taksiyle (на такси)
Гармония: e, i, ö, ü → le · a, ı, o, u → la
С местоимениями: benimle — со мной, seninle — с тобой, onunla — с ним

## Где чаще всего ошибаются
✘ İstanbul daha büyük Ankara. → ✔ İstanbul Ankara'dan daha büyük.
✘ en büyükü şehir → ✔ en büyük şehir
✘ arabale → ✔ arabayla`,
    examples: ["İstanbul Ankara'dan daha büyük. — Стамбул больше Анкары.", 'Bu en iyi restoran. — Это лучший ресторан.', 'Eşimle geldim. — Я пришла с мужем.', 'Otobüsle gidiyorum. — Еду на автобусе.', 'Benimle gel! — Пойдём со мной!'],
    practiceExercises: [
      {
        id: 'seed-tr-grammar-compare-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'Чай дешевле кофе.', options: ['Çay kahveden daha ucuz.', 'Çay daha ucuz kahve.', 'Kahveden çay en ucuz.'], correctIndex: 0 },
          { question: 'самый красивый', options: ['daha güzel', 'en güzel', 'çok güzeli'], correctIndex: 1 },
          { question: 'на машине', options: ['arabale', 'arabayla', 'arabada'], correctIndex: 1 },
          { question: 'с мужем', options: ['eşimle', 'eşimde', 'eşimla'], correctIndex: 0 },
          { question: 'со мной', options: ['benle', 'benimle', 'bana ile'], correctIndex: 1 },
        ],
      },
      {
        id: 'seed-tr-grammar-compare-ex2',
        type: 'fill-blank',
        instruction: 'Допишите.',
        items: [
          { text: 'Uçak___ geldik. (на самолёте)', blanks: [['la']] },
          { text: 'Ben sen___ daha yaşlıyım. (чем ты)', blanks: [['den']] },
          { text: 'Bu ___ iyi film. (самый)', blanks: [['en']] },
        ],
      },
    ],
    dateAdded: DATE,
  },
];
