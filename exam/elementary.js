// Elementary final exam practice. Original questions in the exam format.
// Format: Listening 20 (T/F 5, short dialogues 5, pictures 5, long dialogue 5), Reading 15 (3 people 5, text 5, cloze 5),
// Writing 60 words / 4 points, Speaking (A2 Key style).
window.LEVEL = {
  id: "elementary",
  name: "Elementary",
  pass: 65,
  time: { listening: 25, reading: 30, writing: 25 },
  writingWords: 60,
  writingLink: "and, but, because, so, then, when",
  tags: {
    "frequency": "always / usually / never",
    "present": "Present simple or continuous",
    "was were": "was / were",
    "past simple": "Past simple (regular and irregular)",
    "past questions": "Past simple questions and negatives",
    "past continuous": "Past continuous, when / while",
    "like ing": "like / love / hate + -ing",
    "dates": "Dates, in / on / at",
    "some any": "some / any / a lot of / a few / a bit of",
    "someone": "someone / anything / everything / nothing",
    "possessive": "mine / yours / his / hers",
    "made of": "Materials, made of",
    "comparatives": "Comparatives and as … as",
    "superlatives": "Superlatives",
    "should": "should / shouldn't",
    "going to": "be going to",
    "suggestions": "Let's / Shall we / Why don't we",
    "have to": "have to / don't have to",
    "degree": "very / quite / really / a bit",
    "linkers": "because / so / when / as",
    "vocab": "Words (jobs, clothes, food, school, family)",
    "detail": "Reading and listening for detail",
    "gist": "Main idea",
    "numbers": "Times, prices, numbers you hear"
  },

  listening: {
    // Section 1: one speaker, True / False
    s1: [
      { title: "Maya's week", intro: "Listen to Maya talking about her week.", dlg: [
          ["A","Hi, I'm Maya. I'm fifteen and I live in a small flat in the city centre with my mum and my brother."],
          ["A","I usually get up at half past six, because school starts at eight. I always walk to school. It only takes ten minutes."],
          ["A","After school I go to a dance class on Mondays and Wednesdays. I love dancing, but I hate running."],
          ["A","This week is different. My cousin is staying with us, so I'm sleeping on the sofa! We're going to the cinema on Friday."]],
        qs: [["Maya lives in a house in the city centre.", false, "detail"], ["She usually gets up at 6.30.", true, "numbers"], ["She goes to school by bus.", false, "detail"], ["She goes to dance classes twice a week.", true, "frequency"], ["This week Maya is sleeping in her bedroom.", false, "present"]] },
      { title: "A trip to the mountains", intro: "Listen to Tom talking about his holiday.", dlg: [
          ["A","Last summer I went to the mountains with my dad and my uncle. We stayed in a small hotel near a lake."],
          ["A","The weather was great on the first day, so we climbed to the top of a mountain. It took five hours!"],
          ["A","On the second day it rained all day. We didn't go out. We played cards and watched films in the hotel."],
          ["A","On the last day I went fishing with my uncle. I didn't catch anything, but he caught three fish. We cooked them for dinner."]],
        qs: [["Tom went on holiday with his mum.", false, "detail"], ["They stayed in a hotel near a lake.", true, "detail"], ["It was sunny on the second day.", false, "was were"], ["Tom caught three fish.", false, "past simple"], ["They ate the fish for dinner.", true, "detail"]] },
      { title: "My new job", intro: "Listen to Sara talking about her job.", dlg: [
          ["A","I'm a nurse and I work at the city hospital. I started this job in March."],
          ["A","I work four days a week, from Monday to Thursday. I don't have to work at the weekend, which is great."],
          ["A","The hours are long. I start at seven in the morning and I finish at seven in the evening."],
          ["A","I really like my job because I help people every day. The only problem is the food in the hospital café. It's quite expensive and not very good!"]],
        qs: [["Sara works at a school.", false, "vocab"], ["She started the job in March.", true, "dates"], ["She has to work on Saturdays.", false, "have to"], ["She works twelve hours a day.", true, "numbers"], ["She thinks the café food is cheap.", false, "detail"]] }
    ],
    // Section 2: five short dialogues, one question each
    s2: [
      { q: "What time does the film start?", dlg: [["A","Let's go to the cinema tonight. The film starts at seven."],["B","Seven? I finish work at seven. Is there a later one?"],["A","Yes, there's one at half past eight."],["B","Great, let's go to that one."]], opts: ["at 7.00","at 8.00","at 8.30"], a: 2, tag: "numbers" },
      { q: "What did the boy do at the weekend?", dlg: [["A","Did you go to the beach at the weekend?"],["B","No, it was too cold. I stayed at home and played computer games."],["A","All weekend?"],["B","Well, on Sunday I visited my grandma too."]], opts: ["He went to the beach.","He visited his friends.","He played computer games."], a: 2, tag: "past simple" },
      { q: "How much does the woman pay?", dlg: [["A","How much are these sunglasses?"],["B","They're twenty pounds, but today there's a sale, so they're fifteen."],["A","Great. I'll take them."]], opts: ["£15","£20","£50"], a: 0, tag: "numbers" },
      { q: "What is the man's job?", dlg: [["A","So, what do you do?"],["B","I work in a restaurant."],["A","Oh, are you a waiter?"],["B","No, I'm in the kitchen. I make all the food."]], opts: ["a waiter","a cook","a shop assistant"], a: 1, tag: "vocab" },
      { q: "Where are they going to meet?", dlg: [["A","Shall we meet at the café?"],["B","It's closed on Sundays. Why don't we meet outside the library?"],["A","OK. The library at ten."]], opts: ["at the café","at the library","at the station"], a: 1, tag: "suggestions" },
      { q: "What is the weather going to be like tomorrow?", dlg: [["A","Is it going to rain again tomorrow?"],["B","No, the man on TV said it's going to be sunny, but quite windy."],["A","Good. We can go to the park then."]], opts: ["rainy","sunny and windy","snowy"], a: 1, tag: "going to" },
      { q: "Whose bag is it?", dlg: [["A","Is this bag yours, Kate?"],["B","No, mine is black. I think it's Jack's."],["A","Jack's bag is blue. This one is red."],["B","Oh, then it's Lucy's. She has a red bag."]], opts: ["Kate's","Jack's","Lucy's"], a: 2, tag: "possessive" },
      { q: "What was the girl doing when the phone rang?", dlg: [["A","I called you at eight last night. Where were you?"],["B","I was at home, but I was having a shower, so I didn't hear the phone."],["A","Oh, OK."]], opts: ["She was having a shower.","She was watching TV.","She was having dinner."], a: 0, tag: "past continuous" },
      { q: "What should the boy do?", dlg: [["A","I've got a really bad headache."],["B","You shouldn't look at your phone all day. You should go to bed early tonight."],["A","Yes, you're right."]], opts: ["play on his phone","go to bed early","go to the doctor"], a: 1, tag: "should" },
      { q: "Which is the biggest room in Emma's house?", dlg: [["A","Is your bedroom big, Emma?"],["B","It's bigger than my brother's, but the kitchen is the biggest room in our house. We eat there too."]], opts: ["Emma's bedroom","her brother's bedroom","the kitchen"], a: 2, tag: "superlatives" },
      { q: "What does the boy have to do at home?", dlg: [["A","Do you have to help at home?"],["B","Yes. I don't have to cook, but I have to wash the dishes every evening."],["A","Every evening? Poor you!"]], opts: ["cook dinner","wash the dishes","clean his room"], a: 1, tag: "have to" },
      { q: "When is Daniel's birthday?", dlg: [["A","When's your birthday, Daniel?"],["B","It's in May. On the twenty-first."],["A","Oh, mine is in May too, on the twelfth!"]], opts: ["12th May","21st May","21st March"], a: 1, tag: "dates" }
    ],
    // Section 3: choose the correct picture
    s3: [
      { q: "What did Lily buy?", dlg: [["A","Did you buy a new dress for the party, Lily?"],["B","No, the dresses were too expensive. I bought a skirt and I'm going to wear my old jacket."]], opts: ["👗 dress","skirt","🧥 jacket"], a: 1, tag: "vocab" },
      { q: "How does Mark go to work?", dlg: [["A","Do you drive to work, Mark?"],["B","No, I haven't got a car. I sometimes go by bus, but I usually ride my bike. It's quicker."]], opts: ["🚗 car","🚌 bus","🚲 bike"], a: 2, tag: "frequency" },
      { q: "What is the cup made of?", dlg: [["A","What a beautiful cup! Is it glass?"],["B","No, it's made of wood. My grandfather made it."]], opts: ["🥛 glass","🪵 wood","🥄 metal"], a: 1, tag: "made of" },
      { q: "What's the weather like now?", dlg: [["A","Is it still raining?"],["B","No, it stopped an hour ago. Now it's sunny, but it's still cold."]], opts: ["🌧️ rain","☀️ sun","❄️ snow"], a: 1, tag: "detail" },
      { q: "What is Ben's sister going to be?", dlg: [["A","What does your sister want to be, Ben?"],["B","She loves animals, so she's going to be a vet. My brother wants to be a pilot."]], opts: ["👩‍✈️ pilot","🐶 vet","👩‍🍳 cook"], a: 1, tag: "going to" },
      { q: "What did they eat at the street market?", dlg: [["A","Did you have pizza at the market?"],["B","No, there wasn't any pizza. We had noodles. They were really spicy!"]], opts: ["🍕 pizza","🍜 noodles","🍔 burger"], a: 1, tag: "past simple" },
      { q: "Which one is Anna's brother?", dlg: [["A","Which one is your brother, Anna? The tall boy with glasses?"],["B","No, that's his friend. My brother is quite short and he's got curly hair."]], opts: ["👓 tall, glasses","🧒 short, curly hair","👱 tall, straight hair"], a: 1, tag: "vocab" },
      { q: "What time does the shop close today?", dlg: [["A","Is the shop open until nine?"],["B","Usually, yes. But today is Sunday, so it closes at five."]], opts: ["🕔 5.00","🕘 9.00","🕖 7.00"], a: 0, tag: "numbers" },
      { q: "What does Jack like doing at the weekend?", dlg: [["A","Do you like playing football at the weekend, Jack?"],["B","Not really. I love swimming. I go to the pool every Saturday."]], opts: ["⚽ football","🏊 swimming","🎾 tennis"], a: 1, tag: "like ing" },
      { q: "Where was the cat?", dlg: [["A","I couldn't find the cat anywhere this morning!"],["B","Where was she?"],["A","She was sleeping in the cupboard, on my jumpers!"]], opts: ["🛋️ sofa","🗄️ cupboard","🛏️ bed"], a: 1, tag: "was were" },
      { q: "What is Ella's favourite subject?", dlg: [["A","Do you like science, Ella?"],["B","It's OK, but I prefer art. Art is my favourite. I'm not very good at maths."]], opts: ["🔬 science","🎨 art","➗ maths"], a: 1, tag: "vocab" },
      { q: "What should Sam take?", dlg: [["A","It's going to be very hot at the beach tomorrow."],["B","Then you should take a hat and lots of water, Sam. You don't need your jacket."]], opts: ["🧥 jacket","🧢 hat","☂️ umbrella"], a: 1, tag: "should" }
    ],
    // Section 4: one long dialogue, five questions
    s4: [
      { title: "Planning a weekend", intro: "Listen to Amy and Leo talking about the weekend.", dlg: [
          ["A","Leo, what are you doing on Saturday?"],["B","Nothing much. Why?"],
          ["A","There's a music festival in the park. Shall we go?"],["B","Sounds fun! How much are the tickets?"],
          ["A","They're twelve pounds for students. Adults pay twenty."],["B","That's OK. What time does it start?"],
          ["A","At two o'clock, but I want to get there at one, because it gets really busy."],["B","Fine. How are we going to get there? By bus?"],
          ["A","The bus is always full on Saturdays. Let's walk. It's only twenty minutes from my house."],
          ["B","OK. Should I bring some food?"],["A","No, there are lots of food stalls. Just bring some water and a jacket. It's going to be cold in the evening."]],
        qs: [
          { q: "Where is the festival?", opts: ["in the park","at the school","in the city centre"], a: 0, tag: "detail" },
          { q: "How much is a student ticket?", opts: ["£2","£12","£20"], a: 1, tag: "numbers" },
          { q: "What time does Amy want to arrive?", opts: ["at 1.00","at 2.00","at 12.00"], a: 0, tag: "numbers" },
          { q: "How are they going to get there?", opts: ["by bus","by car","on foot"], a: 2, tag: "going to" },
          { q: "What should Leo bring?", opts: ["some food","water and a jacket","some money for the bus"], a: 1, tag: "should" }] },
      { title: "A new job", intro: "Listen to Max talking to his friend Nina about his new job.", dlg: [
          ["A","Hi Max! How's the new job?"],["B","Hi Nina! It's great. I'm working in a sports shop in the shopping centre."],
          ["A","Do you work every day?"],["B","No, only on Fridays and Saturdays. I'm still at college from Monday to Thursday."],
          ["A","What do you have to do?"],["B","I help customers and I put new things on the shelves. I don't have to use the cash machine yet."],
          ["A","Is your boss nice?"],["B","She's quite strict, but she's fair. The other workers are really friendly."],
          ["A","And what was your first day like?"],["B","Terrible! I was carrying a big box of footballs when I fell over. All the balls went everywhere!"]],
        qs: [
          { q: "Where does Max work?", opts: ["in a clothes shop","in a sports shop","in a café"], a: 1, tag: "detail" },
          { q: "When does Max work?", opts: ["Monday to Thursday","every day","Friday and Saturday"], a: 2, tag: "detail" },
          { q: "What doesn't Max have to do?", opts: ["help customers","use the cash machine","put things on the shelves"], a: 1, tag: "have to" },
          { q: "What is Max's boss like?", opts: ["strict but fair","very friendly","lazy"], a: 0, tag: "vocab" },
          { q: "What happened on his first day?", opts: ["He was late.","He broke the cash machine.","He fell over with a box."], a: 2, tag: "past continuous" }] },
      { title: "A birthday present", intro: "Listen to Kate and her dad talking about a present for Kate's mum.", dlg: [
          ["A","Dad, it's Mum's birthday on Friday. What are we going to buy her?"],["B","Good question. What about some flowers?"],
          ["A","We always buy flowers! Let's get something different."],["B","OK. Why don't we buy her a book? She loves reading."],
          ["A","She's got too many books. I know! She wants a new bag. Her old one is broken."],["B","Good idea. Leather or cotton?"],
          ["A","Leather is better, but it's more expensive. Maybe forty pounds."],["B","That's fine. And let's make a cake too."],
          ["A","Yes! A chocolate cake. I can make it on Thursday evening after school."]],
        qs: [
          { q: "When is Mum's birthday?", opts: ["on Thursday","on Friday","on Saturday"], a: 1, tag: "dates" },
          { q: "Why doesn't Kate want to buy flowers?", opts: ["They are expensive.","Mum doesn't like them.","They buy them every year."], a: 2, tag: "detail" },
          { q: "What present are they going to buy?", opts: ["a bag","a book","a necklace"], a: 0, tag: "going to" },
          { q: "What is the bag going to be made of?", opts: ["cotton","leather","plastic"], a: 1, tag: "made of" },
          { q: "When is Kate going to make the cake?", opts: ["on Friday morning","on Thursday evening","on Wednesday"], a: 1, tag: "numbers" }] }
    ]
  },

  reading: {
    // Part 1: three people, "Which person ...?"
    p1: [
      { title: "My free time", names: ["Emma","Jayden","Pamela"], text: [
          ["Emma","I'm a student, so I don't have a lot of free time. When I'm free, I love reading. I usually read on the bus to college. I also go running three times a week with my sister. I hate watching TV. I think it's boring."],
          ["Jayden","I work in a bank from Monday to Friday, so I'm always tired in the evenings. At the weekend I play the guitar in a band with my friends. We sometimes play at weddings and parties. I'm not very good at sport, but I love watching football on TV."],
          ["Pamela","I'm retired, so I have lots of free time! I go to the swimming pool every morning. In the afternoons I look after my grandchildren. They are five and seven. I'm learning Spanish too, because I'm going to visit Spain next summer."]],
        qs: [
          { q: "Which person has a job?", a: 1, tag: "detail" },
          { q: "Which person does sport every day?", a: 2, tag: "frequency" },
          { q: "Which person doesn't like TV?", a: 0, tag: "like ing" },
          { q: "Which person has a plan for a trip?", a: 2, tag: "going to" },
          { q: "Which person sometimes plays at parties?", a: 1, tag: "detail" }] },
      { title: "My best holiday", names: ["Ryan","Olivia","Sam"], text: [
          ["Ryan","My best holiday was in Italy two years ago. I went with my parents and my little sister. We stayed in a hotel next to the sea. The food was amazing, especially the pizza! The only problem was the weather. It was too hot for me."],
          ["Olivia","Last winter I went skiing in the mountains with my school. It was my first time on skis and I fell over a lot! We stayed in a small wooden house. Every evening we played games and drank hot chocolate. I want to go again next year."],
          ["Sam","My best holiday was at home! Last summer my family didn't have much money, so we stayed in our town. We went to the museum, had picnics in the park and went to the cinema. It was cheap and we had a lot of fun together."]],
        qs: [
          { q: "Which person didn't travel?", a: 2, tag: "detail" },
          { q: "Which person went on holiday with classmates?", a: 1, tag: "detail" },
          { q: "Which person didn't like the weather?", a: 0, tag: "detail" },
          { q: "Which person tried a new sport?", a: 1, tag: "detail" },
          { q: "Which person talks about a holiday that wasn't expensive?", a: 2, tag: "gist" }] },
      { title: "My job", names: ["Lucas","Mia","Daniel"], text: [
          ["Lucas","I'm a chef in a busy restaurant. I start work at two in the afternoon and finish at midnight. I have to stand all day, so my feet hurt! But I love making food for people. I don't have to work on Mondays."],
          ["Mia","I'm a teacher at a primary school. My students are eight years old. I start at eight in the morning and I finish at four, but I often mark homework in the evening. The best thing is the long summer holiday."],
          ["Daniel","I'm a taxi driver. I work at night, from ten in the evening to six in the morning. I meet lots of interesting people. I sometimes drive people to the airport. It's quiet at night, so I listen to music a lot."]],
        qs: [
          { q: "Which person works with children?", a: 1, tag: "vocab" },
          { q: "Which person works the latest at night?", a: 2, tag: "detail" },
          { q: "Which person has a day off every week?", a: 0, tag: "have to" },
          { q: "Which person works at home after work?", a: 1, tag: "detail" },
          { q: "Which person says the job is bad for part of the body?", a: 0, tag: "detail" }] }
    ],
    // Part 2: text + multiple choice
    p2: [
      { title: "The girl who saved the beach", text: [["","Last year, twelve-year-old Lena Park was walking on the beach near her home when she saw lots of plastic bottles and bags in the sand. \"I was really angry,\" she says. \"The beach was beautiful when I was little.\""],["","The next weekend, Lena asked five friends to help her. They cleaned the beach for three hours and collected twenty bags of rubbish. Lena put photos of the clean beach online, and soon many more people wanted to help."],["","Now, on the first Saturday of every month, about a hundred people come to clean the beach. The town also put new rubbish bins next to the sea. \"It's not perfect yet,\" says Lena, \"but it's much cleaner than before.\""]],
        qs: [
          { q: "What was Lena doing when she saw the rubbish?", opts: ["swimming in the sea","walking on the beach","taking photos"], a: 1, tag: "past continuous" },
          { q: "How did Lena feel?", opts: ["angry","bored","happy"], a: 0, tag: "detail" },
          { q: "How many bags of rubbish did they collect the first time?", opts: ["five","twenty","a hundred"], a: 1, tag: "detail" },
          { q: "How often do people clean the beach now?", opts: ["every Saturday","once a month","once a year"], a: 1, tag: "frequency" },
          { q: "What does Lena think about the beach now?", opts: ["It is perfect.","It is dirtier than before.","It is better, but not perfect."], a: 2, tag: "gist" }] },
      { title: "A day in the life of a zookeeper", text: [["","Carlos Ruiz works at City Zoo. He looks after the elephants and the giraffes. He usually gets up at five o'clock, because the animals have breakfast at six!"],["","\"An adult elephant eats about 150 kilos of food every day,\" says Carlos. \"Most of it is grass, but they love fruit too. Bananas are their favourite.\" Carlos also has to clean the elephants' house every morning. \"It's the worst part of my job,\" he laughs."],["","In the afternoon, Carlos talks to visitors about the animals. \"Children ask the best questions,\" he says. Carlos started working at the zoo ten years ago. Before that, he was a farmer. \"I always loved animals,\" he says, \"so this is my dream job.\""]],
        qs: [
          { q: "Why does Carlos get up early?", opts: ["He lives far from the zoo.","The animals eat early.","He likes the morning."], a: 1, tag: "detail" },
          { q: "What do the elephants like best?", opts: ["grass","bananas","apples"], a: 1, tag: "detail" },
          { q: "What doesn't Carlos like doing?", opts: ["cleaning","feeding the animals","talking to visitors"], a: 0, tag: "like ing" },
          { q: "What did Carlos do before?", opts: ["He was a vet.","He was a teacher.","He was a farmer."], a: 2, tag: "past simple" },
          { q: "What is the best title for the text?", opts: ["Why elephants are dangerous","A job with animals","How to visit a zoo"], a: 1, tag: "gist" }] },
      { title: "The talent show", text: [["","Every year, Green Hill School has a talent show. This year it is on 14th June. Students can sing, dance, play music or do something funny."],["","Last year, the winner was fifteen-year-old Omar. He played the piano and sang a song he wrote himself. \"I was very nervous,\" says Omar. \"My hands were shaking while I was playing!\""],["","This year, Omar isn't going to sing. He's going to help the teachers with the music and lights. The tickets cost £3 for students and £5 for parents. All the money is going to the school library, because it needs new books."]],
        qs: [
          { q: "When is the talent show this year?", opts: ["in May","in June","in July"], a: 1, tag: "dates" },
          { q: "What did Omar do last year?", opts: ["He danced.","He played the piano and sang.","He told jokes."], a: 1, tag: "past simple" },
          { q: "How did Omar feel last year?", opts: ["nervous","bored","tired"], a: 0, tag: "detail" },
          { q: "What is Omar going to do this year?", opts: ["sing a new song","sell tickets","help with music and lights"], a: 2, tag: "going to" },
          { q: "What is the money for?", opts: ["new books","a new piano","a school trip"], a: 0, tag: "detail" }] }
    ],
    // Part 3: cloze, A/B/C
    p3: [
      { title: "My grandmother", example: ["My grandmother is (0) ___ oldest person in our family.", "the"], text: "My grandmother is seventy-eight, but she is (1) active than me! She goes swimming (2) morning. When she was young, she (3) in a factory that made shoes. She has (4) of stories about those days. I visit her every Sunday, and we always cook lunch together. Her soup is the (5) soup in the world!",
        qs: [{ opts: ["more","most","much"], a: 0, tag: "comparatives" }, { opts: ["all","every","some"], a: 1, tag: "frequency" }, { opts: ["works","was working","worked"], a: 2, tag: "past simple" }, { opts: ["a lot","a few","many"], a: 0, tag: "some any" }, { opts: ["good","better","best"], a: 2, tag: "superlatives" }] },
      { title: "A busy Saturday", example: ["Last Saturday (0) ___ a very busy day.", "was"], text: "In the morning I went to the market with my mum. We bought (1) apples and a bit of cheese. Then, while we (2) home, it started to rain. We didn't have an umbrella, (3) we got very wet! In the afternoon I (4) to tidy my room, because my aunt was coming for dinner. In the evening we ate pizza and watched a film. I (5) a lot of fun.",
        qs: [{ opts: ["any","some","much"], a: 1, tag: "some any" }, { opts: ["walked","were walking","are walking"], a: 1, tag: "past continuous" }, { opts: ["so","because","but"], a: 0, tag: "linkers" }, { opts: ["had","have","must"], a: 0, tag: "have to" }, { opts: ["did","made","had"], a: 2, tag: "vocab" }] },
      { title: "Healthy teenagers", example: ["Doctors say teenagers (0) ___ sleep for nine hours every night.", "should"], text: "But many teenagers go to bed too late, because they are playing games or looking at their phones. You (1) use your phone in bed. It's also important to eat well. Have fruit (2) vegetables every day, and don't eat (3) sweets. Exercise is good for you too. You don't (4) go to a gym. Walking to school is (5) good as playing a sport!",
        qs: [{ opts: ["should","shouldn't","have"], a: 1, tag: "should" }, { opts: ["or","but","and"], a: 2, tag: "linkers" }, { opts: ["too many","too much","a few"], a: 0, tag: "some any" }, { opts: ["must","need","have to"], a: 2, tag: "have to" }, { opts: ["as","so","than"], a: 0, tag: "comparatives" }] }
    ]
  },

  writing: [
    { t: "Write an email to your friend inviting them to play your favourite sport.", b: ["What sport is it?","When and where do you play?","How often do you play?","Why do you like it?"], m: "Hi Jack,\nDo you want to play basketball with me? We play every Saturday at ten o'clock in the sports centre near my house. I play three times a week, on Mondays, Wednesdays and Saturdays. I love basketball because it's fast and exciting, and I play with my best friends. Please come this Saturday!\nSee you,\nAli" },
    { t: "Write a review of music you like.", b: ["What kind of music is it?","Who is your favourite singer or band?","When do you listen to it?","Why do you like it?"], m: "I really like pop music. My favourite singer is Dua Lipa. Her songs are happy and great for dancing. I usually listen to music on the bus to school and when I'm doing my homework. I like pop music because it makes me feel good when I'm tired. I also love singing her songs with my sister at home." },
    { t: "Write about a fun day you had.", b: ["Where did you go?","Who were you with?","What did you do?","Did you enjoy it?"], m: "Last summer I went to a water park in the city. I was with my cousins and my uncle. We went on all the big slides and we swam in the wave pool. Then we ate burgers and ice cream for lunch. In the afternoon it was very hot, so we stayed in the water. I enjoyed it a lot. It was the best day of the summer!" },
    { t: "Write about a famous person from history.", b: ["Who was this person?","When did they live?","What did they do?","Why are they famous?"], m: "Amir Temur was a famous leader. He lived in the fourteenth century in Central Asia. He was born near Shahrisabz. He built a big empire and he made Samarkand a very beautiful city. He built many mosques, schools and gardens there. He is famous because he was a strong leader and his buildings are still in Samarkand today." },
    { t: "Write an email to your friend about a trip.", b: ["Where did you go?","Who did you go with?","What did you see or do?","Did you like it?"], m: "Hi Sara,\nLast weekend I went to Samarkand with my family. We went by train and it took two hours. We visited the Registan and took lots of photos. It was really beautiful at night with all the lights. We also ate plov in a small restaurant. I liked the trip very much and I want to go again next year.\nLove,\nNodira" },
    { t: "Write about your favourite place.", b: ["What is the place?","Where is it?","What do you do there?","Why do you like it?"], m: "My favourite place is my grandfather's garden. It's in a small village near Tashkent. There are lots of apple and cherry trees. In summer I go there every weekend. I help my grandfather and I read books under the trees. Sometimes we have dinner outside. I like it because it's quiet and green, and the fruit is delicious." },
    { t: "Write about what you like to wear.", b: ["What do you wear at school?","What do you wear at home?","What is your favourite colour?","What is your favourite piece of clothing?"], m: "At school I have to wear a white shirt, black trousers and black shoes. At home I wear comfortable clothes, like jeans and a T-shirt. My favourite colour is blue, so I have lots of blue clothes. My favourite piece of clothing is my old blue hoodie. It's made of cotton and it's very warm, so I wear it every evening." },
    { t: "Write an email to your cousin about a shopping day.", b: ["Where did you go?","Who did you go with?","What did you buy?","Do you like shopping?"], m: "Hi Timur,\nYesterday I went to the new shopping centre with my mum and my sister. It's really big! I bought a pair of trainers and a black jacket for winter. My sister bought a lot of clothes, so we were there for four hours. I don't really like shopping because it's tiring, but I liked the new trainers.\nBye,\nAziz" },
    { t: "Write a review of your favourite food or restaurant.", b: ["What is the food?","Where do you eat it?","Who cooks it?","Why do you like it?"], m: "My favourite food is manti. I usually eat it at home on Sunday with my family. My grandmother cooks it, and she makes the best manti in the world! It has meat and onions inside, and we eat it with sour cream. I like it because it's delicious and because the whole family cooks and eats together. It's never boring." },
    { t: "Write about your favourite animal.", b: ["What is the animal?","Where does it live?","What does it eat?","Why do you like it?"], m: "My favourite animal is the dolphin. Dolphins live in the sea in many parts of the world. They eat fish and squid, and they eat a lot every day. Dolphins are very clever and friendly, and they can jump high out of the water. I like them because they are beautiful and they help each other. I want to swim with dolphins one day." },
    { t: "Write a review of your favourite TV show.", b: ["What is the name of the show?","When do you watch it?","Who are the main characters?","Why do you like it?"], m: "My favourite TV show is called The Big Bang Theory. I watch it every evening after dinner with my brother. The main characters are four friends who are scientists, and their neighbour Penny. Sheldon is my favourite because he is very clever but really funny. I like the show because it always makes me laugh, and the stories are short and easy to follow." },
    { t: "Write about a book or story you read.", b: ["What is the name of the book?","Who is the story about?","What happens in the story?","Did you like it?"], m: "Last month I read a book called Charlie and the Chocolate Factory. The story is about a poor boy called Charlie. One day he finds a golden ticket in a chocolate bar, so he can visit Mr Wonka's amazing chocolate factory. Some bad children visit too, and funny things happen to them. I liked it a lot because it was exciting and very funny." },
    { t: "Write an email to a new classmate about your school.", b: ["What is the name of your school?","What subjects do you study?","What do you like most about your school?","Who is your favourite teacher?"], m: "Hi Lola,\nWelcome to our class! Our school is called School Number 64. We study maths, English, history, science and art. I like the sports hall most, because it's big and new, and we play volleyball there after lessons. My favourite teacher is Mrs Karimova. She teaches English and she's really kind and funny. See you on Monday!\nMadina" }
  ],

  speaking: {
    p1name: "Interview",
    p1tip: "Answer in a full sentence and add one more thing with <i>and / because / but</i>: <i>\"I live in Chilanzar. It's quite big and there are lots of shops.\"</i>",
    p1: [
      "What's your name?",
      "Do you work or are you a student?",
      "Where do you live?",
      "How often do you see your friends?",
      "What do you like doing with your friends?",
      "Where do your friends live?",
      "When do you see your friends?",
      "Please tell me something about one of your friends.",
      "Who do you live with?",
      "How many bedrooms are there in your home?",
      "Where do you watch TV at home?",
      "What's your favourite room in your home? Why?",
      "What would you like to change in your home?",
      "Tell me about the things you like doing at home at the weekend.",
      "What did you do last weekend?",
      "What are you going to do next summer?",
      "What do you usually have for breakfast?",
      "What's your favourite subject? Why?",
      "What kind of music do you like?",
      "What do you like wearing at the weekend?",
      "Tell me about your favourite shop.",
      "What do you have to do at home to help?",
      "Tell me about a holiday you enjoyed."
    ],
    p2name: "Talk about pictures",
    p2type: "talk",
    p2: [
      { title: "Places to eat", time: 60, say: "Here are some pictures that show different places to eat. Do you like these different places to eat? Say why or why not.",
        scene: [["🧺","picnic in the park"],["🍖","barbecue"],["☕","street café"],["🍽️","school canteen"],["👨‍👩‍👧","family meal at home"],["🏖️","on the beach"]],
        phrases: ["I like … because …","I don't like … because …","It's more fun than …","For me, … is the best.","I think it's too noisy / expensive."],
        follow: ["Do you think eating on the beach is fun?","Do you think eating in restaurants is expensive?","Do you think eating at home is boring?","Which of these places do you like best?","Do you prefer eating with friends or with your family? Why?"],
        model: "I like picnics in the park because it's fun to eat outside with friends. I don't like the school canteen very much, because it's very noisy and the food is boring. Street cafés are nice, but they are quite expensive. I think a family meal at home is the best, because my mum cooks really well and we talk together." },
      { title: "Free-time activities", time: 60, say: "Here are some pictures that show different free-time activities. Do you like these different activities? Say why or why not.",
        scene: [["🎮","playing computer games"],["📚","reading"],["⚽","playing football"],["🎸","playing music"],["🛍️","shopping"],["🎬","going to the cinema"]],
        phrases: ["I love …-ing","I'm (not) good at …","It's more exciting than …","I think … is boring.","My favourite is … because …"],
        follow: ["Do you think playing computer games is a waste of time?","Do you think reading is boring?","Do you think shopping is fun?","Which of these activities do you like best?","Do you prefer doing things alone or with friends? Why?"],
        model: "I love playing football because it's exciting and I play with my friends. I'm not very good at music, so I don't play the guitar. I think reading is a bit boring, but my sister loves it. Going to the cinema is fun, but it's quite expensive. My favourite is football, because it's healthy and I can do it every day." },
      { title: "Ways to travel", time: 60, say: "Here are some pictures that show different ways to travel. Do you like these different ways to travel? Say why or why not.",
        scene: [["🚗","by car"],["🚌","by bus"],["🚆","by train"],["✈️","by plane"],["🚲","by bike"],["🚶","on foot"]],
        phrases: ["… is faster / cheaper than …","… is the most comfortable.","I don't like … because …","I usually go by …","It's good for your health."],
        follow: ["Do you think travelling by plane is exciting?","Do you think buses are uncomfortable?","Do you think riding a bike is dangerous?","Which way to travel do you like best?","Do you prefer travelling with your family or your friends? Why?"],
        model: "I like travelling by train because it's comfortable and I can look out of the window. Buses are cheap, but they are often full and slow. Planes are the fastest, but they are very expensive. I like riding my bike in summer, because it's good for my health. I think the train is the best way to travel." },
      { title: "Places to go on holiday", time: 60, say: "Here are some pictures that show different holiday places. Do you like these different places for a holiday? Say why or why not.",
        scene: [["🏖️","the beach"],["🏔️","the mountains"],["🏙️","a big city"],["🏕️","camping"],["🏡","a village"],["🎢","a theme park"]],
        phrases: ["I'd like to go to … because …","It's too hot / cold for me.","There are lots of things to do.","It's more relaxing than …","The best place is …"],
        follow: ["Do you think camping is fun?","Do you think big cities are too noisy for a holiday?","Do you think holidays in the mountains are boring?","Which holiday place do you like best?","Do you prefer holidays in your country or in other countries? Why?"],
        model: "I really like the beach because I love swimming and the sea is beautiful. The mountains are nice in winter, but it's too cold for me. A big city is interesting, because there are lots of museums and shops, but it's noisy. I don't like camping, because I like a comfortable bed! I think the beach is the best place for a holiday." }
    ]
  },

  grammar: [
    { q: "I ___ late for school. I'm never late!", opts: ["am always","never am","am never"], a: 2, tag: "frequency" },
    { q: "She ___ goes to the gym on Mondays.", opts: ["usually","usual","is usually"], a: 0, tag: "frequency" },
    { q: "How often ___ you play tennis?", opts: ["are","do","does"], a: 1, tag: "frequency" },
    { q: "Look! It ___ outside.", opts: ["snows","is snowing","snow"], a: 1, tag: "present" },
    { q: "My dad ___ in a bank. He's a manager.", opts: ["works","is working","work"], a: 0, tag: "present" },
    { q: "Shh! The baby ___.", opts: ["sleeps","is sleeping","sleep"], a: 1, tag: "present" },
    { q: "We ___ TV in the evenings, but tonight we're going out.", opts: ["usually watch","are usually watching","watch usually"], a: 0, tag: "present" },
    { q: "Where ___ you yesterday?", opts: ["was","were","did"], a: 1, tag: "was were" },
    { q: "The concert ___ very good. I didn't like it.", opts: ["wasn't","weren't","didn't"], a: 0, tag: "was were" },
    { q: "There ___ lots of people at the party.", opts: ["was","were","is"], a: 1, tag: "was were" },
    { q: "I love ___ to music in the car.", opts: ["listen","listening","to listening"], a: 1, tag: "like ing" },
    { q: "My brother hates ___ his room.", opts: ["tidying","tidy","tidies"], a: 0, tag: "like ing" },
    { q: "Do you like ___ photos?", opts: ["take","taking","takes"], a: 1, tag: "like ing" },
    { q: "We ___ our grandparents last Sunday.", opts: ["visit","visited","visiting"], a: 1, tag: "past simple" },
    { q: "She ___ a new phone last week.", opts: ["buyed","bought","buys"], a: 1, tag: "past simple" },
    { q: "They ___ to Paris in 2019.", opts: ["went","goed","go"], a: 0, tag: "past simple" },
    { q: "I ___ my keys yesterday. I can't find them!", opts: ["lose","losed","lost"], a: 2, tag: "past simple" },
    { q: "___ you see the match last night?", opts: ["Do","Did","Were"], a: 1, tag: "past questions" },
    { q: "He didn't ___ his homework.", opts: ["did","do","does"], a: 1, tag: "past questions" },
    { q: "Where ___ they go on holiday?", opts: ["did","were","do they"], a: 0, tag: "past questions" },
    { q: "I ___ like the film. It was boring.", opts: ["don't","wasn't","didn't"], a: 2, tag: "past questions" },
    { q: "My birthday is ___ 5th April.", opts: ["in","on","at"], a: 1, tag: "dates" },
    { q: "My grandfather was born ___ 1955.", opts: ["in","on","at"], a: 0, tag: "dates" },
    { q: "The lesson starts ___ nine o'clock.", opts: ["in","on","at"], a: 2, tag: "dates" },
    { q: "Is there ___ milk in the fridge?", opts: ["some","any","a"], a: 1, tag: "some any" },
    { q: "I've got ___ friends in London. Only three.", opts: ["a few","a little","a lot"], a: 0, tag: "some any" },
    { q: "Can I have ___ of cake, please? Just a small piece.", opts: ["a few","a bit","many"], a: 1, tag: "some any" },
    { q: "There are ___ of tourists in summer.", opts: ["a lot","many","much"], a: 0, tag: "some any" },
    { q: "I'm hungry. Is there ___ to eat?", opts: ["anything","someone","nothing"], a: 0, tag: "someone" },
    { q: "___ is at the door. Can you open it?", opts: ["Anyone","Someone","Everything"], a: 1, tag: "someone" },
    { q: "I looked everywhere, but I found ___.", opts: ["anything","nothing","something"], a: 1, tag: "someone" },
    { q: "The party was great. ___ had a good time.", opts: ["Everyone","Anyone","No one"], a: 0, tag: "someone" },
    { q: "This isn't my pen. Is it ___?", opts: ["your","yours","you"], a: 1, tag: "possessive" },
    { q: "That's Ann's bag. It's ___.", opts: ["her","hers","she"], a: 1, tag: "possessive" },
    { q: "These books are ___. We bought them yesterday.", opts: ["our","us","ours"], a: 2, tag: "possessive" },
    { q: "This table is made ___ wood.", opts: ["of","from","with"], a: 0, tag: "made of" },
    { q: "My winter coat is made of ___. It's very warm.", opts: ["paper","wool","glass"], a: 1, tag: "made of" },
    { q: "A window is made of ___.", opts: ["glass","cotton","leather"], a: 0, tag: "made of" },
    { q: "My sister is ___ than me.", opts: ["tall","taller","tallest"], a: 1, tag: "comparatives" },
    { q: "Maths is ___ than English for me.", opts: ["more difficult","difficulter","most difficult"], a: 0, tag: "comparatives" },
    { q: "Tom is as tall ___ his father.", opts: ["than","as","like"], a: 1, tag: "comparatives" },
    { q: "My new phone is ___ than my old one.", opts: ["gooder","better","best"], a: 1, tag: "comparatives" },
    { q: "It's the ___ building in the city.", opts: ["tallest","taller","most tall"], a: 0, tag: "superlatives" },
    { q: "This is the ___ expensive phone in the shop.", opts: ["more","most","much"], a: 1, tag: "superlatives" },
    { q: "Yesterday was the ___ day of my life!", opts: ["worse","baddest","worst"], a: 2, tag: "superlatives" },
    { q: "You've got a cold. You ___ stay in bed.", opts: ["should","shouldn't","don't"], a: 0, tag: "should" },
    { q: "You ___ eat so many sweets. They're bad for your teeth.", opts: ["should","shouldn't","must to"], a: 1, tag: "should" },
    { q: "___ I see a doctor?", opts: ["Do","Should","Shall to"], a: 1, tag: "should" },
    { q: "I ___ TV when you called.", opts: ["watched","was watching","were watching"], a: 1, tag: "past continuous" },
    { q: "What ___ you doing at 8 o'clock last night?", opts: ["did","was","were"], a: 2, tag: "past continuous" },
    { q: "While I was walking home, it ___ to rain.", opts: ["started","was starting","starts"], a: 0, tag: "past continuous" },
    { q: "She was cooking ___ the phone rang.", opts: ["while","when","so"], a: 1, tag: "past continuous" },
    { q: "Look at those clouds! It ___ rain.", opts: ["is going to","going to","goes to"], a: 0, tag: "going to" },
    { q: "We ___ going to visit Samarkand next month.", opts: ["is","are","do"], a: 1, tag: "going to" },
    { q: "What ___ you going to do after school?", opts: ["are","do","will"], a: 0, tag: "going to" },
    { q: "I'm bored. ___ go to the cinema!", opts: ["Let's","Shall","Why"], a: 0, tag: "suggestions" },
    { q: "___ we play tennis on Saturday?", opts: ["Let's","Shall","Why not"], a: 1, tag: "suggestions" },
    { q: "Why don't we ___ a pizza?", opts: ["order","ordering","to order"], a: 0, tag: "suggestions" },
    { q: "Students ___ wear a uniform at our school. It's a rule.", opts: ["have to","has to","don't have"], a: 0, tag: "have to" },
    { q: "It's Sunday, so I ___ get up early.", opts: ["have to","don't have to","doesn't have to"], a: 1, tag: "have to" },
    { q: "___ your brother have to work on Saturdays?", opts: ["Do","Does","Is"], a: 1, tag: "have to" },
    { q: "The film was ___ good. I loved it!", opts: ["really","a bit","not"], a: 0, tag: "degree" },
    { q: "I'm ___ tired. I just need a short rest.", opts: ["a bit","very much","too much"], a: 0, tag: "degree" },
    { q: "It was cold, ___ I wore my jacket.", opts: ["because","so","but"], a: 1, tag: "linkers" },
    { q: "I didn't go to the party ___ I was ill.", opts: ["so","because","when"], a: 1, tag: "linkers" },
    { q: "___ I was young, I lived in a village.", opts: ["When","So","Because"], a: 0, tag: "linkers" },
    { q: "A person who flies planes is a ___.", opts: ["pilot","waiter","nurse"], a: 0, tag: "vocab" },
    { q: "Your mother's sister is your ___.", opts: ["cousin","aunt","niece"], a: 1, tag: "vocab" },
    { q: "In the ___ you learn about countries and maps.", opts: ["geography lesson","history lesson","art lesson"], a: 0, tag: "vocab" },
    { q: "I ___ my homework every evening.", opts: ["make","do","take"], a: 1, tag: "vocab" },
    { q: "He has got short ___ hair.", opts: ["curly","tall","thin"], a: 0, tag: "vocab" }
  ]
};

(function (L) {
  var l = L.listening, r = L.reading;
  // Part 1 "which person": options are the three names, in order
  r.p1.forEach(function (s) { s.qs.forEach(function (q) { q.opts = s.names; }); });
  // Part 3 cloze: show the example first
  r.p3.forEach(function (s) { s.text = s.example[0].replace('(0) ___', '(0) ' + s.example[1].toUpperCase()) + ' ' + s.text; });
  L.parts = {
    l1: { sec: 'listening', type: 'audio-tf', name: 'Listening 1', short: 'True or False', instr: 'Listen and choose True or False.', src: l.s1 },
    l2: { sec: 'listening', type: 'dlgs-mcq', name: 'Listening 2', short: 'Short dialogues', instr: 'Listen to five short dialogues and choose the correct answer.', src: l.s2, n: 5 },
    l3: { sec: 'listening', type: 'dlgs-pic', name: 'Listening 3', short: 'Choose the picture', instr: 'Listen and choose the correct picture.', src: l.s3, n: 5 },
    l4: { sec: 'listening', type: 'audio-mcq', name: 'Listening 4', short: 'Long dialogue', instr: 'Listen to the dialogue and choose the correct answer.', src: l.s4 },
    r1: { sec: 'reading', type: 'text-mcq', name: 'Reading 1', short: 'Which person?', instr: 'Read the text. For each question, choose the correct person.', src: r.p1, keep: true },
    r2: { sec: 'reading', type: 'text-mcq', name: 'Reading 2', short: 'Read and choose', instr: 'Read the text and choose the correct answer.', src: r.p2 },
    r3: { sec: 'reading', type: 'cloze-mcq', name: 'Reading 3', short: 'Choose the word', instr: 'Read the text and choose the correct word for each space.', src: r.p3 }
  };
  L.mock = { listening: ['l1', 'l2', 'l3', 'l4'], reading: ['r1', 'r2', 'r3'] };
  L.drillPart = { detail: 'r2', gist: 'r2', numbers: 'l2' };
})(window.LEVEL);

// Vocabulary by unit (from the centre's Elementary vocabulary checks, Units 1–20)
(function (L) {
  var T = { '1-2': 'free time, routines', '3-4': 'music, feelings', '5-6': 'history, jobs', '7-8': 'holidays, furniture', '9-10': 'clothes, shopping, materials', '11-12': 'food, technology', '13-14': 'health, places in town', '15-16': 'nature, animals', '17-18': 'TV and entertainment', '19-20': 'school and family' };
  L.vocab = [];
  for (var u in T) L.tags['w' + u] = 'Words · Units ' + u.replace('-', '–') + ' (' + T[u] + ')';
  function V(u, q, o, a) { L.vocab.push({ q: q, opts: o, a: a, tag: 'w' + u }); }
  var odd = 'Odd one out: which word is different?';
  V('1-2', "Sanjik goes ___ every Sunday. He loves the waves.", ["surfing","snowboarding","cycling"], 0);
  V('1-2', "You need a ___ to play tennis.", ["board","racket","uniform"], 1);
  V('1-2', "In the mountains we always go ___.", ["surfing","snowboarding","swimming"], 1);
  V('1-2', "I usually ___ my room on Sundays.", ["tidy","make","do"], 0);
  V('1-2', "get ___", ["breakfast","dressed","volleyball"], 1);
  V('1-2', "go ___", ["cycling","breakfast","your shoes"], 0);
  V('1-2', "He ___ his homework after lunch.", ["do","does","doing"], 1);
  V('3-4', "The band will ___ in London. The tickets are sold out!", ["give a concert","record an album","play the piano"], 0);
  V('3-4', "When I met my favourite singer, I was so ___ that I forgot to speak!", ["nervous","brilliant","amazing"], 0);
  V('3-4', "I felt really ___ when my friend couldn't come to my party.", ["upset","awesome","brilliant"], 0);
  V('3-4', "The band is going to ___ around Europe next summer.", ["go on tour","record","give"], 0);
  V('3-4', "The jazz musician played the ___ beautifully.", ["saxophone","album","concert"], 0);
  V('3-4', "The party was ___! Everyone was singing and dancing.", ["afraid","terrible","awesome"], 2);
  V('5-6', "Marie Curie ___ the Nobel Prize.", ["crossed","received","painted"], 1);
  V('5-6', "Amelia Earhart ___ the Atlantic Ocean alone.", ["flew across","played","taught"], 0);
  V('5-6', "A mechanic is a person who ___.", ["fixes machines","takes photos","teaches"], 0);
  V('5-6', "A nurse helps people ___.", ["when they are sick","with their cars","with photos"], 0);
  V('5-6', "A photographer is someone who ___.", ["takes photos for work","fixes cars","helps sick people"], 0);
  V('7-8', "We packed our ___ and took a train.", ["suitcase","carpet","armchair"], 0);
  V('7-8', "Our ___ showed us the city.", ["tour guide","blanket","bookshelf"], 0);
  V('7-8', "On holiday I like to ___ and visit famous places.", ["go sightseeing","stay at home","lie on the carpet"], 0);
  V('7-8', "I relaxed in my ___ with a book.", ["armchair","suitcase","map"], 0);
  V('7-8', "I put the books on the ___.", ["bookshelf","blanket","carpet"], 0);
  V('9-10', "When it's sunny, I wear my ___.", ["sunglasses","boots","scarf"], 0);
  V('9-10', "There's a big ___ this weekend. Everything is 50% off!", ["sale","price","wallet"], 0);
  V('9-10', "I lost my ___, so I can't buy anything.", ["wallet","discount","leather"], 0);
  V('9-10', "My T-shirt is made of ___. It's soft and cool.", ["cotton","metal","plastic"], 0);
  V('9-10', "The ___ of this jacket is too high.", ["sale","price","discount"], 1);
  V('9-10', "We got a 10% ___ because we're students.", ["discount","price","sale"], 0);
  V('11-12', "I can't type without my ___.", ["keyboard","speaker","laptop"], 0);
  V('11-12', "My dad checks his steps with his ___.", ["fitness tracker","keyboard","speaker"], 0);
  V('11-12', "I always drink ___. It's healthier than cola.", ["mineral water","cream","pasta"], 0);
  V('11-12', "A laptop is ___ than a smartphone.", ["more expensive","expensiver","the most expensive"], 0);
  V('11-12', "The Bluebird phone is ___ of all.", ["the worst","badder","more bad"], 0);
  V('13-14', "I've got a bad toothache. I should go to the ___.", ["dentist","library","pharmacy"], 0);
  V('13-14', "You can buy medicine at the ___.", ["café","pharmacy","car park"], 1);
  V('13-14', "You can read books or study at the ___.", ["library","post office","bus station"], 0);
  V('13-14', "You've got a temperature. You ___ go to school today.", ["should","shouldn't","must"], 1);
  V('13-14', "You ___ drink lots of water.", ["should","shouldn't","don't"], 0);
  V('15-16', "Everest is the highest ___ in the world.", ["mountain","cliff","lake"], 0);
  V('15-16', "An ___ is land with water all around it.", ["island","river","cliff"], 0);
  V('15-16', "Don't stand close to the edge of the ___!", ["cliff","lake","island"], 0);
  V('15-16', "It's big and grey. It has a long trunk.", ["elephant","bear","rabbit"], 0);
  V('15-16', "It's brown and sleeps during winter.", ["monkey","bear","duck"], 1);
  V('15-16', "Eric Shipton ___ in the Himalayas when he found the footprints.", ["was climbing","climbed","climbs"], 0);
  V('17-18', "A device to change channels: a ___.", ["remote control","channel","fan"], 0);
  V('17-18', "Someone who really loves a band or a show is a ___.", ["fan","channel","live"], 0);
  V('17-18', "People sing or dance to win a prize on a ___.", ["talent show","cartoon","channel"], 0);
  V('17-18', "You watch it any time you want. It's ___.", ["on demand","live","a channel"], 0);
  V('17-18', "Let's ___ a movie tonight!", ["stream","channel","cartoon"], 0);
  V('19-20', "My mother's father is my ___.", ["uncle","grandfather","cousin"], 1);
  V('19-20', "My uncle's daughter is my ___.", ["aunt","niece","cousin"], 2);
  V('19-20', "My brother's son is my ___.", ["nephew","grandson","cousin"], 0);
  V('19-20', "I always ___ my homework on time.", ["do","make","give"], 0);
  V('19-20', odd, ["aunt","cousin","nephew","teacher"], 3);
  V('19-20', odd, ["canoeing","sailing","swimming","reading"], 3);
  L.real = [{
    name: 'Sample test', file: 'audio/elementary-sample.mp3', marks: [],
    sections: [
      { instr: 'Section 1. Listen to the audio. Choose True or False.', items: [
        { q: "Sarah's flat is in an old building.", tf: false, tag: 'detail' },
        { q: "Sarah's flat is on the ground floor.", tf: false, tag: 'detail' },
        { q: 'Sarah buys fresh bread from the shop near her house.', tf: false, tag: 'detail' },
        { q: 'Her kitchen is big and has a view of the sea.', tf: false, tag: 'detail' },
        { q: 'Her living room is tidier than her bedroom.', tf: true, tag: 'comparatives' } ] },
      { instr: 'Section 2. Listen and choose the correct option. You will listen to each part twice.', items: [
        { q: 'What time will the party start?', opts: ['7.00', '9.00', '9.30'], a: 1, tag: 'numbers' },
        { q: "What is the weather like for Jack's holiday?", opts: ['rainy', 'sunny', 'snowy'], a: 0, tag: 'detail' },
        { q: 'Which fruit does the woman buy?', opts: ['grapes', 'apples', 'bananas'], a: 1, tag: 'detail' },
        { q: 'How will Tom go to school tomorrow?', opts: ['with his mother', 'by bus', 'by his bike'], a: 0, tag: 'detail' },
        { q: 'When will Rob have his next driving lesson?', opts: ['Friday', 'Saturday', 'Monday'], a: 2, tag: 'numbers' } ] },
      { instr: 'Section 3. Choose the correct picture.', items: [
        { q: 'How much did the dress cost?', img: 'img/ele-sample-11.jpg', n: 3, a: 1, tag: 'numbers' },
        { q: 'What type of accommodation does the woman live in?', img: 'img/ele-sample-12.jpg', n: 3, a: 0, tag: 'detail' },
        { q: 'What did the man get for Christmas?', img: 'img/ele-sample-13.jpg', n: 3, a: 1, tag: 'detail' },
        { q: "What's the weather like?", img: 'img/ele-sample-14.jpg', n: 3, a: 0, tag: 'detail' },
        { q: "What is the boy's favourite subject?", img: 'img/ele-sample-15.jpg', n: 3, a: 2, tag: 'detail' } ] },
      { instr: 'Section 4. Listen to Helen and Alex talking about going shopping. Choose the correct option.', items: [
        { q: 'Alex has seen a nice, but expensive ...', opts: ['skirt', 'dress', 'shirt'], a: 1, tag: 'detail' },
        { q: 'What does Helen suggest Alex buys?', opts: ['trousers', 'jeans', 'T-shirt'], a: 0, tag: 'detail' },
        { q: 'How many skirts does Alex have?', opts: ['three', 'two', 'one'], a: 1, tag: 'numbers' },
        { q: 'What is the name of the new shop on George Street?', opts: ['Shooz', 'Raw', 'Sonic'], a: 2, tag: 'detail' },
        { q: 'What colour top will Helen wear?', opts: ['black', 'blue', 'pink'], a: 0, tag: 'detail' } ] }
    ]
  }];
})(window.LEVEL);
