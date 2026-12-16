// Beginner final exam practice. Original questions in the exam's format,
// built from what Beginner groups studied in Units 1-20.
// Tags name the weak-point areas a student sees on the results page.
window.LEVEL = {
  id: "beginner",
  name: "Beginner",
  pass: 65,
  time: { listening: 25, reading: 30, writing: 25 },

  tags: {
    "be": "am / is / are",
    "have got": "have got / has got",
    "there is": "there is / there are",
    "can": "can / can't",
    "present simple": "Present simple",
    "present continuous": "Present continuous",
    "was were": "was / were",
    "past simple": "Past simple",
    "comparatives": "Comparatives (bigger, more ...)",
    "prepositions": "in / on / at, under, behind ...",
    "questions": "Question words (Who, Where ...)",
    "like ing": "like / love + -ing",
    "pronouns": "my / his, me / him, 's",
    "some any": "some / any, How much / many",
    "frequency": "always / often / never",
    "requests": "Can I ...? Let's ... Shall we ...?",
    "replies": "Everyday replies",
    "places": "Places in town",
    "food": "Food and drink",
    "time": "Time, days, numbers",
    "spelling": "Spelling and numbers you hear",
    "detail": "Reading and listening for detail",
    "story": "Words in a story"
  },

  listening: {
    // Section 1: where are these people?
    s1: [
      { dlg: [["A","Good evening. Have you got a room for two nights, please?"],["B","Yes, we have. Here's your key. Room twelve, on the first floor."],["A","Thank you. What time is breakfast?"],["B","From seven to ten."]], opts: ["at the station","in a café","at a hotel"], a: 2, tag: "places" },
      { dlg: [["A","Can I have a cup of tea and a cheese sandwich, please?"],["B","Sure. Anything else?"],["A","No, thanks. How much is that?"],["B","That's four pounds fifty."]], opts: ["in a café","at the chemist","at the post office"], a: 0, tag: "places" },
      { dlg: [["A","A ticket to London, please."],["B","Single or return?"],["A","Return, please. What time is the next train?"],["B","At ten fifteen. Platform two."]], opts: ["at the police station","at the station","at a hotel"], a: 1, tag: "places" },
      { dlg: [["A","Can I try on these shoes, please?"],["B","Of course. What size are you?"],["A","Thirty-eight. Have you got them in black?"],["B","Yes, here you are."]], opts: ["at a clothes shop","at the chemist","at a shoe shop"], a: 2, tag: "places" },
      { dlg: [["A","Open your books at page twenty, please."],["B","Sorry, I haven't got my book today."],["A","OK. Look at Ali's book. Ali, can you help him?"]], opts: ["in the classroom","in the park","at the library"], a: 0, tag: "places" },
      { dlg: [["A","Excuse me. Where's the museum?"],["B","It's on Park Street. Here's a map of the town."],["A","Thank you. Is it open on Sundays?"],["B","Yes, from ten to five."]], opts: ["at the tourist information office","in the classroom","at the bank"], a: 0, tag: "places" },
      { dlg: [["A","Hello. Have you got something for a headache?"],["B","Yes. Take one of these three times a day."],["A","Thank you. How much are they?"]], opts: ["at the supermarket","at the chemist","in a restaurant"], a: 1, tag: "places" },
      { dlg: [["A","I want to send this letter to Spain, please."],["B","OK. That's one pound twenty."],["A","And can I have five stamps, please?"]], opts: ["at the post office","at the station","in a café"], a: 0, tag: "places" },
      { dlg: [["A","Are you ready to order?"],["B","Yes. I'd like the fish and chips, please. And a salad."],["A","And to drink?"],["B","Some water, please."]], opts: ["at the supermarket","in a restaurant","at a hotel"], a: 1, tag: "places" },
      { dlg: [["A","Two tickets for the film at seven, please."],["B","Here you are. It's screen three."],["A","Can I have some popcorn too?"]], opts: ["at the cinema","at the museum","at the station"], a: 0, tag: "places" },
      { dlg: [["A","How much are these apples?"],["B","They're two pounds a kilo."],["A","OK, a kilo, please. And where's the milk?"],["B","It's next to the bread, at the back."]], opts: ["at the chemist","at the bank","at the supermarket"], a: 2, tag: "places" },
      { dlg: [["A","Can I take this book home, please?"],["B","Yes. Can I see your card? ... Bring it back in two weeks."],["A","Thanks. Please be quiet, the people here are reading."]], opts: ["at the library","at the bookshop","in the classroom"], a: 0, tag: "places" }
    ],
    // Section 2: choose the correct picture
    s2: [
      { q: "Which book is Tom's?", dlg: [["A","Tom, is that your book in your bag?"],["B","No, Mum. My book is on the sofa."],["A","The blue one?"],["B","No, the red one. The blue one is Anna's."]], opts: ["🎒📕","🛋️📘","🛋️📕"], a: 2, tag: "prepositions" },
      { q: "What did Lucy buy?", dlg: [["A","Did you buy a dress at the shops, Lucy?"],["B","No, I didn't. I bought a T-shirt."],["A","And did you buy boots?"],["B","No. I bought some trainers."]], opts: ["👗👟","👕👟","👕👢"], a: 1, tag: "past simple" },
      { q: "What's the weather like today?", dlg: [["A","Is it raining today?"],["B","No, it isn't raining now. But it's cloudy and cold."],["A","Not sunny, then."],["B","No, not today."]], opts: ["🌧️","☀️","☁️"], a: 2, tag: "detail" },
      { q: "What time does the film start?", dlg: [["A","Is the film at half past six?"],["B","No. It starts at quarter to seven."],["A","Quarter to seven. OK, see you at the cinema."]], opts: ["6:30","6:45","7:15"], a: 1, tag: "time" },
      { q: "What pets has Sam got?", dlg: [["A","Have you got a dog, Sam?"],["B","No, I haven't. I've got a cat."],["A","Only a cat?"],["B","No, I've got two fish, too."]], opts: ["🐕","🐈🐟🐟","🐈🐕"], a: 1, tag: "have got" },
      { q: "What would Sally like to eat?", dlg: [["A","Would you like some pizza, Sally?"],["B","No, thanks. Can I have chips and a salad?"],["A","And to drink?"],["B","Orange juice, please."]], opts: ["🍟🥗🧃","🍕🥗🧃","🍟🍔🧃"], a: 0, tag: "food" },
      { q: "What does Ben do on Saturday mornings?", dlg: [["A","Do you play football on Saturday mornings, Ben?"],["B","No, I play football on Sundays."],["A","So what do you do on Saturday mornings?"],["B","I go swimming with my brother."]], opts: ["⚽","🏊","🎾"], a: 1, tag: "present simple" },
      { q: "How did Kate get to school today?", dlg: [["A","Did you walk to school today, Kate?"],["B","No, I didn't. It was raining."],["A","Did you take the bus?"],["B","No. My dad drove me in his car."]], opts: ["🚶","🚗","🚌"], a: 1, tag: "past simple" },
      { q: "What is Mike doing now?", dlg: [["A","Hi Mike. Are you doing your homework?"],["B","No, I'm not. I finished it."],["A","Are you watching TV?"],["B","No. I'm cooking dinner for my family."]], opts: ["📚","🍳","📺"], a: 1, tag: "present continuous" },
      { q: "Where was Emma last weekend?", dlg: [["A","Were you at the beach last weekend, Emma?"],["B","No, we weren't. We were in the mountains."],["A","Was it nice?"],["B","Yes, but it was very cold!"]], opts: ["🏖️","🏔️","🏙️"], a: 1, tag: "was were" },
      { q: "What can Jack play?", dlg: [["A","Can you play the guitar, Jack?"],["B","No, I can't. But I can play the piano."],["A","And the drums?"],["B","No, I can't play the drums."]], opts: ["🎸","🎹","🥁"], a: 1, tag: "can" },
      { q: "Which is Lisa's room?", dlg: [["A","Is there a TV in your room, Lisa?"],["B","No, there isn't. There's a bed and a desk."],["A","Is there a computer on the desk?"],["B","Yes, there is."]], opts: ["🛏️📺","🛏️💻","🛋️💻"], a: 1, tag: "there is" }
    ],
    // Section 3: listen and write no more than two words or numbers
    s3: [
      { title: "Swimming club", intro: "Daniel wants to join a swimming club.", dlg: [
          ["A","Hello. I want to join the swimming club."],["B","OK. What's your name?"],["A","Daniel Morgan."],["B","How do you spell Morgan?"],["A","M, O, R, G, A, N."],
          ["B","Thank you. How old are you, Daniel?"],["A","I'm thirteen. My brother is eleven, but he doesn't swim."],
          ["B","What's your phone number?"],["A","It's four six two, nine one eight."],
          ["B","Can you come on Fridays?"],["A","No, I can't. I've got piano lessons on Fridays. I can come on Saturdays."],
          ["B","Morning or afternoon?"],["A","In the morning, please. At ten o'clock."]],
        fields: [["Full name","Daniel ___",["morgan"]],["Age","___",["13","thirteen","13 years","thirteen years"]],["Phone number","___",["462918","462 918"]],["Day","___",["saturday","saturdays","on saturday","on saturdays"]],["Time","___",["10","ten","10 o'clock","ten o'clock","10:00","10 am","10am"]]], tag: "spelling" },
      { title: "Library card", intro: "Sara wants a library card.", dlg: [
          ["A","Hello. Can I have a library card, please?"],["B","Yes, of course. What's your name?"],["A","Sara Benson."],["B","Can you spell your family name?"],["A","B, E, N, S, O, N."],
          ["B","And how old are you?"],["A","I'm fifteen. My sister is twelve. She's got a card, too."],
          ["B","What's your address?"],["A","Nine Hill Road. That's H, I, double L."],
          ["B","What books do you like?"],["A","I don't like stories about people. I love books about animals."],
          ["B","And your phone number?"],["A","Three eight oh, five two seven."]],
        fields: [["Family name","___",["benson"]],["Age","___",["15","fifteen","15 years","fifteen years"]],["Address","9 ___ Road",["hill"]],["Favourite books","about ___",["animals","animal"]],["Phone number","___",["380527","380 527"]]], tag: "spelling" },
      { title: "Football camp", intro: "Tim's mum is phoning a summer football camp.", dlg: [
          ["A","Hello. My son wants to go to your football camp."],["B","Great. What's his name?"],["A","Tim Walker. He's eleven."],["B","Eleven. And where do you live?"],["A","Five Lake Street. L, A, K, E."],
          ["B","How many years has he played football?"],["A","Three years. His sister plays too, but only for one year."],
          ["B","Which day is best for him? Monday or Tuesday?"],["A","Not Monday. He has English on Monday. Tuesday, please."],
          ["B","OK. The children bring their lunch. What does he want to drink? We have juice or water."],["A","Water, please. He doesn't like juice."]],
        fields: [["Age","___",["11","eleven","11 years","eleven years"]],["Address","5 ___ Street",["lake"]],["Years of football","___",["3","three","3 years","three years"]],["Day","___",["tuesday","tuesdays","on tuesday"]],["Drink","___",["water"]]], tag: "spelling" }
    ],
    // Section 4: match each person to a picture. Some letters are not needed.
    s4: [
      { title: "Hobbies", instr: "Tom is talking about his family. What does each person like doing?",
        pics: { A: "🎸", B: "⚽", C: "📚", D: "🍳", E: "🏊", F: "🎨", G: "🚲", H: "🎮" },
        example: ["Tom","H"],
        dlg: [["A","Tom, what do you like doing?"],["B","I love computer games. I play every evening."],
          ["A","And your dad?"],["B","Dad doesn't like football. He loves riding his bike on Sundays."],
          ["A","What about your mum?"],["B","Mum likes reading. She reads in bed every night."],
          ["A","And your grandma?"],["B","Grandma likes cooking. Her cakes are great!"],
          ["A","Does your sister Lily play the guitar?"],["B","No, she doesn't. Lily likes painting pictures."],
          ["A","And Max, your brother?"],["B","Max loves swimming. He goes to the pool three times a week."]],
        items: [["Dad","G"],["Mum","C"],["Grandma","D"],["Lily","F"],["Max","E"]], tag: "like ing" },
      { title: "Shopping", instr: "Anna is talking about what her friends bought on Saturday. What did each person buy?",
        pics: { A: "👗", B: "👟", C: "🧢", D: "🧥", E: "👕", F: "🧣", G: "👜", H: "👓" },
        example: ["Anna","G"],
        dlg: [["A","What did you buy on Saturday, Anna?"],["B","I bought a new bag."],
          ["A","And Kate?"],["B","Kate wanted a dress, but she bought a coat. It was cold!"],
          ["A","What about Ben?"],["B","Ben bought some trainers for football."],
          ["A","Did Sam buy a T-shirt?"],["B","No, he didn't. He bought a cap."],
          ["A","And Mia?"],["B","Mia bought a beautiful dress for her sister's party."],
          ["A","Did Joe buy anything?"],["B","Yes, he bought a scarf. A red one."]],
        items: [["Kate","D"],["Ben","B"],["Sam","C"],["Mia","A"],["Joe","F"]], tag: "detail" },
      { title: "Last weekend", instr: "Leo is talking about his friends. Where did each person go last weekend?",
        pics: { A: "🏖️", B: "🎬", C: "🏟️", D: "🏥", E: "🛒", F: "🏛️", G: "🌳", H: "🏔️" },
        example: ["Leo","B"],
        dlg: [["A","Where did you go last weekend, Leo?"],["B","I went to the cinema. The film was great."],
          ["A","And Nina?"],["B","Nina went to the museum with her class."],
          ["A","What about Dan?"],["B","Dan went to the beach. It was hot and sunny."],
          ["A","Did Rosa go to the supermarket?"],["B","No, her mum went. Rosa went to the park with her dog."],
          ["A","And Tim?"],["B","Tim went to the stadium. He watched a football match."],
          ["A","And Eva?"],["B","Eva went to the mountains with her family."]],
        items: [["Nina","F"],["Dan","A"],["Rosa","G"],["Tim","C"],["Eva","H"]], tag: "detail" }
    ]
  },

  reading: {
    // Passage 1: True or False
    p1: [
      { title: "Free time", text: [
          ["Ali","I love sport. I play football on Tuesdays and Thursdays, and I go swimming on Saturdays. I can't play tennis."],
          ["Lola","I'm not very good at sport, but I'm good at music. I can play the guitar and I sing in a band with my sister."],
          ["Ben","I like cooking. Every Sunday I make lunch for my family. My favourite food is pasta."],
          ["Mei","I don't like TV. I like reading books about history. I go to the library every week."],
          ["Tom","I have got a new bike. I ride it to school every day. My brother walks to school."]],
        qs: [["Ali plays football two times a week.", true, "frequency"],["Ali can play tennis.", false, "can"],["Lola sings with her sister.", true, "detail"],["Mei likes watching TV.", false, "like ing"],["Tom's brother rides a bike to school.", false, "detail"]] },
      { title: "A day at the farm", text: [
          ["","Last Saturday, our class visited a farm. We went there by bus. The weather was sunny and warm."],
          ["","First, the farmer showed us the cows and the sheep. There were twenty sheep and four horses. We didn't see any pigs."],
          ["","After that, we had lunch under a big tree. I had sandwiches and an apple. My friend Sara had pizza."],
          ["","In the afternoon, we helped the farmer. We fed the chickens and collected eggs. It was the best school trip!"]],
        qs: [["The class went to the farm by car.", false, "past simple"],["It was a warm day.", true, "was were"],["There were four horses on the farm.", true, "there is"],["They saw some pigs.", false, "past simple"],["They collected eggs in the afternoon.", true, "detail"]] },
      { title: "My town", text: [
          ["","I live in Hill Town. It's a small town, but it's very nice. There's a park, a library and two cafés. There isn't a cinema."],
          ["","My grandparents live in Bigton. Bigton is bigger and busier than Hill Town. There are lots of shops and a big museum."],
          ["","Hill Town is quieter than Bigton, and the air is cleaner. I think my town is more beautiful, too."],
          ["","In the summer, I visit my grandparents every weekend. We usually go to the museum or the zoo."]],
        qs: [["There is a cinema in Hill Town.", false, "there is"],["Bigton is bigger than Hill Town.", true, "comparatives"],["Hill Town is busier than Bigton.", false, "comparatives"],["The writer's grandparents live in Hill Town.", false, "detail"],["In the summer, the writer visits the grandparents every weekend.", true, "frequency"]] }
    ],
    // Passage 2: complete with ONE word from the text
    p2: [
      { title: "Our new students", text: [
          ["Omar","Hi! I'm from Egypt. I'm a doctor, so I need English for my work. I can speak Arabic and French, but I can't speak German."],
          ["Lucia","Hello! I'm from Italy. I want to be a teacher. I love music and I can play the violin."],
          ["Kenji","Hi everyone. I'm from Japan. I'm good at maths, but I'm not good at spelling. I play tennis every weekend."],
          ["Aisha","Hello. I'm from Kenya. I've got two brothers. I talk to my grandmother on my phone every evening."]],
        qs: [["Omar works as a ___.", ["doctor"]],["Omar can't speak ___.", ["german"]],["Lucia wants to be a ___.", ["teacher"]],["Kenji is not good at ___.", ["spelling"]],["Aisha talks to her ___ every evening.", ["grandmother"]]], tag: "detail" },
      { title: "A busy family", text: [
          ["","My name is Rosa. I live with my mum, my dad and my little brother, Leo."],
          ["","My dad is a bus driver. He starts work at six o'clock in the morning, so he gets up very early. My mum is a nurse. She works in a hospital at night."],
          ["","I'm a student. I go to school by bike. After school, I help my mum. I wash the dishes and I tidy my room."],
          ["","Leo is five. He doesn't go to school. He goes to a nursery. He loves drawing animals."]],
        qs: [["Rosa's dad is a bus ___.", ["driver"]],["Rosa's mum works in a ___.", ["hospital"]],["Rosa goes to school by ___.", ["bike","bicycle"]],["After school, Rosa washes the ___.", ["dishes"]],["Leo loves drawing ___.", ["animals"]]], tag: "detail" },
      { title: "Holiday postcard", text: [
          ["","Dear Grandma,"],
          ["","We're on holiday in Spain! We're staying in a hotel near the sea. The weather is hot and sunny."],
          ["","Every morning, we swim in the sea. In the afternoon, we sleep, because it's very hot. In the evening, we eat in a small restaurant. I love the fish here!"],
          ["","Yesterday we visited an old castle. It was really interesting. Tomorrow we're going to the market."],
          ["","Love, Nora"]],
        qs: [["Nora is on holiday in ___.", ["spain"]],["They are staying in a ___.", ["hotel"]],["In the afternoon, they ___.", ["sleep"]],["Nora loves the ___ in the restaurant.", ["fish"]],["Yesterday they visited a ___.", ["castle"]]], tag: "detail" }
    ],
    // Passage 3: choose the best answer
    p3: [
      { q: "Jill: I didn't see you at school yesterday.", opts: ["No, I was at home. I was ill.","Yes, I'm at home.","No, I go home."], a: 0, tag: "was were" },
      { q: "Jill: Are you OK now?", opts: ["Yes, I do.","Yes, I'm fine, thanks.","Yes, I can."], a: 1, tag: "be" },
      { q: "Jill: Have you got any brothers or sisters?", opts: ["Yes, I'm two.","Yes, I've got one sister.","Yes, she is."], a: 1, tag: "have got" },
      { q: "Jill: Where does your sister work?", opts: ["In a hospital.","At seven o'clock.","With my mum."], a: 0, tag: "questions" },
      { q: "Jill: Can I use your pen?", opts: ["Yes, I can.","Sure, here you are.","Yes, you are."], a: 1, tag: "requests" },
      { q: "Jill: Let's go to the cinema tonight.", opts: ["Good idea!","Yes, I go.","No, I'm not."], a: 0, tag: "requests" },
      { q: "Jill: What did you do last weekend?", opts: ["I play football.","I'm playing football.","I played football."], a: 2, tag: "past simple" },
      { q: "Jill: How often do you go swimming?", opts: ["Twice a week.","For two hours.","Two pools."], a: 0, tag: "frequency" },
      { q: "Jill: What are you doing?", opts: ["I do my homework.","I'm doing my homework.","I did my homework."], a: 1, tag: "present continuous" },
      { q: "Jill: Thank you for the present!", opts: ["You're welcome.","Yes, please.","I'm sorry."], a: 0, tag: "replies" },
      { q: "Jill: Would you like some tea?", opts: ["Yes, I would like.","Yes, please.","Yes, I like."], a: 1, tag: "food" },
      { q: "Jill: What time is it?", opts: ["It's half past three.","It's Monday.","It's three hours."], a: 0, tag: "time" },
      { q: "Jill: Shall we play tennis?", opts: ["Yes, we shall tennis.","Sorry, I can't. I'm busy.","No, I don't."], a: 1, tag: "requests" },
      { q: "Jill: Was the film good?", opts: ["Yes, it was great!","Yes, it is good.","Yes, it did."], a: 0, tag: "was were" },
      { q: "Jill: How much is this T-shirt?", opts: ["It's blue.","It's ten pounds.","It's medium."], a: 1, tag: "some any" },
      { q: "Jill: Is there a bank near here?", opts: ["Yes, there are.","Yes, it is.","Yes, there's one on Green Street."], a: 2, tag: "there is" },
      { q: "Jill: Which is bigger, London or Oxford?", opts: ["London is bigger.","London is more big.","London is biggest."], a: 0, tag: "comparatives" },
      { q: "Jill: I need to go now. Bye!", opts: ["Good morning.","See you tomorrow!","Nice to meet you."], a: 1, tag: "replies" },
      { q: "Jill: Do you like playing chess?", opts: ["Yes, I like.","Yes, I do.","Yes, I am."], a: 1, tag: "like ing" },
      { q: "Jill: Who is that man?", opts: ["He's my uncle.","He's tall.","He's at work."], a: 0, tag: "questions" }
    ],
    // Passage 4: read the story and choose a word from the box
    p4: [
      { title: "The lost dog", pics: "🐕 🌳 🦴 🏠 👧 🧒",
        box: ["found","park","bone","happy","ran","home"],
        text: "Last Sunday, Amy and her brother went to the (1) with their dog, Spot. Spot (2) after a ball and didn't come back. The children looked everywhere. Then they heard a noise behind a big tree. They (3) Spot there! He had an old (4) in his mouth. Amy laughed. 'Bad dog!' she said. Then they all went (5) . Mum gave Spot some dinner and the children were very (6) .",
        answers: ["park","ran","found","bone","home","happy"], tag: "story" },
      { title: "A birthday surprise", pics: "🎂 🎁 🎈 🍰 🎉 🕖",
        box: ["cake","present","balloons","friends","seven","opened"],
        text: "Yesterday was my mum's birthday. My dad and I made a big chocolate (1) in the morning. My sister bought a (2) for her: a beautiful red scarf. In the afternoon, we put some colourful (3) in the living room. At (4) o'clock, Mum came home from work. All her (5) were there and shouted 'Surprise!' Mum (6) her present and smiled. It was a great party!",
        answers: ["cake","present","balloons","seven","friends","opened"], tag: "story" },
      { title: "At the beach", pics: "🏖️ 🦀 🏰 ☀️ 🍦 🌊",
        box: ["sunny","castle","crab","ice cream","swam","waves"],
        text: "Last summer, my family went to the beach. It was hot and (1) . My brother and I made a big sand (2) . Then I saw a small (3) under a rock! It walked sideways. After that, we (4) in the sea, but the (5) were very big. In the afternoon, Dad bought an (6) for everyone. I love the beach!",
        answers: ["sunny","castle","crab","swam","waves","ice cream"], tag: "story" }
    ]
  },

  writing: [
    { t: "Write an invitation to your friend about your party.", b: ["The place","The time","Why it will be fun"], m: "Hi Ali,\nI'm having a party on Saturday. It's at my house on Green Street. It starts at six o'clock in the evening. There will be music, pizza and games. All our friends are coming. Please come!\nSee you,\nSam" },
    { t: "Write about your day.", b: ["In the morning","In the afternoon","In the evening"], m: "I get up at seven o'clock. I have breakfast and I go to school by bus. In the afternoon, I do my homework and I play football with my friends. In the evening, I have dinner with my family and I watch TV. I go to bed at ten." },
    { t: "Write about your school.", b: ["Your subjects","What you like","Why you go to school"], m: "My school is big and new. I study maths, English, history and art. I like English because my teacher is very nice. I don't like maths because it's difficult. I go to school because I want to learn and see my friends." },
    { t: "Write about sports.", b: ["A sport you like","A sport you don't like","Why"], m: "I love playing football. I play it with my friends every Saturday in the park. It's fun and it's good for my body. I don't like tennis because I'm not very good at it. I think it's boring, too." },
    { t: "Write about after-school activities and housework.", b: ["One activity you do","One housework job you do","Do you like it?"], m: "After school, I go to an English course. I go there on Mondays and Wednesdays. I like it because my teacher is funny. At home, I wash the dishes every evening. I don't like it because it's boring, but I help my mum." },
    { t: "Write about jobs in your family.", b: ["Who works","What job","Why they chose it"], m: "My father and my mother work. My father is a doctor. He works in a big hospital. He chose this job because he likes helping people. My mother is a teacher. She loves children, so she chose this job. I want to be a teacher, too." },
    { t: "Write about your town.", b: ["Two or three places","How often you go there","Why"], m: "I live in Tashkent. There is a big park near my house. I go there every weekend because I like walking. There is also a nice café. I go there with my friends once a week. We drink tea and talk. I love my town." },
    { t: "Write about your clothes.", b: ["What you are wearing now","Your favourite clothes","What you never wear"], m: "Today I'm wearing blue jeans, a white T-shirt and black trainers. My favourite clothes are my jeans because they are very comfortable. I wear them every day. I never wear a hat because I don't like it. I think it looks funny." },
    { t: "Write about a holiday you went on.", b: ["The weather","What you did","Who you went with"], m: "Last summer, I went to Samarkand with my family. The weather was hot and sunny. We visited the Registan and we took lots of photos. We ate plov in a nice restaurant. It was a great holiday and I want to go there again." },
    { t: "Write about a film you watched.", b: ["When you watched it","Where you watched it","How it was"], m: "Last Sunday, I watched a film about animals. I watched it at the cinema with my best friend. We ate popcorn and drank cola. The film was very interesting and funny. The animals were beautiful. I liked it a lot." },
    { t: "Write about animals you like.", b: ["An animal you saw","Where you saw it","An animal you want to see"], m: "I love animals. Last year, I saw a lion. I saw it at the zoo with my family. It was big and it was sleeping. I want to see a dolphin because they are very clever and friendly. I want to see it in the sea." },
    { t: "Write about a party you went to.", b: ["When it was","Where it was","How it was"], m: "Last month, I went to my friend's birthday party. It was on Saturday evening. The party was at his house. There was a big cake and lots of food. We danced and played games. It was really fun and I went home at ten." }
  ],

  speaking: {
    p1: [
      "What's your name?", "How old are you?", "How do you spell your family name?",
      "Where do you live?", "Who do you live with?", "Have you got any brothers or sisters?",
      "What time do you get up on Saturday?", "What do you do on Saturday afternoon?", "Where do you have lunch on Sunday?",
      "Who do you play with at the weekend?", "What's your favourite food?", "What do you have for breakfast?",
      "What's your favourite school subject? Why?", "How do you get to school?", "When is your birthday?",
      "What did you do on your last birthday?", "What do you like doing after school?", "What can you do well?",
      "What sports do you like?", "How often do you watch TV?", "What did you do last weekend?",
      "Where were you yesterday evening?", "What are you wearing today?", "What's the weather like today?",
      "What's your favourite season? Why?", "Where did you go on your last holiday?", "What's your best friend like?",
      "What housework do you do?", "What job do you want to do?", "What's your town like?"
    ],
    // Part 2: information exchange. The app plays your partner.
    p2: [
      { title: "Anna's family", a: { who: "Anna's sister", pic: "👧", info: { "Name": "Sally", "Age": "14", "Tall or short": "tall", "Likes doing": "computer games", "Favourite food": "pizza" } },
        b: { who: "Anna's brother", pic: "👦", info: { "Name": "Michael", "Age": "7", "Tall or short": "short", "Likes doing": "riding his bike", "Favourite food": "chocolate" } },
        ask: { "Name": ["What's her name?","What her name is?","How is her name?"], "Age": ["How old is she?","How old she is?","How many years has she?"], "Tall or short": ["Is she tall or short?","She is tall or short?","Does she tall or short?"], "Likes doing": ["What does she like doing?","What she likes doing?","What does she likes do?"], "Favourite food": ["What's her favourite food?","What food she likes favourite?","Which is food her favourite?"] },
        askB: { "Name": "What's his name?", "Age": "How old is he?", "Tall or short": "Is he tall or short?", "Likes doing": "What does he like doing?", "Favourite food": "What's his favourite food?" } },
      { title: "Two classrooms", a: { who: "Mr Brown's classroom", pic: "🏫", info: { "How many students": "20", "Teacher": "Mr Brown", "Computers": "yes, 5", "Favourite subject": "science", "Lessons start": "8 o'clock" } },
        b: { who: "Mrs Green's classroom", pic: "🏫", info: { "How many students": "16", "Teacher": "Mrs Green", "Computers": "no", "Favourite subject": "art", "Lessons start": "9 o'clock" } },
        ask: { "How many students": ["How many students are there?","How much students are there?","How many students there are?"], "Teacher": ["Who is the teacher?","Who the teacher is?","Who does the teacher?"], "Computers": ["Are there any computers?","Is there any computers?","There are computers?"], "Favourite subject": ["What's their favourite subject?","What their favourite subject is?","Which subject do they likes?"], "Lessons start": ["What time do lessons start?","What time lessons start?","What time does lessons start?"] },
        askB: { "How many students": "How many students are there?", "Teacher": "Who is the teacher?", "Computers": "Are there any computers?", "Favourite subject": "What's their favourite subject?", "Lessons start": "What time do lessons start?" } },
      { title: "Two friends' weekends", a: { who: "Leo's weekend", pic: "🧑", info: { "Where": "the park", "Who with": "his dog", "What": "played football", "Weather": "sunny", "Fun?": "yes, great" } },
        b: { who: "Zara's weekend", pic: "👩", info: { "Where": "her grandma's house", "Who with": "her mum", "What": "made a cake", "Weather": "rainy", "Fun?": "yes, nice" } },
        ask: { "Where": ["Where did she go?","Where she went?","Where did she went?"], "Who with": ["Who did she go with?","Who she went with?","Who did she goes with?"], "What": ["What did she do?","What she did?","What did she did?"], "Weather": ["What was the weather like?","How was the weather like?","What the weather was?"], "Fun?": ["Was it fun?","Did it fun?","It was fun?"] },
        askB: { "Where": "Where did he go?", "Who with": "Who did he go with?", "What": "What did he do?", "Weather": "What was the weather like?", "Fun?": "Was it fun?" } }
    ]
  },

  // Grammar check: tagged items for the weak-point drills.
  grammar: [
    { q: "My brother ___ twelve years old.", opts: ["is","are","am"], a: 0, tag: "be" },
    { q: "___ you from Uzbekistan?", opts: ["Is","Are","Do"], a: 1, tag: "be" },
    { q: "They ___ at school today. They're at home.", opts: ["isn't","aren't","don't"], a: 1, tag: "be" },
    { q: "I ___ happy today. I'm a bit sad.", opts: ["am not","isn't","not"], a: 0, tag: "be" },
    { q: "She ___ got two cats.", opts: ["have","has","is"], a: 1, tag: "have got" },
    { q: "We ___ got a car. We go by bus.", opts: ["haven't","hasn't","aren't"], a: 0, tag: "have got" },
    { q: "___ your sister got a phone?", opts: ["Have","Has","Is"], a: 1, tag: "have got" },
    { q: "Have you got a pen? – Yes, I ___.", opts: ["have","got","am"], a: 0, tag: "have got" },
    { q: "There ___ a sofa in the living room.", opts: ["is","are","be"], a: 0, tag: "there is" },
    { q: "There ___ three bedrooms in my house.", opts: ["is","are","has"], a: 1, tag: "there is" },
    { q: "___ there any shops near your house?", opts: ["Is","Are","Do"], a: 1, tag: "there is" },
    { q: "There ___ a cinema in my town. We go to the next town.", opts: ["isn't","aren't","hasn't"], a: 0, tag: "there is" },
    { q: "I ___ swim. I'm a good swimmer.", opts: ["can","can't","am"], a: 0, tag: "can" },
    { q: "___ you speak Russian?", opts: ["Do","Can","Are"], a: 1, tag: "can" },
    { q: "My grandma can ___ very well.", opts: ["cooks","cook","cooking"], a: 1, tag: "can" },
    { q: "Can he ride a bike? – No, he ___.", opts: ["doesn't","isn't","can't"], a: 2, tag: "can" },
    { q: "My father ___ in a bank.", opts: ["work","works","working"], a: 1, tag: "present simple" },
    { q: "She ___ like fish.", opts: ["don't","doesn't","isn't"], a: 1, tag: "present simple" },
    { q: "___ they live in Tashkent?", opts: ["Do","Does","Are"], a: 0, tag: "present simple" },
    { q: "Ali ___ his homework every evening.", opts: ["do","does","doing"], a: 1, tag: "present simple" },
    { q: "Does your mum drive? – Yes, she ___.", opts: ["do","does","is"], a: 1, tag: "present simple" },
    { q: "Look! The children ___ in the garden.", opts: ["play","are playing","plays"], a: 1, tag: "present continuous" },
    { q: "I ___ watching TV now. I'm reading.", opts: ["don't","am not","not"], a: 1, tag: "present continuous" },
    { q: "What ___ you doing?", opts: ["are","do","is"], a: 0, tag: "present continuous" },
    { q: "Is she sleeping? – No, she ___.", opts: ["doesn't","isn't","not"], a: 1, tag: "present continuous" },
    { q: "My dad usually works in an office, but today he ___ from home.", opts: ["works","is working","work"], a: 1, tag: "present continuous" },
    { q: "I ___ at home yesterday.", opts: ["was","were","am"], a: 0, tag: "was were" },
    { q: "We ___ at the park last Sunday.", opts: ["was","were","are"], a: 1, tag: "was were" },
    { q: "___ the film good?", opts: ["Was","Were","Did"], a: 0, tag: "was were" },
    { q: "They ___ at school yesterday. They were ill.", opts: ["wasn't","weren't","didn't"], a: 1, tag: "was were" },
    { q: "Last weekend I ___ my grandparents.", opts: ["visit","visited","visiting"], a: 1, tag: "past simple" },
    { q: "She ___ to the cinema yesterday.", opts: ["go","goes","went"], a: 2, tag: "past simple" },
    { q: "We didn't ___ TV last night.", opts: ["watch","watched","watching"], a: 0, tag: "past simple" },
    { q: "___ you play football yesterday?", opts: ["Do","Did","Were"], a: 1, tag: "past simple" },
    { q: "He ___ a new phone last month.", opts: ["buyed","bought","buys"], a: 1, tag: "past simple" },
    { q: "I ___ my homework. I forgot!", opts: ["didn't do","don't did","didn't did"], a: 0, tag: "past simple" },
    { q: "An elephant is ___ than a horse.", opts: ["big","bigger","more big"], a: 1, tag: "comparatives" },
    { q: "This book is ___ than that one.", opts: ["interestinger","more interesting","most interesting"], a: 1, tag: "comparatives" },
    { q: "Today is ___ than yesterday.", opts: ["hotter","hoter","more hot"], a: 0, tag: "comparatives" },
    { q: "My bag is ___ than your bag.", opts: ["heavyer","heavier","more heavy"], a: 1, tag: "comparatives" },
    { q: "The cat is ___ the table. It's sleeping there.", opts: ["under","at","to"], a: 0, tag: "prepositions" },
    { q: "My birthday is ___ May.", opts: ["on","in","at"], a: 1, tag: "prepositions" },
    { q: "The party is ___ Saturday.", opts: ["on","in","at"], a: 0, tag: "prepositions" },
    { q: "School starts ___ eight o'clock.", opts: ["on","in","at"], a: 2, tag: "prepositions" },
    { q: "The shop is open ___ 9 a.m. until 6 p.m.", opts: ["from","at","in"], a: 0, tag: "prepositions" },
    { q: "___ is your teacher? – Mr Karimov.", opts: ["What","Who","Where"], a: 1, tag: "questions" },
    { q: "___ do you live? – In Chilanzar.", opts: ["Where","When","Who"], a: 0, tag: "questions" },
    { q: "___ do you get up? – At seven.", opts: ["What","What time","Where"], a: 1, tag: "questions" },
    { q: "___ do you like English? – Because it's fun.", opts: ["Why","What","How"], a: 0, tag: "questions" },
    { q: "___ often do you go swimming?", opts: ["What","How","When"], a: 1, tag: "questions" },
    { q: "I like ___ to music.", opts: ["listen","listening","listens"], a: 1, tag: "like ing" },
    { q: "She doesn't like ___ the dishes.", opts: ["washing","wash","washes"], a: 0, tag: "like ing" },
    { q: "I'm good at ___.", opts: ["draw","drawing","draws"], a: 1, tag: "like ing" },
    { q: "This is Ali. ___ sister is a doctor.", opts: ["His","Her","He"], a: 0, tag: "pronouns" },
    { q: "Where's Sara? I can't see ___.", opts: ["she","her","hers"], a: 1, tag: "pronouns" },
    { q: "This is my ___ room.", opts: ["brothers","brother's","brother"], a: 1, tag: "pronouns" },
    { q: "We love our grandma. She always helps ___.", opts: ["we","our","us"], a: 2, tag: "pronouns" },
    { q: "Is there ___ milk in the fridge?", opts: ["a","any","many"], a: 1, tag: "some any" },
    { q: "There are ___ apples on the table.", opts: ["some","any","a"], a: 0, tag: "some any" },
    { q: "How ___ sugar do you want?", opts: ["many","much","any"], a: 1, tag: "some any" },
    { q: "How ___ brothers have you got?", opts: ["much","many","some"], a: 1, tag: "some any" },
    { q: "I ___ have breakfast. I never forget.", opts: ["always","never","sometimes not"], a: 0, tag: "frequency" },
    { q: "Choose the correct sentence.", opts: ["She goes often to the park.","She often goes to the park.","Often she goes the park."], a: 1, tag: "frequency" },
    { q: "He is ___ late. He's never on time!", opts: ["always","never","sometimes"], a: 0, tag: "frequency" },
    { q: "___ I open the window? It's hot.", opts: ["Can","Do","Am"], a: 0, tag: "requests" },
    { q: "Let's ___ to the park!", opts: ["go","going","goes"], a: 0, tag: "requests" },
    { q: "___ we have pizza tonight?", opts: ["Shall","Let's","Do we"], a: 0, tag: "requests" },
    { q: "Nice to meet you. – ___", opts: ["Nice to meet you, too.","I'm fine.","Yes, please."], a: 0, tag: "replies" },
    { q: "How are you? – ___", opts: ["I'm twelve.","I'm fine, thanks.","I'm a student."], a: 1, tag: "replies" },
    { q: "I'm sorry I'm late. – ___", opts: ["That's OK.","You're welcome.","Yes, please."], a: 0, tag: "replies" },
    { q: "You can buy medicine at the ___.", opts: ["chemist","library","station"], a: 0, tag: "places" },
    { q: "You can get money at the ___.", opts: ["bank","museum","park"], a: 0, tag: "places" },
    { q: "You can see old things at the ___.", opts: ["museum","café","chemist"], a: 0, tag: "places" },
    { q: "Which one is a drink?", opts: ["juice","bread","cheese"], a: 0, tag: "food" },
    { q: "Which one is a vegetable?", opts: ["carrot","banana","chicken"], a: 0, tag: "food" },
    { q: "Can I have a ___ of water, please?", opts: ["glass","piece","slice"], a: 0, tag: "food" },
    { q: "7:30 – It's ___.", opts: ["half past seven","half to seven","seven past half"], a: 0, tag: "time" },
    { q: "8:45 – It's ___.", opts: ["quarter past eight","quarter to nine","quarter to eight"], a: 1, tag: "time" },
    { q: "The day after Monday is ___.", opts: ["Sunday","Tuesday","Wednesday"], a: 1, tag: "time" },
    { q: "The twelfth month is ___.", opts: ["November","December","January"], a: 1, tag: "time" },
    { q: "Which number is 'forty'?", opts: ["14","40","44"], a: 1, tag: "spelling" },
    { q: "Which spelling is correct?", opts: ["Wensday","Wednesday","Wendsday"], a: 1, tag: "spelling" },
    { q: "Which spelling is correct?", opts: ["beautiful","beatiful","beautifull"], a: 0, tag: "spelling" },
    { q: "Which number is 'thirteen'?", opts: ["30","13","33"], a: 1, tag: "spelling" }
  ]
};

(function (L) {
  var l = L.listening, r = L.reading;
  L.writingWords = 40;
  L.parts = {
    l1: { sec: 'listening', type: 'dlgs-mcq', name: 'Listening 1', short: 'Where are they?', instr: 'Listen to the dialogues. Where are these people? Choose the correct answer.', src: l.s1, n: 5, q: 'Where are these people?' },
    l2: { sec: 'listening', type: 'dlgs-pic', name: 'Listening 2', short: 'Choose the picture', instr: 'Listen and choose the correct picture.', src: l.s2, n: 5 },
    l3: { sec: 'listening', type: 'form', name: 'Listening 3', short: 'Write words or numbers', instr: 'Listen and write no more than two words or numbers.', src: l.s3 },
    l4: { sec: 'listening', type: 'match', name: 'Listening 4', short: 'Match the people', instr: "Listen and choose the correct letter. There are some letters you don't need.", src: l.s4 },
    r1: { sec: 'reading', type: 'text-tf', name: 'Reading 1', short: 'True or False', instr: 'Read the text. Choose True or False.', src: r.p1 },
    r2: { sec: 'reading', type: 'text-gap', name: 'Reading 2', short: 'One word from the text', instr: 'Read the text again. Complete the sentences with ONE word from the text.', src: r.p2 },
    r3: { sec: 'reading', type: 'replies', name: 'Reading 3', short: 'Choose the best answer', instr: 'Read the sentences and choose the best answer.', src: r.p3, n: 6, who: 'Peter' },
    r4: { sec: 'reading', type: 'story-box', name: 'Reading 4', short: 'Words from the box', instr: 'Read the story and choose a word from the box.', src: r.p4 }
  };
  L.mock = { listening: ['l1', 'l2', 'l3', 'l4'], reading: ['r1', 'r2', 'r3', 'r4'] };
  L.drillPart = { detail: 'r1', spelling: 'l3', story: 'r4' };
})(window.LEVEL);

// Vocabulary by unit (from the centre's Beginner vocabulary tests, Units 1–20)
(function (L) {
  var T = { '1-2': 'countries, family, things', '3-4': 'rooms, school things, clothes', '5-6': 'abilities, food', '7-8': 'school, daily routine, time', '9-10': 'sports and clubs', '11-12': 'entertainment and jobs', '13-14': 'places and transport', '15-16': 'clothes and shopping', '17-18': 'places and weather', '19-20': 'seasons, concerts, animals' };
  L.vocab = [];
  for (var u in T) L.tags['w' + u] = 'Words · Units ' + u.replace('-', '–') + ' (' + T[u] + ')';
  function V(u, q, o, a) { L.vocab.push({ q: q, opts: o, a: a, tag: 'w' + u }); }
  var odd = 'Odd one out: which word is different?';
  V('1-2', "I'm from Italy. I'm ___.", ["Italy","Italian","Italish"], 1);
  V('1-2', "They are from China. They are ___.", ["Chinese","Chinish","China"], 0);
  V('1-2', "He is from ___. He is Russian.", ["Russian","Russia","Rush"], 1);
  V('1-2', "My mother and father are my ___.", ["children","parents","brothers"], 1);
  V('1-2', "I'm very ___. Let's eat something.", ["hungry","small","tired"], 0);
  V('1-2', "Look at your ___. What time is it?", ["bag","photo","watch"], 2);
  V('1-2', "The opposite of 'old' is ___.", ["dirty","new","tired"], 1);
  V('1-2', odd, ["dad","mum","teacher","brother"], 2);
  V('3-4', "I watch TV in the ___.", ["bathroom","living room","hall"], 1);
  V('3-4', "The fridge is in the ___.", ["kitchen","garden","bedroom"], 0);
  V('3-4', "The books are on the ___.", ["chair","shelf","window"], 1);
  V('3-4', "I listen to music with my ___.", ["headphones","pen","ball"], 0);
  V('3-4', "I keep my things in my ___.", ["book","bag","clock"], 1);
  V('3-4', "I wear a ___ when it's cold.", ["coat","shorts","T-shirt"], 0);
  V('3-4', "He's wearing ___ shoes.", ["black","table","homework"], 0);
  V('3-4', odd, ["TV","computer","bed","scarf"], 3);
  V('5-6', "🎸 I can play the ___.", ["piano","guitar","drums"], 1);
  V('5-6', "🏇 I can ride a ___.", ["bike","horse","car"], 1);
  V('5-6', "We buy some ___ to make a salad.", ["biscuits","tomatoes","lemonade"], 1);
  V('5-6', "We drink ___ at the party.", ["lemonade","rice","cheese"], 0);
  V('5-6', "My mum bakes two ___ for my birthday.", ["cakes","rices","cheeses"], 0);
  V('5-6', "A bird ___ swim underwater.", ["can","can't","is"], 1);
  V('5-6', "There is a clock ___ the wall.", ["on","under","in"], 0);
  V('7-8', "I usually ___ at 7 o'clock.", ["get up","go to bed","have dinner"], 0);
  V('7-8', "Zilola writes in her ___ at school.", ["notebook","lunch","bus"], 0);
  V('7-8', "We ___ at 12 o'clock.", ["have lunch","get up","have breakfast"], 0);
  V('7-8', "9:30 is ___.", ["half past nine","nine fifteen","half past ten"], 0);
  V('7-8', "5:45 is ___.", ["quarter past five","quarter to six","half past five"], 1);
  V('7-8', odd, ["maths","English","rice","history"], 2);
  V('7-8', odd, ["breakfast","lunch","dinner","football"], 3);
  V('9-10', "🏊 💦 is ___.", ["swimming","dancing","judo"], 0);
  V('9-10', "You learn acting on stage in ___.", ["drama","yoga","music"], 0);
  V('9-10', "You stretch and relax your body in ___.", ["basketball","yoga","football"], 1);
  V('9-10', "I like going on a ___ with my friends in the park.", ["picnic","judo","cooking"], 0);
  V('9-10', odd, ["tennis","football","swimming","pizza"], 3);
  V('11-12', "A person who writes news stories is a ___.", ["nurse","journalist","farmer"], 1);
  V('11-12', "A person who stops fires is a ___.", ["firefighter","waiter","musician"], 0);
  V('11-12', "A group of people making music together is a ___.", ["band","concert","fan"], 0);
  V('11-12', "My uncle works on a farm. He is a ___.", ["farmer","doctor","photographer"], 0);
  V('11-12', "A ___ takes pictures.", ["footballer","photographer","nurse"], 1);
  V('11-12', odd, ["doctor","waiter","journalist","guitar"], 3);
  V('13-14', "You wait for your train at the ___.", ["station","cinema","supermarket"], 0);
  V('13-14', "We buy food at the ___.", ["supermarket","hospital","bank"], 0);
  V('13-14', "The ___ is a place to see films.", ["museum","cinema","park"], 1);
  V('13-14', "A ___ carries people in the air.", ["tram","coach","plane"], 2);
  V('13-14', "You get money at the ___.", ["bank","park","coach"], 0);
  V('13-14', odd, ["taxi","bus","train","banana"], 3);
  V('15-16', "You wear ___ on your feet when it rains.", ["boots","glasses","perfume"], 0);
  V('15-16', "I brush my teeth with a ___.", ["toothbrush","rucksack","diary"], 0);
  V('15-16', "An ___ protects you from the rain.", ["umbrella","T-shirt","stamp"], 0);
  V('15-16', "___ help people see better.", ["Glasses","Scissors","Stamps"], 0);
  V('15-16', "Don't forget to buy a ___ for your friend's birthday!", ["gift","glass","gate"], 0);
  V('15-16', odd, ["trousers","jeans","skirt","perfume"], 3);
  V('17-18', "Ali can swim in the ___.", ["sea","forest","desert"], 0);
  V('17-18', "A lot of trees grow in a ___.", ["river","forest","beach"], 1);
  V('17-18', "December, January and February are in ___.", ["summer","winter","spring"], 1);
  V('17-18', "Today is ___ than yesterday.", ["colder","more cold","coldest"], 0);
  V('17-18', "Tashkent is ___ than Jizzakh.", ["biger","bigger","more big"], 1);
  V('17-18', odd, ["rain","snow","sun","trousers"], 3);
  V('19-20', "It gives us light and makes us hot.", ["the moon","the sun","the snow"], 1);
  V('19-20', "You go here to listen to live music.", ["a concert","a zoo","a forest"], 0);
  V('19-20', "A ___ has black and white stripes.", ["zebra","giraffe","crocodile"], 0);
  V('19-20', "It often ___ in winter.", ["snows","sunny","hot"], 0);
  V('19-20', "The music was very ___ at the concert.", ["loud","tall","cold"], 0);
  V('19-20', odd, ["elephant","crocodile","giraffe","train"], 3);
  L.real = [{
    name: 'Sample test', file: 'audio/beginner-sample.mp3', marks: [],
    sections: [
      { instr: 'Section 1. Listen to the dialogues. Where are these people? Choose the correct answer.', items: [
        { q: 'Where are these people?', opts: ['at the station', 'in a café', 'at a hotel'], a: 1, tag: 'places' },
        { q: 'Where are these people?', opts: ['at the chemist', 'at a shoe shop', 'at a clothes shop'], a: 2, tag: 'places' },
        { q: 'Where are these people?', opts: ['at the post office', 'at the station', 'at the police station'], a: 1, tag: 'places' },
        { q: 'Where are these people?', opts: ['at the tourist information office', 'in the park', 'in the classroom'], a: 0, tag: 'places' },
        { q: 'Where are these people?', opts: ['in a restaurant', 'at a hotel', 'at a café'], a: 1, tag: 'places' } ] },
      { instr: 'Section 2. Choose the correct picture.', items: [
        { q: 'Which book does Fred read?', img: 'img/beg-sample-6.jpg', n: 3, a: 0, tag: 'detail' },
        { q: 'What did Paul buy?', img: 'img/beg-sample-7.jpg', n: 3, a: 1, tag: 'detail' },
        { q: 'What TV programmes does Jim like?', img: 'img/beg-sample-8.jpg', n: 3, a: 0, tag: 'detail' },
        { q: 'What would Sally like to eat?', img: 'img/beg-sample-9.jpg', n: 3, a: 1, tag: 'food' },
        { q: 'What does Jill want to do today?', img: 'img/beg-sample-10.jpg', n: 3, a: 1, tag: 'detail' } ] },
      { instr: 'Section 3. Listen and write no more than two words or numbers.', title: 'Tennis competition. Full name: Betty Barratt', items: [
        { q: 'Age: ___', accept: ['10', 'ten', '10 years', 'ten years'], tag: 'spelling' },
        { q: 'Address: 17 ___ Street', accept: ['randall'], tag: 'spelling' },
        { q: 'Phone number: ___', accept: ['810334', '810 334'], tag: 'spelling' },
        { q: 'Years of tennis: ___', accept: ['4', 'four', '4 years', 'four years'], tag: 'spelling' },
        { q: 'Time preferred: ___', accept: ['afternoons', 'the afternoons', 'afternoon', 'the afternoon'], tag: 'time' } ] },
      { instr: "Section 4. Tony's mother talked about food with her friends at work today. Which food does each person like eating? Choose the correct letter. There are some letters you don't need.", img: 'img/beg-sample-food.jpg', example: 'Example: Bill = D', items: [
        { q: 'Mary', n: 8, a: 4, tag: 'food' }, { q: 'Robert', n: 8, a: 6, tag: 'food' }, { q: 'Alex', n: 8, a: 0, tag: 'food' },
        { q: 'Ben', n: 8, a: 2, tag: 'food' }, { q: 'Katy', n: 8, a: 7, tag: 'food' } ] }
    ]
  }];
})(window.LEVEL);
