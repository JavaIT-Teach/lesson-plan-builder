// Interface language: English, Uzbek (Latin) or Russian. Exam content (questions, texts, tasks) stays in English, like the real exam.
// Works on the rendered page: every new text node outside exam content is looked up here.
(function () {
  var LANG = 'en';
  try { LANG = localStorage.getItem('examprep-ui') || 'en'; } catch (e) { }
  if (['en', 'uz', 'ru'].indexOf(LANG) < 0) LANG = 'en';
  window.UI_LANG = LANG;
  window.tx = function (o) { return (o && (o[LANG] || o.en)) || ''; };
  window.setUiLang = function (l) { try { localStorage.setItem('examprep-ui', l); localStorage.removeItem('examprep-fb'); } catch (e) { } location.reload(); };
  window.langChips = function () {
    return '<div class="langs">' + [['en', 'EN'], ['uz', "O'Z"], ['ru', 'RU']].map(function (x) {
      return '<button class="chip' + (x[0] === LANG ? ' sel' : '') + '" onclick="setUiLang(\'' + x[0] + '\')">' + x[1] + '</button>';
    }).join('') + '</div>';
  };
  if (LANG === 'en') { window.i18nApply = function () { }; return; }
  var I = LANG === 'uz' ? 0 : 1, D = {}, P = [];
  function a(en, uz, ru) { D[en] = [uz, ru]; }
  function p(re, uz, ru) { P.push([re, uz, ru]); }

  // ---- parts of the exam
  a('Listening', 'Tinglash (Listening)', 'Аудирование (Listening)');
  a('Reading', "O'qish (Reading)", 'Чтение (Reading)');
  a('Writing', 'Yozish (Writing)', 'Письмо (Writing)');
  a('Speaking', 'Gapirish (Speaking)', 'Говорение (Speaking)');
  p(/^(Listening|Reading|Speaking) (\d)$/, function (m) { return { Listening: 'Tinglash', Reading: "O'qish", Speaking: 'Gapirish' }[m[1]] + ' ' + m[2]; }, function (m) { return { Listening: 'Аудирование', Reading: 'Чтение', Speaking: 'Говорение' }[m[1]] + ' ' + m[2]; });

  // ---- home
  a('Final Exam Practice', 'Yakuniy imtihonga tayyorgarlik', 'Подготовка к итоговому экзамену');
  a('Change level', "Darajani o'zgartirish", 'Сменить уровень');
  a('Your name', 'Ismingiz', 'Ваше имя');
  a('Name Surname', 'Ism Familiya', 'Имя Фамилия');
  a('The exam', 'Imtihon', 'Экзамен');
  a('Day 2:', '2-kun:', 'День 2:');
  a('Speaking in pairs, 3–5 minutes each.', "Gapirish juftlikda, har biriga 3–5 daqiqa.", 'Говорение в парах, 3–5 минут на каждого.');
  a('Pass mark:', "O'tish bali:", 'Проходной балл:');
  p(/^(\d+)%\. Each part is (\d+)%\.$/, '$1%. Har bir qism $2%.', '$1%. Каждая часть — $2%.');
  p(/^Day 1, in the app \((\d+) min\):$/, '1-kun, ilovada ($1 daqiqa):', 'День 1, в приложении ($1 мин):');
  p(/^Listening (\d+) min \((\d+) questions\)$/, 'Tinglash $1 daqiqa ($2 ta savol)', 'Аудирование $1 мин ($2 вопросов)');
  p(/^Reading (\d+) min \((\d+) questions\)$/, "O'qish $1 daqiqa ($2 ta savol)", 'Чтение $1 мин ($2 вопросов)');
  p(/^Writing (\d+) min \(([\d–]+) words\)\.$/, "Yozish $1 daqiqa ($2 so'z).", 'Письмо $1 мин ($2 слов).');
  p(/^Start a mock exam \((\d+) min\)$/, 'Sinov imtihonini boshlash ($1 daqiqa)', 'Начать пробный экзамен ($1 мин)');
  p(/^Last mock \(([^)]+)\): (.*)$/, function (m) { return 'Oxirgi sinov (' + m[1] + '): ' + m[2].replace('Listening', 'Tinglash').replace('Reading', "O'qish").replace('Writing', 'Yozish').replace('Speaking', 'Gapirish'); }, function (m) { return 'Последний пробный (' + m[1] + '): ' + m[2].replace('Listening', 'Аудирование').replace('Reading', 'Чтение').replace('Writing', 'Письмо').replace('Speaking', 'Говорение'); });
  p(/^Final (\d+)%$/, 'Yakuniy $1%', 'Итог $1%');
  a('Practise one part', 'Bitta qismni mashq qilish', 'Тренировать одну часть');
  a('Grammar check', 'Grammatika', 'Грамматика');
  a('Listening', 'Tinglash (Listening)', 'Аудирование (Listening)');
  a('Reading', "O'qish (Reading)", 'Чтение (Reading)');
  a('Writing', 'Yozish (Writing)', 'Письмо (Writing)');
  a('Speaking', 'Gapirish (Speaking)', 'Говорение (Speaking)');
  a('Grammar and vocabulary', "Grammatika va so'zlar", 'Грамматика и лексика');
  a('real audio', 'haqiqiy audio', 'настоящее аудио');
  p(/^: (\d+) minutes, (\d+) questions, with $/, ': $1 daqiqa, $2 ta savol, ', ': $1 минут, $2 вопросов, ');
  a('real exam audio', 'haqiqiy imtihon audiosi bilan', 'с настоящим аудио экзамена');
  p(/^\. It plays straight through and you hear each recording $/, ". U to'xtovsiz o'ynaydi va har bir yozuvni ", '. Оно звучит без остановки, и каждую запись вы слышите ');
  p(/^Topic (\d+)$/, '$1-mavzu', 'Тема $1');
  p(/^Task (\d+)$/, '$1-topshiriq', 'Задание $1');
  p(/^(\d+) questions$/, '$1 ta savol', '$1 вопросов');
  p(/^([\d–]+) words$/, "$1 so'z", '$1 слов');
  p(/^Speaking (\d) · (.*)$/, function (m) { return 'Gapirish ' + m[1] + ' · ' + m[2]; }, function (m) { return 'Говорение ' + m[1] + ' · ' + m[2]; });
  p(/^(\d+) min$/, '$1 daq', '$1 мин');
  a('with the question paper', 'savollar varag\'i bilan', 'с листом заданий');
  a('full test', "to'liq test", 'полный тест');
  p(/^Part (\d)$/, '$1-qism', 'Часть $1');
  p(/^(Listening|Reading) test (\d+)$/, function (m) { return (m[1] === 'Listening' ? 'Tinglash' : "O'qish") + ' testi ' + m[2]; }, function (m) { return (m[1] === 'Listening' ? 'Аудирование' : 'Чтение') + ', тест ' + m[2]; });
  p(/^real audio, (\d+) questions$/, 'haqiqiy audio, $1 ta savol', 'настоящее аудио, $1 вопросов');
  p(/^question paper, (\d+) questions$/, "savollar varag'i, $1 ta savol", 'лист заданий, $1 вопросов');
  p(/^([\d–]+) words, (\d+) topics$/, "$1 so'z, $2 ta mavzu", '$1 слов, $2 тем');
  a('Vocabulary', "So'z boyligi", 'Лексика');
  a('Words from Units 1–20', "1–20 Unit so'zlari", 'Слова из Unit 1–20');
  a('Units 1–20', 'Unit 1–20', 'Unit 1–20');
  p(/^(\d+) words, (\d+) points$/, "$1 so'z, $2 ta band", '$1 слов, $2 пункта');
  p(/^([\d–]+) words, (\d+) points$/, "$1 so'z, $2 ta band", '$1 слов, $2 пункта');
  a('Questions about you', "O'zingiz haqingizda savollar", 'Вопросы о вас');
  a('Ask and answer', "So'rash va javob berish", 'Спросить и ответить');
  a('Talk about pictures', 'Rasmlar haqida gapirish', 'Рассказ по картинкам');
  a('Describe a photo', 'Rasmni tasvirlash', 'Описание фото');
  a('Discuss together', 'Birga muhokama', 'Обсуждение вдвоём');
  a('Discussion', 'Muhokama', 'Обсуждение');
  a('General conversation', 'Umumiy suhbat', 'Общая беседа');
  a('Interview', 'Suhbat (savol-javob)', 'Интервью');
  a('Unit tests', 'Unit testlari', 'Тесты по юнитам');
  a('Grammar and words from every unit of your book. Green = passed, red = practise again.', "Kitobingizning har bir Unit grammatikasi va so'zlari. Yashil = o'tdingiz, qizil = yana mashq qiling.", 'Грамматика и слова каждого юнита вашей книги. Зелёный = сдано, красный = повторите.');
  a('Am I ready for the exam?', 'Imtihonga tayyormanmi?', 'Готов ли я к экзамену?');
  a('My weak points', 'Zaif tomonlarim', 'Мои слабые места');
  a('Exam info', "Imtihon haqida ma'lumot", 'Информация об экзамене');
  a("This browser can't read the listening aloud. Open the link in Chrome or Safari.", "Bu brauzer tinglash matnini o'qiy olmaydi. Havolani Chrome yoki Safari'da oching.", 'Этот браузер не может озвучить аудирование. Откройте ссылку в Chrome или Safari.');

  // ---- picker
  a('Choose your level. The app remembers it on this phone.', 'Darajangizni tanlang. Ilova uni shu telefonda eslab qoladi.', 'Выберите свой уровень. Приложение запомнит его на этом телефоне.');
  p(/^(A1|A2|B1) · Listening (\d+), Reading (\d+), Writing ([\d–]+) words, Speaking (\d) parts$/, "$1 · Tinglash $2, O'qish $3, Yozish $4 so'z, Gapirish $5 qism", '$1 · Аудирование $2, Чтение $3, Письмо $4 слов, Говорение $5 части');

  // ---- common buttons
  a('Home', 'Bosh sahifa', 'Главная');
  a('Back', 'Orqaga', 'Назад');
  a('Start', 'Boshlash', 'Начать');
  a('Next', 'Keyingi', 'Далее');
  a('Finish', 'Tugatish', 'Завершить');
  a('Check answers', 'Javoblarni tekshirish', 'Проверить ответы');
  a('Try new questions', 'Yangi savollar', 'Новые вопросы');
  a('Try again', 'Qayta urinish', 'Ещё раз');
  a('Practise', 'Mashq', 'Тренировать');
  a('Show the question', "Savolni ko'rsatish", 'Показать вопрос');
  a('Done!', 'Tayyor!', 'Готово!');
  a('Done ✓', 'Tayyor ✓', 'Готово ✓');
  a('new', 'yangi', 'новый');
  a('test', 'test', 'тест');
  a('Go to:', "O'tish:", 'Перейти:');
  p(/^Section (\d)$/, '$1-bo\'lim', 'Раздел $1');
  a('Use it', 'Qo\'llash', 'Применить');
  p(/^(\d+) \/ (\d+) right$/, "$1 / $2 to'g'ri", '$1 / $2 верно');
  p(/^(\d+) \/ (\d+) points$/, '$1 / $2 ball', '$1 / $2 балла');
  p(/^Play \((\d) left\)$/, 'Tinglash ($1 marta qoldi)', 'Слушать (осталось $1)');
  a('Play', 'Tinglash', 'Слушать');
  a('Stop', "To'xtatish", 'Стоп');
  a('No plays left', 'Tinglash tugadi', 'Прослушиваний не осталось');
  a('Audio script', 'Audio matni', 'Текст аудио');
  p(/^No answer\. $/, 'Javob yo\'q. ', 'Нет ответа. ');
  p(/^Practise: (.*)$/, 'Mashq qiling: $1', 'Повторите: $1');

  // ---- mock exam
  a('Mock exam', 'Sinov imtihoni', 'Пробный экзамен');
  a('Like the real exam', 'Haqiqiy imtihondek', 'Как настоящий экзамен');
  p(/^: (\d+) minutes, (\d+) questions\. You can play each recording$/, ': $1 daqiqa, $2 ta savol. Har bir yozuvni', ': $1 минут, $2 вопросов. Каждую запись можно прослушать');
  a('2 times', '2 marta tinglash mumkin', '2 раза');
  p(/^: (\d+) minutes, (\d+) questions\.$/, ': $1 daqiqa, $2 ta savol.', ': $1 минут, $2 вопросов.');
  p(/^: (\d+) minutes, ([\d–]+) words\.$/, ": $1 daqiqa, $2 so'z.", ': $1 минут, $2 слов.');
  a("When time ends, the part closes. You can't go back to a finished part.", "Vaqt tugasa, qism yopiladi. Tugagan qismga qaytib bo'lmaydi.", 'Когда время заканчивается, часть закрывается. Вернуться к ней нельзя.');
  p(/^Then you mark your writing with the exam criteria \((\d) marks, 0–5 each\)\.$/, "Keyin yozganingizni imtihon mezonlari bo'yicha baholaysiz ($1 ta baho, har biri 0–5).", 'Затем вы оцениваете своё письмо по критериям экзамена ($1 оценок, каждая 0–5).');
  a('Day 2, Speaking', '2-kun, Gapirish', 'День 2, Говорение');
  p(/^: all (\d) parts\. Record yourself, listen, and mark it \((\d) marks, 0–5 each\)\.$/, "barcha $1 qism. O'zingizni yozib oling, tinglang va baholang ($2 ta baho, har biri 0–5).", ': все $1 части. Запишите себя, послушайте и оцените ($2 оценки, каждая 0–5).');
  p(/^At the end: your score for all (\d) parts \((\d+)% each\), the right answers and your weak points\.$/, "Oxirida: 4 qism bo'yicha ballingiz (har biri $2%), to'g'ri javoblar va zaif tomonlaringiz.", 'В конце: ваш балл за все $1 части (по $2%), правильные ответы и слабые места.');
  a('Use headphones. Turn the sound up.', "Quloqchin taqing. Ovozni balandlating.", 'Наденьте наушники. Сделайте звук громче.');
  a('Start with the real exam audio', 'Haqiqiy imtihon audiosi bilan boshlash', 'Начать с настоящим аудио экзамена');
  a('Real recording for listening. It is the same test every time, so use it for your first mock.', "Tinglash uchun haqiqiy yozuv. U har safar bir xil, shuning uchun birinchi sinovda ishlating.", 'Настоящая запись для аудирования. Тест всегда один и тот же, поэтому используйте его для первого пробного экзамена.');
  p(/^Mock · (Listening|Reading|Writing)$/, function (m) { return 'Sinov · ' + { Listening: 'Tinglash', Reading: "O'qish", Writing: 'Yozish' }[m[1]]; }, function (m) { return 'Пробный · ' + { Listening: 'Аудирование', Reading: 'Чтение', Writing: 'Письмо' }[m[1]]; });
  p(/^Finish (listening|reading|writing)$/, function (m) { return { listening: 'Tinglashni', reading: "O'qishni", writing: 'Yozishni' }[m[1]] + ' tugatish'; }, function (m) { return 'Завершить ' + { listening: 'аудирование', reading: 'чтение', writing: 'письмо' }[m[1]]; });
  a('Mock · Mark your writing', 'Sinov · Yozganingizni baholang', 'Пробный · Оцените своё письмо');
  a('See my results', "Natijalarimni ko'rish", 'Мои результаты');
  a('Your results', 'Natijalaringiz', 'Ваши результаты');
  p(/^Final estimate \(all (\d) parts\)$/, 'Yakuniy baho (4 qism)', 'Итоговая оценка (все $1 части)');
  p(/^Estimate so far \((\d) of (\d) parts\)$/, 'Hozircha baho ($2 dan $1 qism)', 'Оценка пока ($1 из $2 частей)');
  a('Pass level', "O'tish darajasi", 'Уровень сдачи');
  a('Not yet', 'Hali emas', 'Пока нет');
  p(/^Each part is (\d+)%\. Pass mark: (\d+)% \(the line on each bar\)\. Writing and speaking are your own marks; the teacher gives the real ones\.$/, "Har bir qism $1%. O'tish bali: $2% (har bir chiziqdagi belgi). Yozish va gapirish – o'zingiz qo'ygan baho; haqiqiysini o'qituvchi qo'yadi.", 'Каждая часть — $1%. Проходной балл: $2% (черта на шкале). Письмо и говорение — ваши собственные оценки; настоящие ставит учитель.');
  a('not done yet', 'hali qilinmagan', 'ещё не сделано');
  a('Day 2: do the speaking test', '2-kun: gapirish testini topshirish', 'День 2: пройти тест по говорению');
  a('Listening answers', 'Tinglash javoblari', 'Ответы: аудирование');
  a('Reading answers', "O'qish javoblari", 'Ответы: чтение');
  a('My writing', 'Mening yozganim', 'Моё письмо');
  a('Practise these first', 'Avval shularni mashq qiling', 'Сначала повторите это');
  p(/^(\d+) wrong in this mock$/, 'bu sinovda $1 ta xato', '$1 ошибок в этом пробном');
  a('low mark', 'past baho', 'низкая оценка');
  a('No mistakes. Excellent!', "Xato yo'q. A'lo!", 'Ошибок нет. Отлично!');
  a('Copy my result for the teacher', "Natijamni o'qituvchi uchun nusxalash", 'Скопировать результат для учителя');
  a('Leave the mock exam? Your answers will be lost.', "Sinovdan chiqasizmi? Javoblaringiz o'chadi.", 'Выйти из пробного экзамена? Ответы будут потеряны.');

  // ---- writing
  a('Write here...', 'Shu yerga yozing...', 'Пишите здесь...');
  a('Tick what you wrote about:', 'Nimalar haqida yozganingizni belgilang:', 'Отметьте, о чём вы написали:');
  p(/^Aim: ([\d–]+) words$/, "Maqsad: $1 so'z", 'Цель: $1 слов');
  a('Words:', "So'zlar:", 'Слова:');
  a('Topic:', 'Mavzu:', 'Тема:');
  a('Check my writing', 'Yozganimni tekshirish', 'Проверить моё письмо');
  a('Writing check', 'Yozishni tekshirish', 'Проверка письма');
  p(/^(\d+) words \(task: ([\d–]+)\) · linking words found: (.*)$/, function (m) { return m[1] + " so'z (topshiriq: " + m[2] + ") · bog'lovchi so'zlar: " + (m[3] === 'none' ? "yo'q" : m[3]); }, function (m) { return m[1] + ' слов (задание: ' + m[2] + ') · слова-связки: ' + (m[3] === 'none' ? 'нет' : m[3]); });
  a('Example answer', 'Namuna javob', 'Пример ответа');
  p(/^(\d+) words\. Compare it with yours: every point, details, linking words\.$/, "$1 so'z. O'zingiznikiga solishtiring: har bir band, tafsilotlar, bog'lovchi so'zlar.", '$1 слов. Сравните со своим: каждый пункт, детали, слова-связки.');
  a('Mark it like the teacher', "O'qituvchidek baholang", 'Оцените как учитель');
  p(/^The exam gives 0–5 for each of these (\d) things\. The app suggests some marks\. Use the AI's marks, or count your grammar mistakes yourself\.$/, "Imtihonda shu $1 narsaning har biriga 0–5 ball beriladi. Ilova ba'zi baholarni taklif qiladi. AI bergan baholarni qo'ying yoki grammatik xatolaringizni o'zingiz sanang.", 'На экзамене за каждый из этих $1 пунктов ставят 0–5. Приложение предлагает некоторые оценки. Используйте оценки ИИ или посчитайте грамматические ошибки сами.');
  p(/^· the app suggests (\d)$/, '· ilova taklifi: $1', '· приложение предлагает $1');
  a('Choose a mark for every line.', 'Har bir qatorga baho tanlang.', 'Выберите оценку для каждой строки.');
  a('Your mark:', 'Bahoingiz:', 'Ваша оценка:');
  a('Save my mark', 'Bahoni saqlash', 'Сохранить оценку');
  p(/^Saved ✓ (\d+)%$/, 'Saqlandi ✓ $1%', 'Сохранено ✓ $1%');
  a('New topic', 'Yangi mavzu', 'Новая тема');
  a('Task', 'Topshiriq (Task)', 'Задание (Task)');
  a('Organisation', 'Tuzilish (Organisation)', 'Структура (Organisation)');
  a('Grammar', 'Grammatika (Grammar)', 'Грамматика (Grammar)');
  a('Linking words', "Bog'lovchi so'zlar (Linking words)", 'Слова-связки (Linking words)');
  a('Vocabulary and pronunciation', "So'z boyligi va talaffuz", 'Лексика и произношение');
  a('Communication', 'Muloqot (Communication)', 'Общение (Communication)');
  a('All the points, with details, on topic, the right length. 1–2 gaps = 5 · 3–5 = 3 · 6 or more = 1.', "Barcha bandlar, tafsilotlar bilan, mavzu bo'yicha, to'g'ri hajmda. 1–2 kamchilik = 5 · 3–5 = 3 · 6 va undan ko'p = 1.", 'Все пункты, с деталями, по теме, нужный объём. 1–2 недочёта = 5 · 3–5 = 3 · 6 и больше = 1.');
  a('A clear start, middle and end; ideas in a good order. 1–2 problems = 5 · 3–5 = 3 · 6 or more = 1.', "Aniq boshlanish, o'rta va oxir; fikrlar tartibli. 1–2 muammo = 5 · 3–5 = 3 · 6 va undan ko'p = 1.", 'Чёткое начало, середина и конец; мысли по порядку. 1–2 проблемы = 5 · 3–5 = 3 · 6 и больше = 1.');
  a('Grammar mistakes. 1–2 = 5 · 3–5 = 3 · 6 or more = 1. A 5 also needs some correct longer sentences.', "Grammatik xatolar. 1–2 = 5 · 3–5 = 3 · 6 va undan ko'p = 1. 5 uchun bir nechta to'g'ri uzunroq gaplar ham kerak.", 'Грамматические ошибки. 1–2 = 5 · 3–5 = 3 · 6 и больше = 1. Для 5 нужны и правильные длинные предложения.');
  a('Topic words, not the same words again and again. 1–2 wrong words = 5 · 3–5 = 3 · 6 or more = 1.', "Mavzuga oid so'zlar, bir xil so'zlarni takrorlamang. 1–2 noto'g'ri so'z = 5 · 3–5 = 3 · 6 va undan ko'p = 1.", 'Слова по теме, без повторов одних и тех же слов. 1–2 неверных слова = 5 · 3–5 = 3 · 6 и больше = 1.');
  a('Ideas joined with linking words, used correctly. 1–2 mistakes = 5 · 3–5 = 3 · 6 or more = 1.', "Fikrlar bog'lovchi so'zlar bilan to'g'ri bog'langan. 1–2 xato = 5 · 3–5 = 3 · 6 va undan ko'p = 1.", 'Мысли соединены словами-связками, правильно. 1–2 ошибки = 5 · 3–5 = 3 · 6 и больше = 1.');
  a('5 = correct simple sentences, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6 or more mistakes.', "5 = to'g'ri oddiy gaplar, 1–2 xato · 3 = 3–5 xato · 1 = 6 va undan ko'p xato.", '5 = правильные простые предложения, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6 и больше ошибок.');
  a('5 = enough words for the task, clear pronunciation, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6 or more mistakes.', "5 = topshiriq uchun yetarli so'zlar, aniq talaffuz, 1–2 xato · 3 = 3–5 xato · 1 = 6 va undan ko'p xato.", '5 = достаточно слов для задания, чёткое произношение, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6 и больше ошибок.');
  a('5 = understands the questions and answers them; does not need them again, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6 or more mistakes.', "5 = savollarni tushunadi va javob beradi; qayta so'ramaydi, 1–2 xato · 3 = 3–5 xato · 1 = 6 va undan ko'p xato.", '5 = понимает вопросы и отвечает; не просит повторить, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6 и больше ошибок.');
  a('5 = good control of simple sentences, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6 or more mistakes.', "5 = oddiy gaplarni yaxshi qo'llaydi, 1–2 xato · 3 = 3–5 xato · 1 = 6 va undan ko'p xato.", '5 = хорошо владеет простыми предложениями, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6 и больше ошибок.');
  a('5 = everyday words, easy to understand, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6 or more mistakes.', "5 = kundalik so'zlar, tushunish oson, 1–2 xato · 3 = 3–5 xato · 1 = 6 va undan ko'p xato.", '5 = повседневные слова, легко понять, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6 и больше ошибок.');
  a('5 = keeps a simple conversation going with very little help, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6 or more mistakes.', "5 = oddiy suhbatni deyarli yordamsiz davom ettiradi, 1–2 xato · 3 = 3–5 xato · 1 = 6 va undan ko'p xato.", '5 = поддерживает простой разговор почти без помощи, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6 и больше ошибок.');
  a('5 = simple sentences correct, and tries some longer, harder ones (if, which, have done), 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6 or more mistakes.', "5 = oddiy gaplar to'g'ri, va uzunroq, qiyinroq gaplarni ham sinab ko'radi (if, which, have done), 1–2 xato · 3 = 3–5 xato · 1 = 6 va undan ko'p xato.", '5 = простые предложения правильно, и пробует более длинные и сложные (if, which, have done), 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6 и больше ошибок.');
  a('5 = enough words to give and share opinions; clear stress and sounds, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6 or more mistakes.', "5 = fikr bildirish va almashish uchun yetarli so'zlar; aniq urg'u va tovushlar, 1–2 xato · 3 = 3–5 xato · 1 = 6 va undan ko'p xato.", '5 = достаточно слов, чтобы выражать мнение и обмениваться им; чёткое ударение и звуки, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6 и больше ошибок.');
  a('5 = starts turns, not only answers; asks the partner and agrees on an answer with little help, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6 or more mistakes.', "5 = faqat javob bermaydi, o'zi ham gap boshlaydi; sherigidan so'raydi va oz yordam bilan kelishadi, 1–2 xato · 3 = 3–5 xato · 1 = 6 va undan ko'p xato.", '5 = не только отвечает, но и начинает сам; спрашивает партнёра и договаривается с небольшой помощью, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6 и больше ошибок.');
  a('5 = correct simple sentences, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6–10 mistakes.', "5 = to'g'ri oddiy gaplar, 1–2 xato · 3 = 3–5 xato · 1 = 6–10 xato.", '5 = правильные простые предложения, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6–10 ошибок.');
  a('5 = enough words for the task, clear pronunciation, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6–10 mistakes.', "5 = topshiriq uchun yetarli so'zlar, aniq talaffuz, 1–2 xato · 3 = 3–5 xato · 1 = 6–10 xato.", '5 = достаточно слов для задания, чёткое произношение, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6–10 ошибок.');
  a('5 = understands the questions and answers them; does not need them again, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6–10 mistakes.', "5 = savollarni tushunadi va javob beradi; qayta so'ramaydi, 1–2 xato · 3 = 3–5 xato · 1 = 6–10 xato.", '5 = понимает вопросы и отвечает; не просит повторить, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6–10 ошибок.');
  a('5 = good control of simple sentences, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6–10 mistakes.', "5 = oddiy gaplarni yaxshi qo'llaydi, 1–2 xato · 3 = 3–5 xato · 1 = 6–10 xato.", '5 = хорошо владеет простыми предложениями, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6–10 ошибок.');
  a('5 = everyday words, easy to understand, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6–10 mistakes.', "5 = kundalik so'zlar, tushunish oson, 1–2 xato · 3 = 3–5 xato · 1 = 6–10 xato.", '5 = повседневные слова, легко понять, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6–10 ошибок.');
  a('5 = keeps a simple conversation going with very little help, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6–10 mistakes.', '5 = oddiy suhbatni deyarli yordamsiz davom ettiradi, 1–2 xato · 3 = 3–5 xato · 1 = 6–10 xato.', '5 = поддерживает простой разговор почти без помощи, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6–10 ошибок.');
  a('5 = simple sentences correct, and tries some longer, harder ones (if, which, have done), 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6–10 mistakes.', "5 = oddiy gaplar to'g'ri, va uzunroq, qiyinroq gaplarni ham sinab ko'radi (if, which, have done), 1–2 xato · 3 = 3–5 xato · 1 = 6–10 xato.", '5 = простые предложения правильно, и пробует более длинные и сложные (if, which, have done), 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6–10 ошибок.');
  a('5 = enough words to give and share opinions; clear stress and sounds, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6–10 mistakes.', "5 = fikr bildirish va almashish uchun yetarli so'zlar; aniq urg'u va tovushlar, 1–2 xato · 3 = 3–5 xato · 1 = 6–10 xato.", '5 = достаточно слов, чтобы выражать мнение и обмениваться им; чёткое ударение и звуки, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6–10 ошибок.');
  a('5 = starts turns, not only answers; asks the partner and agrees on an answer with little help, 1–2 mistakes · 3 = 3–5 mistakes · 1 = 6–10 mistakes.', "5 = faqat javob bermaydi, o'zi ham gap boshlaydi; sherigidan so'raydi va oz yordam bilan kelishadi, 1–2 xato · 3 = 3–5 xato · 1 = 6–10 xato.", '5 = не только отвечает, но и начинает сам; спрашивает партнёра и договаривается с небольшой помощью, 1–2 ошибки · 3 = 3–5 ошибок · 1 = 6–10 ошибок.');
  p(/^You have (\d+) words\. The task asks for (\d+)\. Finish anyway\?$/, "Sizda $1 so'z bor. Topshiriq $2 so'z talab qiladi. Baribir tugatasizmi?", 'У вас $1 слов. Задание требует $2. Всё равно завершить?');

  // ---- speaking
  p(/^Speaking (\d) · (\d+) of (\d+)$/, 'Gapirish $1 · $2/$3', 'Говорение $1 · $2 из $3');
  p(/^Speaking (\d) · (.+)$/, 'Gapirish $1 · $2', 'Говорение $1 · $2');
  a('The examiner asks you. Listen and answer out loud.', "Imtihon oluvchi so'raydi. Tinglang va ovoz chiqarib javob bering.", 'Экзаменатор спрашивает. Слушайте и отвечайте вслух.');
  a('Ask me', "Savol bering", 'Задать вопрос');
  p(/^Answer in (\d+) seconds$/, '$1 soniyada javob bering', 'Ответьте за $1 секунд');
  a('Answer now...', 'Endi javob bering...', 'Отвечайте...');
  a('Time! Next question.', 'Vaqt tugadi! Keyingi savol.', 'Время! Следующий вопрос.');
  a('Tips:', 'Maslahatlar:', 'Советы:');
  a('If you don\'t understand, say', 'Tushunmasangiz, ayting:', 'Если не поняли, скажите');
  a('Next question', 'Keyingi savol', 'Следующий вопрос');
  a('Next part', 'Keyingi qism', 'Следующая часть');
  a('Finish speaking', 'Gapirishni tugatish', 'Завершить говорение');
  a('Listen to the examiner', "Imtihon oluvchini tinglash", 'Послушать экзаменатора');
  a('Start talking', 'Gapirishni boshlash', 'Начать говорить');
  p(/^Talk for about (\d+) (minute|minutes|seconds)$/, function (m) { return 'Taxminan ' + m[1] + (m[2] === 'seconds' ? ' soniya' : ' daqiqa') + ' gapiring'; }, function (m) { return 'Говорите около ' + m[1] + (m[2] === 'seconds' ? ' секунд' : (m[1] === '1' ? ' минуты' : ' минут')); });
  p(/^Talking\.\.\. (\d+) s$/, 'Gapiryapsiz... $1 s', 'Говорите... $1 с');
  a("Time! Now answer the examiner's questions.", "Vaqt tugadi! Endi imtihon oluvchining savollariga javob bering.", 'Время! Теперь ответьте на вопросы экзаменатора.');
  a('If you stop, talk about:', "To'xtab qolsangiz, bular haqida gapiring:", 'Если остановились, расскажите о:');
  a('Useful phrases', 'Foydali iboralar', 'Полезные фразы');
  a('Then the examiner asks:', "Keyin imtihon oluvchi so'raydi:", 'Затем экзаменатор спрашивает:');
  p(/^Question (\d+)$/, '$1-savol', 'Вопрос $1');
  a('show', "ko'rsatish", 'показать');
  p(/^Answer each one in 2–3 sentences\. Give a reason:$/, 'Har biriga 2–3 gap bilan javob bering. Sabab ayting:', 'Отвечайте на каждый 2–3 предложениями. Объясните причину:');
  a('New task', 'Yangi topshiriq', 'Новое задание');
  a('New pictures', 'Yangi rasmlar', 'Новые картинки');
  a('Mark my speaking', 'Gapirishimni baholash', 'Оценить моё говорение');
  a('Mark your speaking', 'Gapirishingizni baholang', 'Оцените своё говорение');
  a('New questions', 'Yangi savollar', 'Новые вопросы');
  a("On Speaking Day the teacher gives 0–5 for each of these. Paste the AI's APP line below and the marks fill in, or choose them yourself.", "Gapirish kunida o'qituvchi har biriga 0–5 ball beradi. AI bergan APP qatorini pastga qo'ying, baholar o'zi to'ladi, yoki o'zingiz tanlang.", 'В день говорения учитель ставит 0–5 за каждый пункт. Вставьте строку APP от ИИ ниже, и оценки заполнятся, или выберите их сами.');
  a('Step 1: You ask.', "1-qadam: Siz so'raysiz.", 'Шаг 1: Вы спрашиваете.');
  a('Step 2: You answer.', '2-qadam: Siz javob berasiz.', 'Шаг 2: Вы отвечаете.');
  a('Step 2: You answer', '2-qadam: Siz javob berasiz', 'Шаг 2: Вы отвечаете');
  a('Your partner knows about', 'Sherigingiz biladi:', 'Ваш партнёр знает о');
  a('. Choose the right question. Then listen to the answer.', ". To'g'ri savolni tanlang. Keyin javobni tinglang.", '. Выберите правильный вопрос. Затем послушайте ответ.');
  a('Now your partner asks you about', "Endi sherigingiz sizdan so'raydi:", 'Теперь партнёр спрашивает вас о');
  a('. Look at your information and answer out loud.', "Ma'lumotingizga qarang va ovoz chiqarib javob bering.", '. Посмотрите на свою информацию и ответьте вслух.');
  p(/^(.+) — what do you ask\?$/, '$1 — nima deb so\'raysiz?', '$1 — что вы спросите?');
  a('Not quite. Look at the word order. Try again.', "Unchalik emas. So'z tartibiga qarang. Qayta urinib ko'ring.", 'Не совсем. Посмотрите на порядок слов. Попробуйте ещё.');
  a('Good! You asked all the questions.', "Yaxshi! Barcha savollarni berdingiz.", 'Отлично! Вы задали все вопросы.');
  p(/^First try right: (\d+) \/ (\d+)$/, "Birinchi urinishda to'g'ri: $1 / $2", 'С первой попытки: $1 / $2');
  a('Listen to the question', 'Savolni tinglash', 'Послушать вопрос');
  a('In the exam, give short answers:', 'Imtihonda qisqa javob bering:', 'На экзамене отвечайте коротко:');
  a('Then ask your partner the same questions.', "Keyin sherigingizga ham shu savollarni bering.", 'Затем задайте партнёру те же вопросы.');
  a('Record my answer', 'Javobimni yozib olish', 'Записать мой ответ');
  a('Record again', 'Qayta yozib olish', 'Записать снова');
  a('Recording…', 'Yozilmoqda…', 'Идёт запись…');
  p(/^You spoke for (\d+) seconds\. Listen to yourself\.$/, "Siz $1 soniya gapirdingiz. O'zingizni tinglang.", 'Вы говорили $1 секунд. Послушайте себя.');
  a('The microphone is blocked. You can still practise out loud.', "Mikrofon bloklangan. Baribir ovoz chiqarib mashq qilishingiz mumkin.", 'Микрофон заблокирован. Можно всё равно тренироваться вслух.');
  a('On Speaking Day the teacher gives 0–5 for each of these. Listen to your recordings first, then be honest. The exam has the same three marks for every part.', "Gapirish kunida o'qituvchi har biriga 0–5 ball qo'yadi. Avval yozuvlaringizni tinglang, keyin halol baholang. Imtihonda har bir qism uchun shu uchta baho qo'yiladi.", 'В день говорения учитель ставит 0–5 за каждый пункт. Сначала послушайте свои записи, затем оцените честно. На экзамене эти три оценки ставят за каждую часть.');
  a('How to get a 5:', '5 olish uchun:', 'Как получить 5:');
  a('See my final result', "Yakuniy natijamni ko'rish", 'Мой итоговый результат');
  a('Leave the speaking test?', 'Gapirish testidan chiqasizmi?', 'Выйти из теста по говорению?');

  // ---- AI
  a('Get it marked by AI', "AI'ga baholatish", 'Проверка через ИИ');
  a('Practise with an AI examiner (voice)', 'AI imtihon oluvchi bilan mashq (ovozli)', 'Тренировка с ИИ-экзаменатором (голос)');
  a('Tap Gemini below. It copies a prompt with the task, the exam marks and your text.', "Pastdagi Gemini'ni bosing. U topshiriq, imtihon mezonlari va matningiz bilan promptni nusxalaydi.", 'Нажмите Gemini ниже. Будет скопирован запрос с заданием, критериями и вашим текстом.');
  a('Paste it and send.', "Uni joylashtiring va yuboring.", 'Вставьте и отправьте.');
  a("Copy the AI's last line (APP W …) and paste it at the bottom of this card. Your marks and weak points fill in.", "AI javobining oxirgi qatorini (APP W …) nusxalab, shu kartaning pastiga joylashtiring. Baholar va zaif tomonlar o'zi to'ldiriladi.", 'Скопируйте последнюю строку ответа ИИ (APP W …) и вставьте внизу этой карточки. Оценки и слабые места заполнятся сами.');
  a('Tap Gemini below. It copies the examiner prompt.', "Pastdagi Gemini'ni bosing. U imtihon oluvchi promptini nusxalaydi.", 'Нажмите Gemini ниже. Будет скопирован запрос экзаменатора.');
  a('Paste it, send it, then turn on', 'Joylashtiring, yuboring, keyin yoqing:', 'Вставьте, отправьте, затем включите');
  a('voice mode', 'ovozli rejim', 'голосовой режим');
  a('Do the test out loud.', 'Testni ovoz chiqarib topshiring.', 'Пройдите тест вслух.');
  a('At the end it gives you marks and a line that starts with APP. Paste it in', "Oxirida u baholar va APP bilan boshlanadigan qator beradi. Uni shu yerga joylashtiring:", 'В конце он даст оценки и строку, которая начинается с APP. Вставьте её в');
  a('Gemini asks: Uzbek or Russian? Answer it.', "Gemini so'raydi: o'zbekchami yoki ruschami? Javob bering.", 'Gemini спросит: узбекский или русский? Ответьте.');
  a('At the end Gemini asks: Uzbek or Russian? Answer it.', "Oxirida Gemini so'raydi: o'zbekchami yoki ruschami? Javob bering.", 'В конце Gemini спросит: узбекский или русский? Ответьте.');
  a("Read your feedback. Then copy the AI's whole answer and paste it below.", "Izohni o'qing. Keyin AI javobini to'liq nusxalab, pastga joylashtiring.", 'Прочитайте отзыв. Затем скопируйте весь ответ ИИ и вставьте ниже.');
  a('Read your feedback. Then copy the whole answer and paste it in', "Izohni o'qing. Keyin javobni to'liq nusxalab, shu yerga joylashtiring:", 'Прочитайте отзыв. Затем скопируйте весь ответ и вставьте в');
  a('Tap Gemini: it copies the prompt and opens Gemini.', "Gemini'ni bosing: prompt nusxalanadi va Gemini ochiladi.", 'Нажмите Gemini: запрос скопируется и откроется Gemini.');
  a('your choice', 'tanlovingiz', 'ваш выбор');
  a('See the prompt', "Promptni ko'rish", 'Показать запрос');
  a('Copy only', 'Faqat nusxalash', 'Только скопировать');
  a('Copied ✓ Now paste it into your AI', "Nusxalandi ✓ Endi AI'ga joylashtiring", 'Скопировано ✓ Теперь вставьте в ИИ');
  a('Copied ✓', 'Nusxalandi ✓', 'Скопировано ✓');
  a("Got the AI's answer? Paste its last line (it starts with APP) to fill in your marks and weak points:", "AI javob berdimi? Uning oxirgi qatorini (APP bilan boshlanadi) joylashtiring – baholar va zaif tomonlar to'ldiriladi:", 'Получили ответ ИИ? Вставьте его последнюю строку (начинается с APP), чтобы заполнить оценки и слабые места:');
  a('Practised with an AI examiner?', 'AI imtihon oluvchi bilan mashq qildingizmi?', 'Тренировались с ИИ-экзаменатором?');
  a('Marks filled in', "Baholar to'ldirildi", 'Оценки заполнены');
  a('Check them below, then save.', "Pastda tekshiring, keyin saqlang.", 'Проверьте ниже и сохраните.');
  p(/^Marks filled in\. Weak points saved: (.*)\.$/, "Baholar to'ldirildi. Zaif tomonlar saqlandi: $1.", 'Оценки заполнены. Слабые места сохранены: $1.');
  p(/^In (.+), press and hold the message box, then$/, "$1'da xabar maydonini bosib turing, keyin", 'В $1 нажмите и удерживайте поле сообщения, затем');
  a('Paste', 'Joylashtirish (Paste)', 'Вставить');
  a(' and send.', ' ni bosing va yuboring.', ' и отправьте.');
  a(', send it and turn on voice mode.', ', yuboring va ovozli rejimni yoqing.', ', отправьте и включите голосовой режим.');

  // ---- unit tests, ready, weak points
  p(/^Unit (\d+) grammar: (.*)$/, 'Unit $1 grammatika: $2', 'Unit $1, грамматика: $2');
  p(/^Unit (\d+) words: (.*)$/, "Unit $1 so'zlar: $2", 'Unit $1, слова: $2');
  p(/^Words from Units (\d+)–(\d+)$/, "Unit $1–$2 so'zlari", 'Слова из Unit $1–$2');
  a('Grammar:', 'Grammatika:', 'Грамматика:');
  a('Am I ready?', 'Tayyormanmi?', 'Готов ли я?');
  a('Ready ✓', 'Tayyor ✓', 'Готов ✓');
  a('Almost', 'Deyarli', 'Почти');
  a('You are ready. Keep doing one mock a week and revise your weak points.', "Siz tayyorsiz. Haftada bitta sinov qiling va zaif tomonlaringizni takrorlang.", 'Вы готовы. Делайте один пробный экзамен в неделю и повторяйте слабые места.');
  a('You are close. Fix the red lines below.', "Yaqinsiz. Pastdagi qizil qatorlarni tuzating.", 'Вы близко. Исправьте красные пункты ниже.');
  a('Not ready yet. Start with the unit tests, then do a full mock.', "Hali tayyor emas. Unit testlaridan boshlang, keyin to'liq sinov qiling.", 'Пока не готовы. Начните с тестов по юнитам, затем сделайте полный пробный экзамен.');
  p(/^(\d) of (\d) checks passed$/, "$2 tekshiruvdan $1 tasi o'tdi", 'Пройдено проверок: $1 из $2');
  a('Full mock exams', "To'liq sinov imtihonlari", 'Полные пробные экзамены');
  a('Mock score', 'Sinov bali', 'Балл пробного');
  p(/^All (\d) parts$/, 'Barcha $1 qism', 'Все $1 части');
  a('Weak points', 'Zaif tomonlar', 'Слабые места');
  p(/^· (\d+) of (\d+) done( · (\d+) below (\d+)%)?$/, function (m) { return '· ' + m[2] + ' tadan ' + m[1] + ' tasi bajarildi' + (m[3] ? ' · ' + m[4] + ' tasi ' + m[5] + '% dan past' : ''); }, function (m) { return '· сделано ' + m[1] + ' из ' + m[2] + (m[3] ? ' · ' + m[4] + ' ниже ' + m[5] + '%' : ''); });
  p(/^· (\d+) done with speaking( \((\d+) without speaking\))?$/, function (m) { return '· gapirish bilan ' + m[1] + ' ta' + (m[2] ? ' (' + m[3] + ' tasi gapirishsiz)' : ''); }, function (m) { return '· с говорением: ' + m[1] + (m[2] ? ' (' + m[3] + ' без говорения)' : ''); });
  a('· no full mock yet', "· hali to'liq sinov yo'q", '· полного пробного ещё нет');
  p(/^· last (\d): (\d+)% on average$/, "· oxirgi $1 ta: o'rtacha $2%", '· последние $1: в среднем $2%');
  p(/^· (\d+) topics? below (\d+)%$/, '· $1 ta mavzu $2% dan past', '· тем ниже $2%: $1');
  p(/^Do every unit test\. Pass at least (\d+) of them\.$/, "Har bir Unit testini bajaring. Kamida $1 tasidan o'ting.", 'Пройдите все тесты по юнитам. Сдайте хотя бы $1.');
  a('Do at least 2 full mocks, Day 2 speaking too.', "Kamida 2 ta to'liq sinov qiling, 2-kun gapirish bilan.", 'Сделайте минимум 2 полных пробных экзамена, включая говорение (день 2).');
  p(/^Get (\d+)% or more in your last 2 full mocks\. The real exam feels harder, so you need a safety margin\.$/, "Oxirgi 2 ta to'liq sinovda $1% yoki undan ko'p oling. Haqiqiy imtihon qiyinroq tuyuladi, shuning uchun zaxira kerak.", 'Наберите $1% или больше в последних 2 полных пробных. Настоящий экзамен кажется сложнее, нужен запас.');
  p(/^Every part needs (\d+)% or more\. One weak part can pull you down\.$/, "Har bir qism $1% yoki undan ko'p bo'lishi kerak. Bitta zaif qism sizni pastga tortadi.", 'Каждая часть должна быть $1% или больше. Одна слабая часть может подвести.');
  p(/^Practise your weak points until (\d) or fewer are left\.$/, "Zaif tomonlaringizni $1 ta yoki undan kam qolguncha mashq qiling.", 'Тренируйте слабые места, пока их не останется $1 или меньше.');
  p(/^Your 4 parts \(last (\d) mocks?\)$/, '4 qismingiz (oxirgi $1 ta sinov)', 'Ваши 4 части (последние пробные: $1)');
  a('Unit tests to do next', 'Keyingi Unit testlari', 'Следующие тесты по юнитам');
  a('Do a mock exam', 'Sinov imtihonini topshirish', 'Пройти пробный экзамен');
  a('Practise my weak points', 'Zaif tomonlarimni mashq qilish', 'Тренировать слабые места');
  a('No answers yet. Do a unit test, a mock exam or practise a part first.', "Hali javob yo'q. Avval Unit testi, sinov imtihoni yoki bitta qismni bajaring.", 'Ответов пока нет. Сначала сделайте тест по юниту, пробный экзамен или одну часть.');
  a('Revise first', 'Avval takrorlang', 'Повторите в первую очередь');
  a('Words:', "So'zlar:", 'Слова:');
  a('Exam skills:', "Imtihon ko'nikmalari:", 'Навыки экзамена:');
  a('Writing / speaking:', 'Yozish / gapirish:', 'Письмо / говорение:');
  a('Units to revise in your book:', 'Kitobingizda takrorlash kerak bo\'lgan Unitlar:', 'Юниты для повторения в книге:');
  a('The AI said: revise', 'AI aytdi: takrorlang', 'ИИ советует повторить');
  a('Exam skills (listening and reading)', "Imtihon ko'nikmalari (tinglash va o'qish)", 'Навыки экзамена (аудирование и чтение)');
  a('Writing and speaking marks', 'Yozish va gapirish baholari', 'Оценки за письмо и говорение');
  a('Weakest first. The line is the pass mark.', "Eng zaifi birinchi. Chiziq – o'tish bali.", 'Самые слабые сначала. Черта — проходной балл.');
  a('Recent practice', "So'nggi mashqlar", 'Последние тренировки');
  a('Clear my results', "Natijalarimni o'chirish", 'Удалить мои результаты');
  a('Clear all your results on this phone?', "Shu telefondagi barcha natijalar o'chirilsinmi?", 'Удалить все результаты на этом телефоне?');
  p(/^Writing: (Task|Organisation|Grammar|Vocabulary|Linking words)$/, function (m) { return 'Yozish: ' + { Task: 'Topshiriq', Organisation: 'Tuzilish', Grammar: 'Grammatika', Vocabulary: "So'z boyligi", 'Linking words': "Bog'lovchi so'zlar" }[m[1]]; }, function (m) { return 'Письмо: ' + { Task: 'Задание', Organisation: 'Структура', Grammar: 'Грамматика', Vocabulary: 'Лексика', 'Linking words': 'Слова-связки' }[m[1]]; });
  p(/^Speaking: (Grammar|Vocabulary and pronunciation|Communication)$/, function (m) { return 'Gapirish: ' + { Grammar: 'Grammatika', 'Vocabulary and pronunciation': "So'z boyligi va talaffuz", Communication: 'Muloqot' }[m[1]]; }, function (m) { return 'Говорение: ' + { Grammar: 'Грамматика', 'Vocabulary and pronunciation': 'Лексика и произношение', Communication: 'Общение' }[m[1]]; });
  a('Writing (your mark)', "Yozish (o'z bahoingiz)", 'Письмо (ваша оценка)');
  a('Speaking (your mark)', "Gapirish (o'z bahoingiz)", 'Говорение (ваша оценка)');
  p(/^Unit (\d+) · (.+)$/, 'Unit $1 · $2', 'Unit $1 · $2');
  a('Real exam audio', 'Haqiqiy imtihon audiosi', 'Настоящее аудио экзамена');
  a('Real exam audio', 'Haqiqiy imtihon audiosi', 'Настоящее аудио экзамена');
  a('Real recorded audio, like the exam. It plays straight through and every recording is said twice.', "Imtihondagidek haqiqiy yozuv. U to'xtovsiz o'ynaydi va har bir yozuv ikki marta aytiladi.", 'Настоящая запись, как на экзамене. Она идёт без остановки, каждая запись звучит дважды.');
  a("Press play once and don't stop it, like in the exam.", "Bir marta boshlang va to'xtatmang, imtihondagidek.", 'Нажмите play один раз и не останавливайте, как на экзамене.');
  p(/^Sample test, (\d+) questions$/, 'Namuna test, $1 ta savol', 'Пример теста, $1 вопросов');

  // ---- engine
  function seg(s) {
    if (D[s]) return D[s][I];
    for (var i = 0; i < P.length; i++) {
      var m = P[i][0].exec(s);
      if (m) { var t = P[i][1 + I]; return typeof t === 'function' ? t(m) : t.replace(/\$(\d)/g, function (_, k) { return m[k] || ''; }); }
    }
    return null;
  }

  // ---- practice part names
  a('Choose the best answer', 'Eng yaxshi javobni tanlang', 'Выберите лучший ответ');
  a('Choose the correct word', "To'g'ri so'zni tanlang", 'Выберите правильное слово');
  a('Choose the picture', 'Rasmni tanlang', 'Выберите картинку');
  a('Choose the word', "So'zni tanlang", 'Выберите слово');
  a('Fill in the gaps', "Bo'sh joylarni to'ldiring", 'Заполните пропуски');
  a('Long dialogue', 'Uzun suhbat', 'Длинный диалог');
  a('Match the people', 'Odamlarni moslang', 'Соотнесите людей');
  a('Missing sentences', 'Tushib qolgan gaplar', 'Пропущенные предложения');
  a('Multiple choice', 'Variant tanlash', 'Выбор ответа');
  a('One word from the text', "Matndan bitta so'z", 'Одно слово из текста');
  a('Picture questions', "Rasmli savollar", 'Вопросы с картинками');
  a('Read and choose', "O'qing va tanlang", 'Прочитайте и выберите');
  a('Short dialogues', 'Qisqa suhbatlar', 'Короткие диалоги');
  a('Signs and messages', "Belgilar va xabarlar", 'Таблички и сообщения');
  a('True / False / Not given', "To'g'ri / Noto'g'ri / Berilmagan", 'Верно / Неверно / Не сказано');
  a('True or False', "To'g'ri yoki noto'g'ri", 'Верно или неверно');
  a('Where are they?', 'Ular qayerda?', 'Где они?');
  a('Which person?', 'Qaysi odam?', 'Какой человек?');
  a('Words from the box', "Qutidagi so'zlar", 'Слова из рамки');
  a('Write words or numbers', "So'z yoki raqam yozing", 'Напишите слова или числа');
  a('answers', 'javoblar', 'ответы');
  // ---- exam skills (weak points)
  a('Reading and listening for detail', "Tafsilotlarni o'qib / tinglab tushunish", 'Понимание деталей в чтении и аудировании');
  a('Main idea', 'Asosiy fikr', 'Основная мысль');
  a('Main idea and best title', 'Asosiy fikr va eng yaxshi sarlavha', 'Основная мысль и лучший заголовок');
  a('Main idea, purpose and text links', "Asosiy fikr, maqsad va matndagi bog'lanishlar", 'Основная мысль, цель и связи в тексте');
  a('Times, prices, numbers you hear', 'Eshitilgan vaqt, narx va raqamlar', 'Время, цены и числа на слух');
  a('Spelling and numbers you hear', 'Eshitilgan harflar va raqamlar', 'Буквы и числа на слух');
  a('Signs, notes and messages', "Belgilar, eslatmalar va xabarlar", 'Таблички, записки и сообщения');
  a('Words in a story', "Hikoyadagi so'zlar", 'Слова в рассказе');
  a('Everyday replies', 'Kundalik javoblar', 'Повседневные ответы');
  a('Places in town', 'Shahardagi joylar', 'Места в городе');
  a('Food and drink', 'Ovqat va ichimliklar', 'Еда и напитки');
  a('Time, days, numbers', 'Vaqt, kunlar, raqamlar', 'Время, дни, числа');
  a('Words and collocations', "So'zlar va so'z birikmalari", 'Слова и словосочетания');
  a('Collocations and word choice', "So'z birikmalari va so'z tanlash", 'Словосочетания и выбор слова');
  a('Words (jobs, clothes, food, school, family)', "So'zlar (kasblar, kiyim, ovqat, maktab, oila)", 'Слова (профессии, одежда, еда, школа, семья)');
  // phrases inside longer texts (tag lists)
  var G = [
    [/Unit (\d+) grammar: /g, 'Unit $1 grammatika: ', 'Unit $1, грамматика: '],
    [/Unit (\d+) words: /g, "Unit $1 so'zlar: ", 'Unit $1, слова: '],
    [/Words from Units (\d+)–(\d+)/g, "Unit $1–$2 so'zlari", 'Слова из Unit $1–$2'],
    [/Words · Units (\d+)–(\d+)/g, "So'zlar · Unit $1–$2", 'Слова · Unit $1–$2']
  ];
  function glob(s) { var o = s; G.forEach(function (r) { o = o.replace(r[0], r[I + 1]); }); return o === s ? null : o; }
  function tr0(s) {
    var t = seg(s); if (t != null) return t;
    if (s.indexOf(' · ') > 0) {
      var any = false, out = s.split(' · ').map(function (x) { var y = seg(x); if (y != null) { any = true; return y; } return x; });
      if (any) return out.join(' · ');
    }
    return null;
  }
  function tr(s) { var t = tr0(s), g = glob(t == null ? s : t); return g != null ? g : t; }
  window.trUI = function (s) { var t = tr(s); return t == null ? s : t; };
  var SKIP = '.q,.text,.script,.sign,.opts,.phr,.scene,textarea,.aip,.letters,.abcd,.noi18n,script,style';
  function node(n) {
    var v = n.nodeValue, s = v.trim(); if (!s || !/[A-Za-z]/.test(s)) return;
    var pe = n.parentElement; if (pe && pe.closest(SKIP)) return;
    var t = tr(s); if (t != null && t !== s) n.nodeValue = v.replace(s, t);
  }
  function walk(n) {
    if (n.nodeType === 3) return node(n);
    if (n.nodeType !== 1 || (n.matches && n.matches(SKIP))) return;
    if (n.placeholder) { var t = tr(n.placeholder); if (t != null) n.placeholder = t; }
    for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  window.i18nApply = walk;
  var busy = false;
  var mo = new MutationObserver(function (ms) {
    if (busy) return; busy = true;
    ms.forEach(function (m) { if (m.type === 'characterData') node(m.target); else m.addedNodes.forEach(walk); });
    mo.takeRecords(); busy = false;
  });
  function start() { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); walk(document.body); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  // confirm() and alert() texts
  var oc = window.confirm, oa = window.alert;
  window.confirm = function (s) { return oc.call(window, window.trUI(String(s))); };
  window.alert = function (s) { return oa.call(window, window.trUI(String(s))); };
})();
