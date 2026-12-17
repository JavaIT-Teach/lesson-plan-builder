// Exam information (from the school's exam format documents) and the exam schedule of every group.
// Every text is { en, uz, ru }.
window.SCHEDULE = [
  // days: odd = Mon / Wed / Fri, even = Tue / Thu / Sat. Dates: final exam (Day 1) and speaking (Day 2).
  { level: 'elementary', days: 'odd', time: '10:30', group: '21419', final: '2027-01-15', speaking: '2027-01-18' },
  { level: 'beginner', days: 'odd', time: '14:00', group: '21173', final: '2027-03-08', speaking: '2027-03-10' },
  { level: 'beginner', days: 'odd', time: '15:30', group: '21174', final: '2027-01-08', speaking: '2027-01-11' },
  { level: 'elementary', days: 'odd', time: '17:00', group: '21175', final: '2027-01-08', speaking: '2027-01-11' },
  { level: 'beginner', days: 'odd', time: '18:30', group: '21387', final: '2027-01-08', speaking: '2027-01-11' },
  { level: 'beginner', days: 'even', time: '14:00', group: '21177', final: '2027-01-09', speaking: '2027-01-12' },
  { level: 'elementary', days: 'even', time: '15:30', group: '21178', final: '2027-01-09', speaking: '2027-01-12' },
  { level: 'pre-intermediate', days: 'even', time: '17:00', group: '21179', final: '2027-01-09', speaking: '2027-01-12' },
  { level: 'intermediate', days: 'even', time: '18:30', group: '21180', final: '2027-01-09', speaking: '2027-01-12' }
];

(function () {
  function T(en, uz, ru) { return { en: en, uz: uz, ru: ru }; }
  var LT = {
    mcq: T('Multiple choice', 'Bir nechta variantdan tanlash', 'Выбор ответа'),
    pic: T('Choose the correct picture', "To'g'ri rasmni tanlash", 'Выбор правильной картинки'),
    gap: T('Gap filling', "Bo'sh joyni to'ldirish", 'Заполнение пропусков'),
    opt: T('Choose the correct option', "To'g'ri variantni tanlash", 'Выбор правильного варианта'),
    tf: T('True / False', "To'g'ri / Noto'g'ri", 'Верно / Неверно'),
    tfng: T('True / False / Not given', "To'g'ri / Noto'g'ri / Berilmagan", 'Верно / Неверно / Не сказано'),
    box: T('Fill in the gaps from the box', "Qutidagi so'zlar bilan to'ldirish", 'Заполнить пропуски словами из рамки'),
    match: T('Match the speaker with the correct option', "Gapiruvchini to'g'ri variant bilan moslash", 'Соотнести говорящего с вариантом'),
    voc: T('Vocabulary exercise', "So'z boyligi mashqi", 'Упражнение на лексику'),
    signs: T('Sign questions (notices and messages)', "Belgilar bo'yicha savollar (e'lonlar, xabarlar)", 'Вопросы по табличкам (объявления, сообщения)'),
    word: T('Choose the correct word', "To'g'ri so'zni tanlash", 'Выбор правильного слова'),
    sent: T('Five sentences removed: put them back', "Matndan 5 ta gap olib tashlangan: joyiga qo'yish", 'Из текста убрали 5 предложений: верните их')
  };
  var WT = {
    letter: T('a letter or a short piece of writing', 'xat yoki qisqa matn', 'письмо или короткий текст'),
    desc: T('descriptive writing', 'tasviriy matn', 'описание'),
    email: T('an email', 'elektron xat (email)', 'электронное письмо'),
    review: T('a review', 'sharh (review)', 'отзыв'),
    rec: T('a recommendation', 'tavsiya', 'рекомендация'),
    para: T('a paragraph', 'paragraf', 'абзац'),
    opinion: T('an opinion essay', 'fikr bildiruvchi esse', 'эссе-мнение'),
    advdis: T('an advantages and disadvantages essay', 'afzallik va kamchiliklar haqida esse', 'эссе «за и против»'),
    complaint: T('a complaint letter', 'shikoyat xati', 'письмо-жалоба'),
    story: T('a story', 'hikoya', 'рассказ')
  };
  var SP = {
    p1b: [T('Part 1: Questions about you', "1-qism: O'zingiz haqingizda savollar", 'Часть 1: Вопросы о вас'),
      T('The examiner says hello and asks your name, family name and age. Then questions about you: school, hobbies, birthday, family, holidays. Practise understanding and answering personal questions.', "Imtihon oluvchi salomlashadi va ismingiz, familiyangiz, yoshingizni so'raydi. Keyin siz haqingizda savollar: maktab, sevimli mashg'ulotlar, tug'ilgan kun, oila, ta'til. Shaxsiy savollarni tushunish va javob berishni mashq qiling.", 'Экзаменатор здоровается и спрашивает имя, фамилию и возраст. Затем вопросы о вас: школа, хобби, день рождения, семья, каникулы. Тренируйтесь понимать личные вопросы и отвечать на них.')],
    p2b: [T('Part 2: Information exchange', "2-qism: Ma'lumot almashish", 'Часть 2: Обмен информацией'),
      T('You and your partner each have a picture with information (for example, two classrooms). First you ask your partner questions, then your partner asks you. Practise short answers and asking questions.', "Siz va sherigingizda ma'lumotli rasm bor (masalan, ikki sinf xonasi). Avval siz sherigingizga savol berasiz, keyin u sizga. Qisqa javob berish va savol berishni mashq qiling.", 'У вас и у партнёра есть картинка с информацией (например, два класса). Сначала вы задаёте вопросы партнёру, потом он вам. Тренируйте короткие ответы и вопросы.')],
    p1e: [T('Part 1: Interview (3–4 minutes)', '1-qism: Suhbat (3–4 daqiqa)', 'Часть 1: Интервью (3–4 минуты)'),
      T('Questions about you: name, where you live, friends, home, free time. At the end, one longer answer: "Please tell me something about…".', "O'zingiz haqingizda savollar: ism, qayerda yashaysiz, do'stlar, uy, bo'sh vaqt. Oxirida bitta uzunroq javob: \"Please tell me something about…\".", 'Вопросы о вас: имя, где живёте, друзья, дом, свободное время. В конце один развёрнутый ответ: «Please tell me something about…».')],
    p2e: [T('Part 2: Discussion with pictures (5–6 minutes)', '2-qism: Rasmlar bilan muhokama (5–6 daqiqa)', 'Часть 2: Обсуждение по картинкам (5–6 минут)'),
      T('You get pictures (for example, places to eat). You and your partner talk together: what you like and don\'t like, and why. Then the examiner asks more questions.', "Sizga rasmlar beriladi (masalan, ovqatlanish joylari). Sherigingiz bilan nimani yoqtirasiz-yoqtirmaysiz va nima uchun – birga gaplashasiz. Keyin imtihon oluvchi qo'shimcha savollar beradi.", 'Вам дают картинки (например, места, где поесть). Вы с партнёром обсуждаете, что нравится и что нет, и почему. Затем экзаменатор задаёт ещё вопросы.')],
    p1p: [T('Part 1: Interview (2–3 minutes)', '1-qism: Suhbat (2–3 daqiqa)', 'Часть 1: Интервью (2–3 минуты)'),
      T('Questions about you: name, age, where you live, studies, free time.', "O'zingiz haqingizda savollar: ism, yosh, yashash joyi, o'qish, bo'sh vaqt.", 'Вопросы о вас: имя, возраст, где живёте, учёба, свободное время.')],
    p2p: [T('Part 2: Describe a photo (2–3 minutes)', '2-qism: Rasmni tasvirlash (2–3 daqiqa)', 'Часть 2: Описание фото (2–3 минуты)'),
      T('You get a photo and talk about it alone: the people, the place, what is happening.', "Sizga rasm beriladi va siz u haqida yolg'iz gapirasiz: odamlar, joy, nima bo'lyapti.", 'Вам дают фото, и вы описываете его сами: люди, место, что происходит.')],
    p3p: [T('Part 3: Discussion (2–3 minutes)', '3-qism: Muhokama (2–3 daqiqa)', 'Часть 3: Обсуждение (2–3 минуты)'),
      T('You and your partner talk together about a situation with pictures, give ideas and decide together.', "Siz va sherigingiz rasmlardagi vaziyat haqida birga gaplashasiz, fikr bildirasiz va birga qaror qilasiz.", 'Вы с партнёром обсуждаете ситуацию по картинкам, предлагаете идеи и вместе решаете.')],
    p2i: [T('Part 2: Discussion (2–3 minutes)', '2-qism: Muhokama (2–3 daqiqa)', 'Часть 2: Обсуждение (2–3 минуты)'),
      T('You and your partner talk together for about two minutes about a situation with pictures (for example, activities for a school trip) and decide which is best.', "Siz va sherigingiz rasmlardagi vaziyat haqida (masalan, maktab sayohati uchun mashg'ulotlar) taxminan ikki daqiqa birga gaplashib, eng yaxshisini tanlaysiz.", 'Вы с партнёром около двух минут обсуждаете ситуацию по картинкам (например, занятия для школьной поездки) и выбираете лучший вариант.')],
    p3i: [T('Part 3: General conversation (2–3 minutes)', '3-qism: Umumiy suhbat (2–3 daqiqa)', 'Часть 3: Общая беседа (2–3 минуты)'),
      T('The examiner asks you both more questions about the same topic. Give your opinion with reasons and examples.', "Imtihon oluvchi ikkalangizga shu mavzuda qo'shimcha savollar beradi. Fikringizni sabab va misollar bilan ayting.", 'Экзаменатор задаёт вам обоим ещё вопросы по той же теме. Высказывайте мнение с причинами и примерами.')]
  };
  window.EXAM_INFO = {
    levels: {
      beginner: { based: T('Based on Cambridge "Flyers".', 'Cambridge "Flyers" asosida.', 'На основе Cambridge «Flyers».'),
        listening: [['1–5', LT.mcq], ['6–10', LT.pic], ['11–15', LT.gap], ['16–20', LT.opt]],
        reading: [['1–5', LT.tf], ['6–10', LT.gap], ['11–16', LT.opt], ['17–22', LT.box]],
        writing: [WT.letter], speaking: [SP.p1b, SP.p2b] },
      elementary: { based: T('Based on Cambridge "A2 Key".', 'Cambridge "A2 Key" asosida.', 'На основе Cambridge «A2 Key».'),
        listening: [['1–5', T('Multiple choice / True or False', 'Variant tanlash / To\'g\'ri yoki noto\'g\'ri', 'Выбор ответа / Верно или неверно')], ['6–10', T('True or False / Multiple choice', "To'g'ri yoki noto'g'ri / Variant tanlash", 'Верно или неверно / Выбор ответа')], ['11–15', LT.pic], ['16–20', T('Multiple choice / Match the speaker', 'Variant tanlash / Gapiruvchini moslash', 'Выбор ответа / Соотнести говорящего')]],
        reading: [['1–5', T('Multiple choice / Gap filling / True or False', "Variant tanlash / Bo'sh joy / To'g'ri yoki noto'g'ri", 'Выбор ответа / Пропуски / Верно или неверно')], ['6–10', T('Multiple choice / Gap filling / True or False', "Variant tanlash / Bo'sh joy / To'g'ri yoki noto'g'ri", 'Выбор ответа / Пропуски / Верно или неверно')], ['11–15', LT.voc]],
        writing: [WT.desc, WT.email, WT.review], speaking: [SP.p1e, SP.p2e] },
      'pre-intermediate': { based: T('Based on Cambridge "B1 Preliminary (PET)".', 'Cambridge "B1 Preliminary (PET)" asosida.', 'На основе Cambridge «B1 Preliminary (PET)».'),
        listening: [['1–5', LT.pic], ['6–10', LT.mcq], ['11–15', LT.tf], ['16–20', LT.gap]],
        reading: [['1–3', LT.signs], ['4–8', LT.tfng], ['9–13', LT.mcq], ['14–20', LT.word]],
        writing: [WT.desc, WT.email, WT.review, WT.rec, WT.para], speaking: [SP.p1p, SP.p2p, SP.p3p] },
      intermediate: { based: T('Based on Cambridge "B1 Preliminary (PET)".', 'Cambridge "B1 Preliminary (PET)" asosida.', 'На основе Cambridge «B1 Preliminary (PET)».'),
        listening: [['1–5', LT.pic], ['6–10', LT.mcq], ['11–15', LT.gap]],
        reading: [['1–5', LT.tf], ['6–10', LT.mcq], ['11–15', LT.sent], ['16–20', LT.word]],
        writing: [WT.desc, WT.email, WT.review, WT.opinion, WT.advdis, WT.complaint, WT.story], speaking: [SP.p1p, SP.p2i, SP.p3i] }
    },
    faq: [
      [T('When is the final exam?', 'Yakuniy imtihon qachon?', 'Когда итоговый экзамен?'),
        T('Once per level, after 3 months of the course (after week 12). See "My exam dates" on the home screen for your group.', "Har bir darajada bir marta, kursning 3 oyidan keyin (12-haftadan so'ng). Guruhingiz sanalarini bosh sahifadagi \"Imtihon sanalarim\" bo'limida ko'ring.", 'Один раз на каждом уровне, через 3 месяца курса (после 12-й недели). Даты вашей группы — в разделе «Мои даты экзамена» на главной.')],
      [T('How many days is the exam?', 'Imtihon necha kun?', 'Сколько дней длится экзамен?'),
        T('Two days. Day 1: the main test (listening, reading, writing) in the student app. Day 2: speaking.', "Ikki kun. 1-kun: asosiy test (tinglash, o'qish, yozish) talabalar ilovasida. 2-kun: gapirish.", 'Два дня. День 1: основной тест (аудирование, чтение, письмо) в приложении для студентов. День 2: говорение.')],
      [T('How long is Day 1?', '1-kun qancha davom etadi?', 'Сколько длится день 1?'),
        T('80 minutes: listening about 25 minutes, reading 30 minutes, writing 25 minutes. No extra time is given, so manage your time.', "80 daqiqa: tinglash taxminan 25 daqiqa, o'qish 30 daqiqa, yozish 25 daqiqa. Qo'shimcha vaqt berilmaydi, vaqtingizni to'g'ri taqsimlang.", '80 минут: аудирование около 25 минут, чтение 30 минут, письмо 25 минут. Дополнительное время не даётся, распределяйте время.')],
      [T('When do I get my results?', 'Natijani qachon bilaman?', 'Когда я узнаю результат?'),
        T('The app checks Day 1 automatically. You see your score right after each section. After the results are released, you can review your work in the app on the same day.', "Ilova 1-kunni avtomatik tekshiradi. Har bir bo'limdan keyin ballingizni darhol ko'rasiz. Natijalar e'lon qilingach, shu kuni ilovada ishingizni ko'rib chiqishingiz mumkin.", 'Приложение проверяет день 1 автоматически. Балл виден сразу после каждой части. После публикации результатов можно в тот же день просмотреть свою работу в приложении.')],
      [T('How is speaking done?', 'Gapirish qanday o\'tadi?', 'Как проходит говорение?'),
        T('You go into the room with a partner from your group. Each student has 3–5 minutes. Your main teacher marks you. Beginner and Elementary: 2 parts. Pre-Intermediate and Intermediate: 3 parts.', "Xonaga guruhingizdan bir sherik bilan kirasiz. Har bir talabaga 3–5 daqiqa. Sizni asosiy o'qituvchingiz baholaydi. Beginner va Elementary: 2 qism. Pre-Intermediate va Intermediate: 3 qism.", 'Вы заходите в кабинет с партнёром из группы. На каждого 3–5 минут. Оценивает ваш основной учитель. Beginner и Elementary: 2 части. Pre-Intermediate и Intermediate: 3 части.')],
      [T('What is the pass mark?', "O'tish bali qancha?", 'Какой проходной балл?'),
        T('65%. Listening, reading, writing and speaking are 25% each.', "65%. Tinglash, o'qish, yozish va gapirish – har biri 25%.", '65%. Аудирование, чтение, письмо и говорение — по 25%.')],
      [T('What about cheating?', "Ko'chirish haqida nima?", 'Что будет за списывание?'),
        T('The invigilator can give a warning or cancel your exam. Every exam is unique, so copying does not work.', "Nazoratchi ogohlantirish berishi yoki imtihoningizni bekor qilishi mumkin. Har bir imtihon noyob, ko'chirish foyda bermaydi.", 'Наблюдатель может сделать предупреждение или аннулировать экзамен. Все варианты уникальны, списать не получится.')]
    ],
    wcrit: T('Writing is marked 0–5 for each of 5 things: task, organisation, grammar, vocabulary, structure and linking words (25 marks in all).', "Yozish 5 narsa bo'yicha 0–5 baholanadi: topshiriq, tuzilish, grammatika, so'z boyligi, gap tuzilishi va bog'lovchi so'zlar (jami 25 ball).", 'Письмо оценивается 0–5 по 5 пунктам: задание, организация текста, грамматика, лексика, структура и слова-связки (всего 25 баллов).'),
    scrit: T('Speaking is marked 0–5 for each of 3 things: grammar; vocabulary and pronunciation; communication and understanding. Mistakes: 1–2 = 5, 3–5 = 3, 6 or more = 1.', "Gapirish 3 narsa bo'yicha 0–5 baholanadi: grammatika; so'z boyligi va talaffuz; muloqot va tushunish. Xatolar: 1–2 = 5, 3–5 = 3, 6 va undan ko'p = 1.", 'Говорение оценивается 0–5 по 3 пунктам: грамматика; лексика и произношение; общение и понимание. Ошибки: 1–2 = 5, 3–5 = 3, 6 и больше = 1.')
  };
})();

// Free official practice outside the app (links only: the material belongs to Cambridge and the British Council).
window.MORE_PRACTICE = (function () {
  function T(en, uz, ru) { return { en: en, uz: uz, ru: ru }; }
  var BC = { name: 'British Council · LearnEnglish Teens', d: T('Short listening lessons with audio and exercises.', "Audio va mashqlar bilan qisqa tinglash darslari.", 'Короткие уроки аудирования с аудио и упражнениями.') };
  var C1 = { name: 'Cambridge One · Prepare', url: 'https://www.cambridgeone.org/', d: T('Your Prepare workbook audio and extra practice. Use the code inside your workbook.', "Prepare ish daftaringiz audiosi va qo'shimcha mashqlar. Ish daftari ichidagi koddan foydalaning.", 'Аудио к рабочей тетради Prepare и доп. практика. Используйте код из рабочей тетради.') };
  var BAND = function (lv) { return { name: lv, d: T('Official free sample tests with audio, answer keys and tapescripts.', "Audio, javoblar va matnlar bilan rasmiy bepul namuna testlar.", 'Официальные бесплатные пробные тесты с аудио, ответами и текстами записей.') }; };
  return {
    beginner: [Object.assign(BAND('Cambridge · A2 Flyers (your exam is based on it)'), { url: 'https://www.cambridgeenglish.org/exams-and-tests/flyers/preparation/' }),
      Object.assign({}, BC, { url: 'https://learnenglishteens.britishcouncil.org/skills/listening/a1-listening', name: BC.name + ' · A1' }), C1],
    elementary: [Object.assign(BAND('Cambridge · A2 Key for Schools (your exam is based on it)'), { url: 'https://www.cambridgeenglish.org/exams-and-tests/key-for-schools/preparation/' }),
      Object.assign({}, BC, { url: 'https://learnenglishteens.britishcouncil.org/skills/listening', name: BC.name + ' · A2' }), C1],
    'pre-intermediate': [Object.assign(BAND('Cambridge · B1 Preliminary for Schools (your exam is based on it)'), { url: 'https://www.cambridgeenglish.org/exams-and-tests/preliminary-for-schools/preparation' }),
      Object.assign({}, BC, { url: 'https://learnenglishteens.britishcouncil.org/skills/listening/b1-listening', name: BC.name + ' · B1' }), C1],
    intermediate: [Object.assign(BAND('Cambridge · B1 Preliminary for Schools (your exam is based on it)'), { url: 'https://www.cambridgeenglish.org/exams-and-tests/preliminary-for-schools/preparation' }),
      Object.assign({}, BC, { url: 'https://learnenglishteens.britishcouncil.org/skills/listening/b1-listening', name: BC.name + ' · B1' }), C1]
  };
})();

// The school's private Telegram channel with practice audio and test packs (the teacher approves who joins).
window.TG_CHANNEL = 'https://t.me/+H9Z7-TiGMGljN2Yy';
