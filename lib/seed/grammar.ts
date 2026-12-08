import { Exercise, GrammarTopic } from '@/types/models';
import { GRAMMAR_RULES } from './grammarRules';
import { turkishGrammar } from './turkish';
import { turkishLevel2Grammar } from './turkishLevel2';
import { turkishLevel3Grammar } from './turkishLevel3';

// Murphy, Essential Grammar in Use, Unit 11 (11.2–11.4). Shared by the was/were topic and ДЗ 1.
export const unit11Exercises: Exercise[] = [
  {
    id: 'seed-grammar-was-were-ex-11-2',
    type: 'fill-blank',
    instruction: '11.2 Заполните пропуски, используя am/is/are (настоящее время) или was/were (прошедшее время).',
    items: [
      { text: 'Last year she ___ 22, so she ___ 23 now.', blanks: [['was'], ['is']] },
      { text: 'Today the weather ___ nice, but yesterday it ___ very cold.', blanks: [['is'], ['was']] },
      { text: 'I ___ hungry. Can I have something to eat?', blanks: [['am']] },
      { text: 'I feel fine this morning, but I ___ very tired last night.', blanks: [['was']] },
      { text: "Where ___ you at 11 o'clock last Friday morning?", blanks: [['were']] },
      { text: "Don't buy those shoes. They ___ very expensive.", blanks: [['are']] },
      { text: 'I like your new jacket. ___ it expensive?', blanks: [['Was']] },
      { text: 'This time last year I ___ in Paris.', blanks: [['was']] },
      { text: "'Where ___ Sam and Joe?' — 'I don't know. They ___ here a few minutes ago.'", blanks: [['are'], ['were']] },
    ],
  },
  {
    id: 'seed-grammar-was-were-ex-11-3',
    type: 'fill-blank',
    instruction: "11.3 Заполните пропуски, используя was/were или wasn't/weren't.",
    items: [
      { text: "We weren't happy with the hotel. Our room ___ very small and it ___ clean.", blanks: [['was'], ["wasn't", 'was not']] },
      { text: "Mark ___ at work last week because he ___ ill. He's better now.", blanks: [["wasn't", 'was not'], ['was']] },
      { text: "Yesterday ___ a public holiday, so the banks ___ closed. They're open today.", blanks: [['was'], ['were']] },
      { text: "'___ Kate and Ben at the party?' — 'Kate ___ there, but Ben ___.'", blanks: [['Were'], ['was'], ["wasn't", 'was not']] },
      { text: "Where are my keys? They ___ on the table, but they're not there now.", blanks: [['were']] },
      { text: 'You ___ at home last night. Where ___ you?', blanks: [["weren't", 'were not'], ['were']] },
    ],
  },
  {
    id: 'seed-grammar-was-were-ex-11-4',
    type: 'fill-blank',
    instruction: '11.4 Составьте вопросы из слов + was/were, соблюдая правильный порядок слов. Пример: (late / you / this morning / why?) → Why were you late this morning?',
    items: [
      { text: '(difficult / your exam?) → ___ — No, it was easy.', blanks: [['Was your exam difficult?']] },
      { text: '(last week / where / Sue and Chris?) → ___ — They were on holiday.', blanks: [['Where were Sue and Chris last week?']] },
      { text: '(your new camera / how much?) → ___ — A hundred pounds.', blanks: [['How much was your new camera?']] },
      { text: '(angry / you / yesterday / why?) → ___ — Because you were late.', blanks: [['Why were you angry yesterday?']] },
      { text: '(nice / the weather / last week?) → ___ — Yes, it was beautiful.', blanks: [['Was the weather nice last week?']] },
    ],
  },
];


export const seedGrammarTopics: GrammarTopic[] = [
  {
    id: 'seed-grammar-to-be-present',
    topicId: 'pronouns-to-be',
    title: 'to be: am / is / are',
    explanation: GRAMMAR_RULES['seed-grammar-to-be-present'],
    examples: ['I am at home. — Я дома.', 'He is 4 years old. — Ему 4 года.', 'We are from Kyrgyzstan. — Мы из Кыргызстана.', 'Are you tired? — Ты устала?', "She isn't at home. — Её нет дома."],
    practiceExercises: [
      {
        id: 'seed-grammar-to-be-present-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите am / is / are.',
        items: [
          { question: 'I ___ hungry.', options: ['am', 'is', 'are'], correctIndex: 0 },
          { question: 'She ___ my friend.', options: ['am', 'is', 'are'], correctIndex: 1 },
          { question: 'They ___ at home.', options: ['am', 'is', 'are'], correctIndex: 2 },
          { question: 'It ___ a chair.', options: ['am', 'is', 'are'], correctIndex: 1 },
          { question: 'You ___ tired.', options: ['am', 'is', 'are'], correctIndex: 2 },
        ],
      },
    ],
    dateAdded: '2026-09-25',
  },
  {
    id: 'seed-grammar-was-were',
    topicId: 'was-were',
    title: 'was / were (прошедшее время to be)',
    explanation: GRAMMAR_RULES['seed-grammar-was-were'],
    examples: ['I was hungry. — Я была голодная.', 'She was in the USA. — Она была в США.', "You weren't there. — Тебя там не было.", "They weren't ready. — Они не были готовы.", 'Why were you late this morning? — Почему ты опоздала сегодня утром?', 'Was the weather hot or cold? — Погода была жаркой или холодной?'],
    practiceExercises: unit11Exercises,
    dateAdded: '2026-09-25',
  },
  {
    id: 'seed-grammar-there-is-are',
    topicId: 'there-is-are',
    title: 'There is / There are',
    explanation: GRAMMAR_RULES['seed-grammar-there-is-are'],
    examples: ['There is a chair. — Есть стул.', 'There are two chairs. — Есть два стула.', "There isn't a chair. — Стула нет.", "There aren't any chairs. — Стульев нет.", 'Is there a sofa? — Есть ли диван?', 'Are there any chairs? — Есть ли стулья?'],
    practiceExercises: [
      {
        id: 'seed-grammar-there-is-are-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: '___ a sofa in the living room.', options: ['There is', 'There are'], correctIndex: 0 },
          { question: '___ three books on the shelf.', options: ['There is', 'There are'], correctIndex: 1 },
          { question: '___ any chairs in the kitchen?', options: ['Is there', 'Are there'], correctIndex: 1 },
          { question: '___ a fridge in the kitchen?', options: ['Is there', 'Are there'], correctIndex: 0 },
          { question: "There ___ any toys on the floor.", options: ["isn't", "aren't"], correctIndex: 1 },
        ],
      },
    ],
    dateAdded: '2026-09-25',
  },
  {
    id: 'seed-grammar-some-any',
    topicId: 'there-is-are',
    title: 'some / any',
    explanation: GRAMMAR_RULES['seed-grammar-some-any'],
    examples: ['There are some chairs. — Есть несколько стульев.', 'Are there any chairs? — Есть ли стулья?', "There aren't any chairs. — Стульев нет.", 'Would you like some tea? — Хотите чаю?'],
    practiceExercises: [
      {
        id: 'seed-grammar-some-any-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите some или any.',
        items: [
          { question: 'There are ___ books on the table.', options: ['some', 'any'], correctIndex: 0 },
          { question: 'Are there ___ cups in the cupboard?', options: ['some', 'any'], correctIndex: 1 },
          { question: "There aren't ___ chairs in the bedroom.", options: ['some', 'any'], correctIndex: 1 },
        ],
      },
    ],
    dateAdded: '2026-09-25',
  },
  {
    id: 'seed-grammar-can',
    topicId: 'can',
    title: "can / can't",
    explanation: GRAMMAR_RULES['seed-grammar-can'],
    examples: ['Can you swim? — Ты умеешь плавать?', 'Can you help me, please? — Можешь мне помочь, пожалуйста?', 'Can you speak more slowly? — Можете говорить помедленнее?', 'Can you wait a minute? — Можешь подождать минутку?', "I can't drive. — Я не умею водить."],
    practiceExercises: [
      {
        id: 'seed-grammar-can-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'I can ___ English.', options: ['speak', 'to speak'], correctIndex: 0 },
          { question: "She can't ___ a car.", options: ['to drive', 'drive'], correctIndex: 1 },
          { question: '___ help me, please?', options: ['You can', 'Can you'], correctIndex: 1 },
        ],
      },
    ],
    dateAdded: '2026-09-25',
  },
  {
    id: 'seed-grammar-prepositions',
    topicId: 'prepositions',
    title: 'Предлоги места: in / on / under ...',
    explanation: GRAMMAR_RULES['seed-grammar-prepositions'],
    examples: ['The book is on the table. — Книга на столе.', 'The cat is under the table. — Кошка под столом.', 'The sofa is in the living room. — Диван в гостиной.', 'The lamp is next to the bed. — Лампа рядом с кроватью.'],
    practiceExercises: [
      {
        id: 'seed-grammar-prepositions-ex1',
        type: 'fill-blank',
        instruction: 'Вставьте предлог: in / on / under.',
        items: [
          { text: 'The book is ___ the table. (на)', blanks: [['on']] },
          { text: 'The cat is ___ the table. (под)', blanks: [['under']] },
          { text: 'The sofa is ___ the living room. (в)', blanks: [['in']] },
          { text: 'The lamp is ___ the bed. (рядом с)', blanks: [['next to']] },
          { text: 'The TV is ___ the sofa. (напротив)', blanks: [['opposite']] },
        ],
      },
    ],
    dateAdded: '2026-09-25',
  },
  {
    id: 'seed-grammar-do-you',
    topicId: 'present-simple',
    title: 'Do you ...? (Present Simple)',
    explanation: GRAMMAR_RULES['seed-grammar-do-you'],
    examples: ['Do you work? — Ты работаешь?', 'Do you live in Bishkek? — Ты живёшь в Бишкеке?', 'Do you drink coffee? — Ты пьёшь кофе?', 'No, I prefer tea. — Нет, я предпочитаю чай.', 'Does she like ice-cream? — Она любит мороженое?', "She doesn't like ice-cream. — Она не любит мороженое."],
    practiceExercises: [
      {
        id: 'seed-grammar-do-you-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вопрос.',
        items: [
          { question: 'Ты пьёшь кофе?', options: ['Do you drink coffee?', 'You drink coffee?', 'Do you drinks coffee?'], correctIndex: 0 },
          { question: 'У тебя есть собака?', options: ['Are you have a dog?', 'Do you have a dog?', 'Do you has a dog?'], correctIndex: 1 },
        ],
      },
    ],
    dateAdded: '2026-09-25',
  },
  {
    id: 'seed-grammar-where-word-order',
    topicId: 'directions',
    title: "I don't know where it is",
    explanation: GRAMMAR_RULES['seed-grammar-where-word-order'],
    examples: ["I don't know where it is. — Я не знаю, где это."],
    practiceExercises: [
      {
        id: 'seed-grammar-where-word-order-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'Я не знаю, где это.', options: ["I don't know where is it.", "I don't know where it is."], correctIndex: 1 },
        ],
      },
    ],
    dateAdded: '2026-09-25',
  },
  {
    id: 'seed-grammar-would',
    topicId: 'holidays',
    title: 'Would you like…? / Would you rather…? / prefer',
    explanation: GRAMMAR_RULES['seed-grammar-would'],
    examples: [
      'Would you like some tea? — Хотите чаю?',
      'Would you like to go to the sea? — Хотела бы ты поехать на море?',
      'Would you rather live by the sea or in the mountains? — Ты бы предпочла жить у моря или в горах?',
      "I'd rather live by the sea. — Я бы предпочла жить у моря.",
      'I prefer winter to summer. — Я предпочитаю зиму лету.',
    ],
    practiceExercises: [
      {
        id: 'seed-grammar-would-ex1',
        type: 'multiple-choice',
        instruction: 'Выберите правильный вариант.',
        items: [
          { question: 'Хотите чаю? (вежливо)', options: ['Would you like some tea?', 'Would you like any tea?', 'You would like tea?'], correctIndex: 0 },
          { question: 'Would you like ___ to the sea?', options: ['go', 'to go', 'going'], correctIndex: 1 },
          { question: 'Would you rather ___ by the sea or in the mountains?', options: ['to live', 'live', 'lives'], correctIndex: 1 },
          { question: 'I prefer tea ___ coffee.', options: ['than', 'to', 'of'], correctIndex: 1 },
          { question: 'What ___ of music do you like?', options: ['kind', 'kinds', 'kindly'], correctIndex: 0 },
        ],
      },
    ],
    dateAdded: '2026-12-08',
  },
  {
    id: 'seed-grammar-main-rules',    topicId: 'rules',
    title: 'Главные правила (шпаргалка)',
    explanation:
      "1) После can/can't — глагол без to.\n2) am — с I; is — с he/she/it; are — с you/we/they.\n3) В прошедшем: was — I/he/she/it; were — you/we/they.\n4) wasn't = was not; weren't = were not.\n5) There is — один предмет; There are — несколько.\n6) some — в утверждениях; any — в вопросах и отрицаниях.\n7) В вопросах Do you...? — базовая форма глагола.\n8) I don't know where it is — where + подлежащее + глагол.\n9) in = в, on = на, under = под; in front of, next to, opposite.\n10) Present Simple: he / she / it + глагол-s; вопрос Do / Does…?, отрицание don't / doesn't.\n11) Would you like…? — вежливое «хотите?»; Would you rather A or B? — что бы ты предпочла.\n12) usually / always / never — перед глаголом: I usually drink tea.",
    examples: [],
    practiceExercises: [],
    dateAdded: '2026-09-25',
  },
  ...turkishGrammar,
  ...turkishLevel2Grammar,
  ...turkishLevel3Grammar,
];
