/**
 * Full explanations for the «Правило» tab, by grammar topic id.
 * Format (rendered by GrammarTopicCard): «## …» — section heading, «✔ …» / «✘ …» — right / wrong,
 * «💡 …» — tip; other lines as they are. «English — перевод» lines are fine anywhere.
 */
export const GRAMMAR_RULES: Record<string, string> = {
  'seed-grammar-to-be-present': `## Что это такое
to be — глагол «быть / находиться / являться». В русском мы его пропускаем («Я дома», «Он врач»), а в английском без него предложение не работает: I am at home. He is a doctor.
В настоящем времени у to be три формы: am, is, are. Какую брать — зависит от того, КТО в предложении.

## Кто + какая форма
I am — я (am бывает только с I)
he is — он · she is — она · it is — оно / это (один человек или предмет, но не я и не ты)
you are — ты / вы
we are — мы
they are — они
💡 you всегда с are — и когда это «ты» (один человек), и когда «вы».
💡 Вместо местоимения может быть имя или предмет: Tom is… (= he is), My friends are… (= they are), The sofa is… (= it is).

## Отрицание: добавляем not после am / is / are
I am not (I'm not) tired. — Я не устала.
She is not (She isn't) at home. — Её нет дома.
They are not (They aren't) ready. — Они не готовы.

## Вопрос: am / is / are встаёт ПЕРЕД тем, кто
You are tired. → Are you tired? — Ты устала?
She is at home. → Is she at home? — Она дома?
Ответ коротко: Yes, I am. / No, I'm not. · Yes, she is. / No, she isn't.

## Где чаще всего ошибаются
✘ I is happy. → ✔ I am happy.
✘ She happy. → ✔ She is happy. (to be нельзя пропускать)
✘ You is my friend. → ✔ You are my friend.

## Сокращения в разговоре
I am = I'm · you are = you're · he is = he's · she is = she's · it is = it's · we are = we're · they are = they're`,

  'seed-grammar-was-were': `## Что это такое
was / were — это прошедшее время глагола to be: «был / была / было / были». То же самое, что am / is / are, только про прошлое.
am, is → was
are → were

## Кто + какая форма
was — с I / he / she / it (и с одним человеком или предметом: Tom was…, The hotel was…)
were — с you / we / they (и с несколькими: My friends were…, The people were…)
💡 Проще всего запомнить так: где в настоящем are — там в прошедшем were. Всё остальное — was.

## Утверждение: кто + was / were + …
I was hungry. — Я была голодная.
The weather was hot. — Погода была жаркой.
We were on holiday. — Мы были в отпуске.

## Отрицание: was / were + not
wasn't = was not · weren't = were not
I wasn't at home. — Меня не было дома.
They weren't ready. — Они не были готовы.

## Вопрос: was / were встаёт ПЕРЕД тем, кто
The hotel was good. → Was the hotel good? — Отель был хорошим?
You were late. → Why were you late? — Почему ты опоздала?
Схема: (вопросительное слово) + was / were + кто + остальное?
Where were you on your last holiday? — Где ты была в последнем отпуске?
Ответ коротко: Yes, it was. / No, it wasn't. · Yes, they were. / No, they weren't.

## Слова-подсказки, что речь о прошлом
yesterday — вчера · last night — вчера вечером · last week / last year / last summer — на прошлой неделе / в прошлом году / прошлым летом · ago — назад (two days ago)

## Где чаще всего ошибаются
✘ They was happy. → ✔ They were happy.
✘ Where you were? → ✔ Where were you?
✘ I were tired. → ✔ I was tired.
💡 was / were — только когда в предложении нет другого глагола-действия. «Я ходила в кино» — это уже Past Simple с другим глаголом: I went to the cinema (а не I was went).`,

  'seed-grammar-there-is-are': `## Что это такое
There is / There are — «есть, имеется, находится» где-то. Так говорят, когда сообщают, ЧТО где-то есть: «В комнате есть стул», «На столе лежат книги».
По-русски мы начинаем с места («В комнате…»), а по-английски — с There is / There are, а место ставим в конец:
There is a chair in the room. — В комнате есть стул.

## is или are
There is + один предмет (a / an + слово): There is a sofa. — Есть диван.
There are + несколько предметов: There are two chairs. — Есть два стула.
💡 Смотрим на первое слово после there: один → is, много → are.

## Отрицание: «нет»
There isn't a fridge. — Нет холодильника.
There aren't any chairs. — Нет (никаких) стульев.

## Вопрос: «есть ли…?» — is / are встаёт перед there
Is there a TV in the room? — В комнате есть телевизор?
Are there any cups? — Есть ли чашки?
Ответ: Yes, there is. / No, there isn't. · Yes, there are. / No, there aren't.

## Где чаще всего ошибаются
✘ In the room is a chair. → ✔ There is a chair in the room.
✘ There is two chairs. → ✔ There are two chairs.
✘ There have a sofa. → ✔ There is a sofa.`,

  'seed-grammar-some-any': `## Что это такое
some и any значат «несколько, немного, какие-то». Их ставят перед словами во множественном числе (chairs, books) или перед тем, что нельзя посчитать (milk, water, tea). Часто по-русски эти слова вообще не переводятся.

## some — в утверждениях (+)
There are some books on the table. — На столе (несколько) книг.
I have some milk. — У меня есть (немного) молока.

## any — в вопросах (?) и отрицаниях (−)
Are there any cups? — Есть ли (какие-нибудь) чашки?
There aren't any chairs. — Нет (никаких) стульев.
I don't have any money. — У меня нет (совсем) денег.

## Исключение: вежливые предложения и просьбы — some
Would you like some tea? — Не хотите чаю?
Can I have some water, please? — Можно мне воды?
💡 Здесь вопрос, но мы ждём ответа «да», поэтому some.

## Где чаще всего ошибаются
✘ There aren't some chairs. → ✔ There aren't any chairs.
✘ Are there some cups? (если просто спрашиваем, есть ли) → ✔ Are there any cups?`,

  'seed-grammar-can': `## Что это такое
can — «могу / умею / можно». После can сразу идёт глагол в начальной форме — без to и без -s.
I can swim. — Я умею плавать.
She can cook. — Она умеет готовить. (не cans, не can to cook)

## Одинаково для всех
I / you / he / she / it / we / they + can + глагол
💡 can не меняется: he can, she can, Tom can — никаких -s.

## Отрицание: can't = cannot
I can't drive. — Я не умею водить.
They can't come today. — Они не могут прийти сегодня.

## Вопрос: can ставим в начало
You can swim. → Can you swim? — Ты умеешь плавать?
What can you cook? — Что ты умеешь готовить?
Ответ: Yes, I can. / No, I can't.

## Просьба и разрешение
Can you help me, please? — Можешь помочь мне, пожалуйста?
Can I open the window? — Можно открыть окно?

## Где чаще всего ошибаются
✘ I can to swim. → ✔ I can swim.
✘ She cans dance. → ✔ She can dance.
✘ You can help me? → ✔ Can you help me?`,

  'seed-grammar-prepositions': `## Что это такое
Предлоги места отвечают на вопрос «где?». В английском они стоят перед предметом, как и в русском: on the table — на столе.

## Основные предлоги
in — в, внутри: in the box, in the kitchen, in Bishkek
on — на (на поверхности): on the table, on the wall, on the floor
under — под: under the bed
in front of — перед: in front of the house
behind — за, позади: behind the door
next to — рядом с: next to the window
opposite — напротив: opposite the sofa
between — между: between the chair and the table
around — вокруг: around the table

## Как строится предложение
Кто / что + is / are + предлог + место
The book is on the table. — Книга на столе.
The cats are under the bed. — Кошки под кроватью.

## Где чаще всего ошибаются
✘ The book on the table. → ✔ The book is on the table. (нужен is / are)
✘ in the wall (картина на стене) → ✔ on the wall
💡 in — когда предмет внутри чего-то, on — когда лежит или висит на поверхности.`,

  'seed-grammar-do-you': `## Что это такое
Present Simple — настоящее простое время. Им говорят о том, что бывает обычно, регулярно, всегда: работа, привычки, распорядок дня, что любишь.
I work. I drink coffee every morning. She lives in Bishkek.
Подсказки: every day, usually, often, always, sometimes, never.

## Утверждение
I / you / we / they + глагол: I like tea.
he / she / it + глагол + s: She likes tea. Tom works. The dog runs.
💡 -s только с he / she / it (и с одним человеком: Tom, my mum).

## Вопрос: Do / Does + кто + глагол?
Do — с I / you / we / they: Do you work? Do they live here?
Does — с he / she / it: Does she work? Does Tom drink coffee?
💡 Если в вопросе есть does, то -s у глагола убираем: Does she like? (а не Does she likes?)

## Отрицание: don't / doesn't + глагол
I don't drink coffee. — Я не пью кофе.
She doesn't work. — Она не работает.

## Короткие ответы
Yes, I do. / No, I don't.
Yes, she does. / No, she doesn't.
Можно ответить и полнее: No, I prefer tea. — Нет, я предпочитаю чай.

## Вопрос с вопросительным словом
Where do you live? — Где ты живёшь?
What does she do? — Чем она занимается?
Схема: вопросительное слово + do / does + кто + глагол?

## Где чаще всего ошибаются
✘ You drink coffee? → ✔ Do you drink coffee?
✘ Do she work? → ✔ Does she work?
✘ Does he likes tea? → ✔ Does he like tea?
✘ She don't work. → ✔ She doesn't work.`,

  'seed-grammar-where-word-order': `## Что это такое
Когда вопрос «спрятан» внутри другого предложения (я не знаю, где…; скажите, где…), порядок слов в нём уже НЕ вопросительный, а обычный, как в утверждении.

## Сравни
Прямой вопрос: Where is it? — Где это?
Внутри предложения: I don't know where it is. — Я не знаю, где это.
Прямой вопрос: Where is the station?
Внутри предложения: Can you tell me where the station is? — Подскажите, где вокзал?

## Схема
… where + кто / что + глагол
✔ I don't know where it is.
✘ I don't know where is it.
💡 То же с what, when, who: I don't know what time it is. — Я не знаю, который час.`,

  'seed-grammar-would': `## Что это такое
would — «бы». С его помощью говорят мягко и вежливо: предлагают, спрашивают о желаниях и о том, что бы ты выбрала.

## Would you like…? — Не хотите ли…? (вежливое «хочешь?»)
Would you like + предмет: Would you like some tea? — Хотите чаю?
Would you like + to + глагол: Would you like to go to the sea? — Хотела бы ты поехать на море?
Ответ: Yes, please. / No, thank you. · I'd like… = I would like… — Я бы хотела…
💡 Это вежливее, чем Do you want…? В кафе, в гостях и с незнакомыми лучше говорить would like.

## Would you rather…? — Что бы ты предпочла?
Would you rather + глагол (без to) + A or B?
Would you rather live by the sea or in the mountains? — Ты бы предпочла жить у моря или в горах?
Ответ: I would rather (I'd rather) live by the sea. — Я бы предпочла жить у моря.

## prefer — предпочитать (вообще, всегда)
I prefer tea. — Я предпочитаю чай.
I prefer the sea to the mountains. — Я предпочитаю море горам. (prefer A to B)
Do you prefer summer or winter? — Ты предпочитаешь лето или зиму?

## Где чаще всего ошибаются
✘ Would you like go? → ✔ Would you like to go?
✘ Would you rather to live…? → ✔ Would you rather live…?
✘ I prefer tea than coffee. → ✔ I prefer tea to coffee.`,
};
