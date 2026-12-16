// Pre-Intermediate final exam practice. Original questions in the exam format.
// Format: Listening 20 (pictures 5, MCQ 5, T/F 5, gap fill 5), Reading 20 (signs 3, T/F/NG 5, MCQ 5, choose the word 7),
// Writing 60-70 words, Speaking (B1 Preliminary style: interview, photo, discussion).
window.LEVEL = {
  id: "pre-intermediate",
  name: "Pre-Intermediate",
  pass: 65,
  time: { listening: 25, reading: 30, writing: 25 },
  writingWords: 60,
  writingLabel: "60–70",
  writingLink: "and, but, because, so, however, also, first, then",
  tags: {
    "present perfect": "Present perfect / past simple",
    "past": "Past simple / continuous / used to",
    "future": "will / going to / present continuous",
    "conditionals": "If … (first and second conditional)",
    "modals": "must / have to / should / might / can",
    "comparatives": "Comparatives and superlatives",
    "passive": "Passive (is made / was built)",
    "reported": "Reported speech",
    "relative": "who / which / where / that",
    "verb patterns": "-ing or to + verb",
    "quantifiers": "too / enough / much / many / few",
    "prepositions": "Prepositions and time words",
    "linkers": "although / however / so / because / when",
    "vocab": "Words and collocations",
    "signs": "Signs, notes and messages",
    "detail": "Reading and listening for detail",
    "not given": "True / False / Not given",
    "gist": "Main idea and best title",
    "numbers": "Times, prices, numbers you hear"
  },

  listening: {
    // Section 1: picture questions
    s1: [
      { q: "How will Sophie get to the airport?", dlg: [["A","Are you taking a taxi to the airport tomorrow, Sophie?"],["B","No, they're too expensive. I thought about the bus, but it takes two hours. My brother has offered to drive me, so that's what I'm doing."]], opts: ["🚕 taxi","🚌 bus","🚗 car"], a: 2, tag: "future" },
      { q: "What time does the museum close on Saturdays?", dlg: [["A","Excuse me, is the museum open until six?"],["B","From Monday to Friday it closes at six, yes. But on Saturdays we close earlier, at half past four."]], opts: ["🕕 6.00","🕓 4.30","🕟 4.30 pm Sunday"], a: 1, tag: "numbers" },
      { q: "How much did Adam pay for his jacket?", dlg: [["A","I love your jacket, Adam. Was it expensive?"],["B","It was eighty pounds in the shop window, but they gave me twenty-five percent off, so I paid sixty."]], opts: ["£80","£60","£25"], a: 1, tag: "numbers" },
      { q: "What did Ella do on Saturday afternoon?", dlg: [["A","Did you go to the cinema on Saturday, Ella?"],["B","We were going to, but my friend was ill. So I went to the pool instead. In the evening I just read a book."]], opts: ["🎬 cinema","🏊 swimming","📖 reading"], a: 1, tag: "past" },
      { q: "Which pet has Tom's family got?", dlg: [["A","Have you still got that big dog, Tom?"],["B","No, we gave him to my uncle because he lives on a farm. We've got a rabbit now. My sister wanted a cat, but Dad's allergic."]], opts: ["🐕 dog","🐇 rabbit","🐈 cat"], a: 1, tag: "present perfect" },
      { q: "What will the weather be like at the weekend?", dlg: [["A","Do you think it'll rain on Saturday?"],["B","The forecast says it'll be cloudy on Saturday morning, but sunny for the rest of the weekend."],["A","Great, so no umbrella!"]], opts: ["🌧️ rain","☀️ sunny","❄️ snow"], a: 1, tag: "future" },
      { q: "Where is the man's phone?", dlg: [["A","I can't find my phone anywhere. Is it on the table?"],["B","No. Did you leave it in your jacket?"],["A","I've checked. Oh, here it is, it was under the sofa cushion!"]], opts: ["🧥 in the jacket","🛋️ under the cushion","🪑 on the table"], a: 1, tag: "detail" },
      { q: "What is Mia going to study at university?", dlg: [["A","So, Mia, are you going to study medicine like your mum?"],["B","No way! I'm not good with blood. I'm going to study law. My brother studies engineering."]], opts: ["🩺 medicine","⚖️ law","⚙️ engineering"], a: 1, tag: "future" },
      { q: "What did the boy lose?", dlg: [["A","You look worried. What's wrong?"],["B","I've lost my wallet. I had it on the bus. Luckily my keys and my phone are still in my bag."]], opts: ["🔑 keys","👛 wallet","📱 phone"], a: 1, tag: "present perfect" },
      { q: "Which sport does Lisa do now?", dlg: [["A","Do you still play tennis, Lisa?"],["B","I used to play every week, but I stopped last year. Now I do yoga. My brother plays basketball."]], opts: ["🎾 tennis","🧘 yoga","🏀 basketball"], a: 1, tag: "past" },
      { q: "When is the party?", dlg: [["A","Is Jack's party on Friday?"],["B","It was going to be on Friday, but his parents are away, so it's on Saturday the twelfth now."]], opts: ["Friday 11th","Saturday 12th","Sunday 13th"], a: 1, tag: "numbers" },
      { q: "What will the woman buy?", dlg: [["A","Can I help you?"],["B","I'd like a cake for my daughter's birthday. Not chocolate, she doesn't like it. Maybe a strawberry cake?"],["A","We've only got lemon today."],["B","OK, I'll take a lemon one then."]], opts: ["🍫 chocolate","🍓 strawberry","🍋 lemon"], a: 2, tag: "detail" }
    ],
    // Section 2: one conversation, 5 MCQ
    s2: [
      { title: "A school trip", intro: "You will hear Sam talking to his friend Kate about a school trip.", dlg: [
          ["A","Kate, are you going on the school trip to the science museum?"],["B","I haven't decided yet. It's quite expensive, thirty pounds."],
          ["A","That includes lunch and the bus, though. And there's a special show about space."],["B","Really? I didn't know that. I love space. But I've got a basketball match that Friday afternoon."],
          ["A","The bus comes back at two. What time is your match?"],["B","At four. So I'll be back in time. OK, I'll ask my parents tonight."],
          ["A","Great. Mr Lee said we have to give him the money by Wednesday."],["B","Wednesday? That's soon! I'd better ask them today then."]],
        qs: [
          { q: "Why hasn't Kate decided about the trip?", opts: ["She thinks it costs a lot.","She doesn't like museums.","She is busy all day."], a: 0, tag: "detail" },
          { q: "What does the price include?", opts: ["only the bus","the bus and lunch","lunch and a T-shirt"], a: 1, tag: "detail" },
          { q: "What makes Kate more interested?", opts: ["the lunch","her friends are going","a show about space"], a: 2, tag: "detail" },
          { q: "What time is Kate's match?", opts: ["at 2.00","at 4.00","at 3.00"], a: 1, tag: "numbers" },
          { q: "When will Kate ask her parents?", opts: ["today","on Wednesday","on Friday"], a: 0, tag: "future" }] },
      { title: "A new café", intro: "You will hear Laura talking to her friend Mark about a new café.", dlg: [
          ["A","Mark, have you been to that new café on King Street?"],["B","Not yet. Is it good?"],
          ["A","It's lovely. It's in an old bookshop, so there are books everywhere. You can read while you drink your coffee."],
          ["B","Sounds nice. Is it expensive?"],["A","The drinks are about the same as other places, but the cakes are a bit pricey. The carrot cake is worth it, though."],
          ["B","Is it busy?"],["A","At lunchtime it's packed, so I'd go in the morning. They open at eight."],
          ["B","Let's go on Saturday then. Nine o'clock?"],["A","I've got a dentist's appointment at nine. Let's say ten."]],
        qs: [
          { q: "What is special about the café?", opts: ["It's very big.","It used to be a bookshop.","It sells books cheaply."], a: 1, tag: "detail" },
          { q: "What does Laura say about the prices?", opts: ["Everything is cheap.","The cakes cost quite a lot.","The coffee is expensive."], a: 1, tag: "detail" },
          { q: "Laura recommends", opts: ["the carrot cake","the chocolate cake","the sandwiches"], a: 0, tag: "detail" },
          { q: "When is the best time to go?", opts: ["at lunchtime","in the evening","in the morning"], a: 2, tag: "detail" },
          { q: "What time will they meet?", opts: ["at 8.00","at 9.00","at 10.00"], a: 2, tag: "numbers" }] },
      { title: "Choosing a phone", intro: "You will hear Ben talking to his sister Amy about buying a new phone.", dlg: [
          ["A","Amy, I need a new phone. Mine keeps switching off."],["B","How long have you had it?"],["A","About four years."],
          ["B","Then it's time! What do you need it for? Games?"],["A","Not really. I mostly take photos, so the camera is the most important thing."],
          ["B","What about the Nova 5? It's got a brilliant camera."],["A","It's three hundred pounds. I've only saved two hundred."],
          ["B","You could wait for the sales in January. It might be cheaper then."],["A","I suppose so. Or I could buy a second-hand one now."],
          ["B","I wouldn't. My friend bought one online and it broke after a week."]],
        qs: [
          { q: "What is the problem with Ben's phone?", opts: ["The screen is broken.","It turns off by itself.","It's too slow for games."], a: 1, tag: "detail" },
          { q: "What does Ben mainly use his phone for?", opts: ["games","music","photos"], a: 2, tag: "detail" },
          { q: "How much money has Ben saved?", opts: ["£200","£300","£400"], a: 0, tag: "numbers" },
          { q: "Amy suggests that Ben should", opts: ["borrow money.","wait for the sales.","buy the Nova 5 now."], a: 1, tag: "modals" },
          { q: "What does Amy think about second-hand phones?", opts: ["They are a good idea.","They can be a problem.","They are too expensive."], a: 1, tag: "gist" }] }
    ],
    // Section 3: one conversation, True / False
    s3: [
      { title: "Making plans", intro: "Listen to Ben and Lily making plans.", dlg: [
          ["A","Hi Lily. Do you want to go to the new climbing centre this week?"],["B","I'd love to. Are you free tomorrow evening?"],
          ["A","No, I've got football training tomorrow. What about Wednesday?"],["B","I'm visiting my grandmother on Wednesday. Thursday?"],
          ["A","Thursday's fine. I'm going to the dentist on Friday afternoon, so Thursday is better anyway."],
          ["B","Great. How will we get there?"],["A","My dad can drive us. I'll pick you up at half past seven."],["B","Perfect, see you then!"]],
        qs: [["Ben is busy tomorrow evening.", true, "detail"], ["Lily is free on Wednesday.", false, "detail"], ["They decided to meet on Thursday.", true, "future"], ["Ben is going to the dentist on Friday morning.", false, "future"], ["Ben will pick Lily up at 7.30.", true, "numbers"]] },
      { title: "A weekend job", intro: "Listen to Rosa telling her friend about her weekend job.", dlg: [
          ["A","How's the new job, Rosa?"],["B","Really good! I've been at the bakery for three weeks now."],
          ["A","What time do you start?"],["B","Six in the morning! I have to make the bread before the shop opens at seven."],
          ["A","That's early. Do you work on Sundays too?"],["B","No, only Saturdays. On Sundays the bakery is closed."],
          ["A","Is the pay good?"],["B","It's not bad. And I can take home any cakes that we don't sell. My brother loves that!"],
          ["A","Do you want to work there in the summer?"],["B","Maybe. The owner asked me, but I might go to my cousin's in Spain."]],
        qs: [["Rosa started the job three months ago.", false, "present perfect"], ["The bakery opens at seven.", true, "numbers"], ["Rosa works on Saturdays and Sundays.", false, "detail"], ["Rosa can take home cakes that aren't sold.", true, "detail"], ["Rosa has decided to work there in the summer.", false, "modals"]] },
      { title: "A lost bag", intro: "Listen to a man talking to a woman at a train station.", dlg: [
          ["A","Excuse me, I left my bag on the train from Oxford this morning."],["B","What time did the train arrive?"],
          ["A","At nine fifteen. I was sitting in the last carriage."],["B","What does the bag look like?"],
          ["A","It's a small black backpack. My laptop is in it, and a blue umbrella."],
          ["B","Let me check. Yes, a cleaner found a black backpack. But there was no umbrella in it."],
          ["A","That doesn't matter. Is the laptop there?"],["B","Yes, it is. Can you show me some ID, please?"],["A","Here's my driving licence."]],
        qs: [["The man's train came from Oxford.", true, "detail"], ["The train arrived at 9.50.", false, "numbers"], ["The man's bag is a large suitcase.", false, "detail"], ["The umbrella was found with the bag.", false, "passive"], ["The man shows his driving licence.", true, "detail"]] }
    ],
    // Section 4: gap fill, one word or number
    s4: [
      { title: "Riverside Summer Sports Camp", intro: "Listen to information about a sports camp. Write ONE word or a number.", dlg: [
          ["A","Welcome to the Riverside Summer Sports Camp. Please register at the main reception when you arrive."],
          ["A","Our junior camp is for children from nine to thirteen years old. It takes place in the sports hall, and the main activity this year is basketball."],
          ["A","The senior camp is for students aged fourteen to seventeen. They will meet at the swimming pool."],
          ["A","The camp costs forty-five pounds a week, and that includes lunch."],
          ["A","On the last day, there is a sports show for parents. It starts at two thirty in the afternoon."]],
        fields: [["Junior camp: age","___ to 13",["9","nine"]],["Main activity","___",["basketball"]],["Senior camp: age 14 to","___",["17","seventeen"]],["Price per week","£___",["45","forty five","forty-five"]],["Sports show starts at","___ pm",["2.30","2:30","two thirty","230"]]], tag: "numbers" },
      { title: "City Photography Competition", intro: "Listen to information about a photography competition. Write ONE word or a number.", dlg: [
          ["A","Our city photography competition is open to everyone, but this year the theme is nature. Please don't send photos of buildings or people."],
          ["A","There are two groups. The first is for young people aged twelve to eighteen. The second is for adults over eighteen."],
          ["A","You can send up to three photos. Please send them by email before the twentieth of May."],
          ["A","The winner gets a new camera, and their photo will be shown in the city library."],
          ["A","We will announce the winners on the radio on the first of June."]],
        fields: [["Theme","___",["nature"]],["Young people's group: age 12 to","___",["18","eighteen"]],["Maximum number of photos","___",["3","three"]],["Send photos before","___ May",["20","20th","twentieth","the 20th"]],["Winning photos shown in the city","___",["library"]]], tag: "detail" },
      { title: "Hill Park Food Festival", intro: "Listen to information about a food festival. Write ONE word or a number.", dlg: [
          ["A","The Hill Park Food Festival is back this weekend! It's open on Saturday and Sunday from ten in the morning."],
          ["A","There are more than sixty food stalls, with dishes from twenty different countries."],
          ["A","Tickets are eight pounds for adults. Children under twelve come in free."],
          ["A","Don't miss the cooking competition in the big tent at four o'clock on Saturday."],
          ["A","Please don't come by car. There is no parking. Take the number fifteen bus from the city centre."]],
        fields: [["Open from","___ am",["10","ten"]],["Number of countries","___",["20","twenty"]],["Adult ticket","£___",["8","eight"]],["Cooking competition: in the big","___",["tent"]],["Take bus number","___",["15","fifteen"]]], tag: "numbers" }
    ]
  },

  reading: {
    // Part 1: signs, notes, messages
    signs: [
      { sign: "SWIMMING POOL\nChildren under 8 must be with an adult at all times.", opts: ["Children under 8 can't swim here.","Young children need an adult with them.","Adults can't swim when children are in the pool."], a: 1, tag: "signs" },
      { sign: "To: Max\nFrom: Dan\nThe match is now on Sunday, not Saturday. Same time. Can you tell Leo? I don't have his number.", opts: ["Dan wants Max to give a message to Leo.","Dan wants Leo's phone number.","The match time has changed."], a: 0, tag: "signs" },
      { sign: "SALE\nAll winter coats half price.\nT-shirts and jeans: normal prices.", opts: ["Everything in the shop is cheaper.","Coats cost less than usual.","Jeans are half price."], a: 1, tag: "signs" },
      { sign: "Library books must be returned within 14 days.\nLate books: 20p per day.", opts: ["You can keep books for two weeks without paying.","You pay 20p to borrow a book.","The library is closed for 14 days."], a: 0, tag: "signs" },
      { sign: "Mum,\nI've taken the car to the garage. They'll phone you when it's ready. I'll be home by six.\nAnna", opts: ["Anna is asking Mum to collect the car.","The garage will call Mum.","Anna will phone Mum at six."], a: 1, tag: "signs" },
      { sign: "Please do not leave bags on the seats.\nOther passengers may need them.", opts: ["You can't bring bags on the bus.","Keep your bag with you at all times.","Don't put your bag where someone could sit."], a: 2, tag: "signs" },
      { sign: "Café closed for repairs.\nOpen again on Monday 3rd.\nSorry for any problems!", opts: ["The café is closed every Monday.","The café will open again soon.","The café is closed for ever."], a: 1, tag: "signs" },
      { sign: "Hi Sara,\nThe concert tickets are sold out online, but you can still buy them at the door. Shall we meet there at 7?\nJo", opts: ["Jo has bought the tickets.","They can buy tickets when they arrive.","The concert has been cancelled."], a: 1, tag: "signs" },
      { sign: "SCHOOL GYM\nTrainers only. No outdoor shoes after this point.", opts: ["You must change your shoes before you go in.","You can't wear trainers in the gym.","Outdoor shoes are sold here."], a: 0, tag: "signs" },
      { sign: "Free delivery on all orders over £30.\nOrders under £30: £4.50 delivery.", opts: ["Delivery is always free.","You pay for delivery if you spend less than £30.","Every order costs £4.50 more."], a: 1, tag: "signs" },
      { sign: "Lift out of order.\nPlease use the stairs.\nWe apologise for the inconvenience.", opts: ["The stairs are closed.","The lift isn't working.","The lift is only for staff."], a: 1, tag: "signs" },
      { sign: "Tom,\nYour cousin called. She can't come on Friday, but she might come next week. Call her back after 5.\nDad", opts: ["Tom's cousin is definitely coming next week.","Tom should phone his cousin in the evening.","Dad will call the cousin back."], a: 1, tag: "signs" }
    ],
    // Part 2: True / False / Not given
    p2: [
      { title: "The boy who built a bike shop", text: [["","When Ali Hassan was eleven, his bike broke and his parents couldn't afford a new one. So he decided to fix it himself. He watched online videos and borrowed tools from his neighbour. It took him two weeks, but in the end the bike worked perfectly."],["","Soon his friends started bringing their broken bikes to him. At first he fixed them for free, but later he started asking for a small amount of money. By the time he was sixteen, he had saved enough to rent a small garage."],["","Today Ali is twenty-two and owns a bike shop with three workers. He still repairs bikes himself every Saturday. \"It's the part of the job I enjoy most,\" he says."]],
        qs: [["Ali's parents bought him a new bike when he was eleven.", false, "detail"], ["Ali learned how to repair bikes from videos.", true, "detail"], ["Ali's neighbour also repaired bikes.", "ng", "not given"], ["Ali always charged his friends money.", false, "detail"], ["Ali enjoys repairing bikes more than other parts of his job.", true, "detail"]] },
      { title: "The village that gave up cars", text: [["","Five years ago, the small village of Leda decided to stop cars from driving through its centre. Many people were against the idea at first, especially shop owners, who thought they would lose customers."],["","The village turned the main street into a garden with trees, benches and a playground. People now walk or cycle to the shops, and there is a car park at the edge of the village."],["","Surprisingly, the shops are now busier than before, because people spend more time in the centre. The air is cleaner, and children can play safely in the street. Other villages in the area are now planning to do the same."]],
        qs: [["Everyone in Leda liked the idea immediately.", false, "detail"], ["Shop owners were worried about the change.", true, "detail"], ["The garden cost a lot of money.", "ng", "not given"], ["The shops have fewer customers now.", false, "comparatives"], ["Some other villages want to stop cars too.", true, "detail"]] },
      { title: "A teenage chef", text: [["","Fifteen-year-old Nadia Rahimi has been cooking since she was seven. She learned from her grandmother, who taught her traditional dishes from Afghanistan."],["","Last year, Nadia entered a national cooking competition for young people. She made a rice dish with lamb and dried fruit. The judges said it was the best dish they had tasted in the competition, and she won first prize."],["","The prize was a week working in a famous restaurant in London. Nadia says she learned a lot there, but she missed her grandmother's kitchen. She hopes to open her own restaurant one day."]],
        qs: [["Nadia started cooking at the age of seven.", true, "detail"], ["Nadia's mother taught her to cook.", false, "detail"], ["Nadia cooked a dish with lamb.", true, "detail"], ["Nadia's grandmother went with her to London.", "ng", "not given"], ["Nadia already has her own restaurant.", false, "detail"]] }
    ],
    // Part 3: text + multiple choice
    p3: [
      { title: "Jake's blog: my year without social media", text: [["","Last January I made a decision: no social media for a whole year. My friends laughed. \"You won't last a week,\" they said. To be honest, the first month was hard. I kept picking up my phone without thinking."],["","But slowly things changed. I started sleeping better, because I wasn't looking at a screen until midnight. I also had much more free time. I joined a running club and read twelve books, which is more than I'd read in the past three years together."],["","The hardest thing was missing invitations. My friends planned parties online, and sometimes I didn't know about them. So I asked them to text me instead. Now the year is over. Have I gone back? Yes, but I only use it for twenty minutes a day."]],
        qs: [
          { q: "How did Jake's friends react to his plan?", opts: ["They didn't believe he could do it.","They wanted to try it too.","They were angry with him."], a: 0, tag: "detail" },
          { q: "Why did Jake sleep better?", opts: ["He was running every day.","He stopped using screens late at night.","He went to bed earlier."], a: 1, tag: "detail" },
          { q: "What does Jake say about books?", opts: ["He has always read a lot.","He read more than in the three years before.","He read twelve books every month."], a: 1, tag: "comparatives" },
          { q: "What was the problem with invitations?", opts: ["He didn't hear about some events.","He had too many invitations.","His friends stopped inviting him."], a: 0, tag: "detail" },
          { q: "What is the best title for the blog?", opts: ["Why social media is dangerous","How to make new friends","What I learned from a year offline"], a: 2, tag: "gist" }] },
      { title: "The oldest market in town", text: [["","The Old Market on Bridge Street was built in 1850. For more than a hundred years, farmers came from nearby villages to sell fruit, vegetables and meat there. But in the 1980s, big supermarkets opened, and the market became quiet. Many stalls closed."],["","Then, ten years ago, a group of young people had an idea. They asked the town to let them use the empty stalls for free on Sundays. They sold handmade jewellery, second-hand clothes and street food."],["","Now the market is open every weekend and is one of the busiest places in town. Tourists visit it, and some of the old farmers have come back too. \"It feels alive again,\" says Mary Green, who has sold cheese there for forty years."]],
        qs: [
          { q: "What happened to the market in the 1980s?", opts: ["It was rebuilt.","It had fewer customers.","It moved to a new street."], a: 1, tag: "past" },
          { q: "The young people asked the town", opts: ["for money to open shops.","to use the stalls on Sundays.","to close the supermarkets."], a: 1, tag: "detail" },
          { q: "What did the young people sell?", opts: ["fruit and vegetables","cheese and meat","jewellery, clothes and food"], a: 2, tag: "detail" },
          { q: "Mary Green", opts: ["has worked at the market for a long time.","is one of the young people.","is a tourist."], a: 0, tag: "present perfect" },
          { q: "What is the text mainly about?", opts: ["how an old market became popular again","why supermarkets are better","the history of farming"], a: 0, tag: "gist" }] },
      { title: "Learning a language the fun way", text: [["","When Daria moved to Spain for work, she couldn't speak any Spanish. She tried language classes, but she found them boring. \"I was too tired after work to learn grammar,\" she says."],["","Then a colleague suggested watching Spanish TV series with Spanish subtitles. At first Daria understood almost nothing, but she kept going. She also started cooking Spanish recipes and singing along to Spanish songs in the car."],["","After a year, Daria could have long conversations with her neighbours. \"I still make mistakes,\" she says, \"but people don't mind. The important thing is not to be afraid of speaking.\" She now helps other new arrivals in her town."]],
        qs: [
          { q: "Why did Daria stop her language classes?", opts: ["They were too expensive.","She didn't enjoy them.","They were too far away."], a: 1, tag: "detail" },
          { q: "Who gave Daria the idea about TV series?", opts: ["a neighbour","a teacher","someone she worked with"], a: 2, tag: "vocab" },
          { q: "When she first watched TV in Spanish, Daria", opts: ["understood a lot.","understood very little.","didn't like it."], a: 1, tag: "detail" },
          { q: "What does Daria think is most important?", opts: ["not making mistakes","studying grammar every day","being brave and speaking"], a: 2, tag: "gist" },
          { q: "What does Daria do now?", opts: ["She teaches Spanish at a school.","She helps people who are new in the town.","She works for a TV company."], a: 1, tag: "detail" }] }
    ],
    // Part 4: choose the correct word, 7 gaps
    p4: [
      { title: "The history of jeans", example: ["Jeans were first made (0) ___ the 1870s.", "in"], text: "A man called Levi Strauss (1) them for workers in California, because they needed strong clothes. The trousers were made (2) a thick cotton called denim. For many years, only workers wore them. But in the 1950s, film stars (3) James Dean started wearing jeans, and soon every teenager wanted a pair. Parents didn't like them (4), because they thought jeans looked untidy. (5), by the 1970s, jeans were popular all over the world. Today, more than a billion pairs are (6) every year. They are probably the (7) popular trousers in history.",
        qs: [{ opts: ["designed","was designed","designs"], a: 0, tag: "past" }, { opts: ["by","of","with"], a: 1, tag: "passive" }, { opts: ["as","like","such"], a: 1, tag: "prepositions" }, { opts: ["at first","at last","at all"], a: 0, tag: "linkers" }, { opts: ["Because","So","However"], a: 2, tag: "linkers" }, { opts: ["sell","sold","selling"], a: 1, tag: "passive" }, { opts: ["more","most","much"], a: 1, tag: "comparatives" }] },
      { title: "My first job interview", example: ["Last month I had (0) ___ first job interview.", "my"], text: "I was very nervous, (1) I had prepared well. I had read about the company and practised my answers with my sister. On the day, I left home early (2) I didn't want to be late. When I arrived, the manager asked me why I wanted the job. I told her that I (3) working with people. She also asked if I (4) work at weekends. I said yes. The interview lasted (5) thirty minutes. Two days later, the manager phoned me. She said I (6) got the job! I've been working there (7) three weeks now, and I love it.",
        qs: [{ opts: ["although","because","so"], a: 0, tag: "linkers" }, { opts: ["so","because","but"], a: 1, tag: "linkers" }, { opts: ["enjoy","enjoyed","was enjoying"], a: 1, tag: "reported" }, { opts: ["can","could","must"], a: 1, tag: "reported" }, { opts: ["about","since","during"], a: 0, tag: "prepositions" }, { opts: ["have","had","has"], a: 1, tag: "reported" }, { opts: ["since","for","ago"], a: 1, tag: "present perfect" }] },
      { title: "Optical illusions", example: ["An optical illusion is a picture (0) ___ tricks your brain.", "that"], text: "For example, two lines can look different lengths, (1) they are exactly the same. Some famous illusions (2) created hundreds of years ago, but scientists are still studying them. They help us understand how the brain works. When you look at an illusion, your brain makes a quick guess. It doesn't (3) time to check everything carefully. If you look at the picture for a long time, you (4) lose concentration and the picture may start to move! Many people find illusions fun, but some people say they (5) headaches. Before you (6) up your mind about an illusion, look at it again. The (7) illusions are often the simplest ones.",
        qs: [{ opts: ["even though","so","because"], a: 0, tag: "linkers" }, { opts: ["was","were","are"], a: 1, tag: "passive" }, { opts: ["spend","take","have"], a: 2, tag: "vocab" }, { opts: ["might","must","should"], a: 0, tag: "modals" }, { opts: ["give them","make them","get them"], a: 0, tag: "vocab" }, { opts: ["make","do","take"], a: 0, tag: "vocab" }, { opts: ["better","best","good"], a: 1, tag: "comparatives" }] }
    ]
  },

  writing: [
    { t: "Write an email to your friend describing a person you admire.", b: ["Who is this person and how do you know them?","What do they look like?","What are they like (personality)?","Why do you admire them?"], m: "Hi Anna,\nI want to tell you about someone I really admire. Her name is Mrs Aziza, and she was my piano teacher for five years. She's quite short, with long dark hair and kind eyes. She's very patient and she never shouts, even when students make lots of mistakes. I admire her because she believed in me when I wanted to give up.\nLove,\nMalika" },
    { t: "Write about a sport you enjoy.", b: ["What is it called and how do you play it?","How often do you play it?","Why do you enjoy it?"], m: "My favourite sport is volleyball. There are two teams of six players, and you have to hit the ball over the net without letting it touch the ground. I play twice a week at the sports centre near my school, and sometimes on the beach in summer. I enjoy it because it's a team sport, so I spend time with my friends while I'm keeping fit." },
    { t: "Write about how to stay safe in your city.", b: ["Which places should people be careful in?","What should people do?","What shouldn't people do?"], m: "My city is quite safe, but you should be careful in some places. Busy markets and the metro can be crowded, so watch your bag and phone. You should always cross the road at traffic lights, because some drivers go very fast. Try to use official taxis at night. However, you shouldn't walk alone in dark parks late in the evening, and you shouldn't show expensive things in the street." },
    { t: "Write a recommendation for tourists about your city.", b: ["Which places should they visit?","How do people travel around?","What do you like or dislike about your city?"], m: "If you visit Tashkent, you should go to Chorsu Bazaar to try fresh bread and fruit. Amir Temur Square and the TV Tower are also worth seeing. The easiest way to travel is by metro, because it's cheap and the stations are beautiful. Taxis are also popular. I love my city because it's green and the food is amazing. However, summers are extremely hot!" },
    { t: "Write about your good friend.", b: ["How did you meet?","What do you do together?","What makes your friendship special?"], m: "My best friend is called Jamshid. We met when we were seven, on our first day at school, because we sat at the same desk. Now we play football together after school and we often go to the cinema at the weekend. Our friendship is special because we can talk about anything. When I had problems last year, he always helped me, and I know I can trust him." },
    { t: "Write a review of a trip you remember.", b: ["Where did you go and who with?","What activities did you do?","What was your best memory?"], m: "Two years ago I went to Chimgan with my school friends and two teachers. We stayed in a small hotel in the mountains for three days. We went hiking every morning and in the evenings we played games and told stories. My best memory is the last night, when we climbed a hill to watch the sunset. It was so beautiful that nobody spoke for ten minutes. I'd recommend it to everyone." },
    { t: "Write about your shopping habits.", b: ["What do you usually buy?","Do you shop online or in stores?","How do you decide what to buy?"], m: "I don't go shopping very often, but when I do, I usually buy clothes, books and things for my phone. I prefer shopping online because it's faster and often cheaper, and things are delivered to my house. However, I buy shoes in stores, because I need to try them on. Before I buy something, I always read reviews and compare prices on different websites." },
    { t: "Write about your favourite meal.", b: ["What are the ingredients?","How do you prepare it?","Why is it your favourite?"], m: "My favourite meal is plov. The ingredients are rice, meat, carrots, onions, oil and some spices. First, you fry the meat and onions in a big pot. Then you add the carrots and cook them for a while. After that, you add the rice and water and cook it slowly for about an hour. It's my favourite because my father makes it every Friday and the whole family eats together." },
    { t: "Write some advice on how to stay healthy.", b: ["What food and drinks are good for you?","What exercise should people do?","What unhealthy habits should people avoid?"], m: "If you want to stay healthy, you should eat lots of fruit and vegetables, and drink plenty of water instead of fizzy drinks. Try to do some exercise every day. You don't have to go to a gym. Walking, cycling or swimming are great. You should also avoid eating too much fast food and sugar. Finally, don't stay up late on your phone, because sleep is very important too." },
    { t: "Write about your favourite animal.", b: ["Where does it live and what does it eat?","What special abilities does it have?","Why do you like it?"], m: "My favourite animal is the snow leopard. It lives high in the mountains of Central Asia, including Uzbekistan. It eats wild goats, sheep and smaller animals. Snow leopards have special abilities: they can jump up to fifteen metres, and their long tails help them keep balance and stay warm. I like them because they are beautiful and mysterious. Sadly, there aren't many left in the wild." },
    { t: "Write a review of a film or series.", b: ["What is it called?","Who are the main characters?","Did you like it or not? Why?"], m: "Last week I watched the film Coco. The main character is a boy called Miguel who wants to be a musician, but his family has banned music. On a special holiday, he goes to the Land of the Dead, where he meets his great-great-grandfather. I really liked it because the music was beautiful and the colours were amazing. The ending made me cry. I'd recommend it to everyone." },
    { t: "Write about how you use technology.", b: ["Which apps or websites do you use?","How do they help you?","What rules do you follow online?"], m: "I use technology every day. My favourite apps are Telegram, YouTube and Duolingo. Telegram helps me stay in touch with my friends and classmates, and I use YouTube to watch lessons when I don't understand something at school. Duolingo helps me practise English for ten minutes a day. Online, I never share my password or my address, and I don't talk to people I don't know." },
    { t: "Write about one of your talents.", b: ["What are you good at?","How did you learn it?","How do you feel when you do it?"], m: "I'm quite good at drawing, especially people's faces. I started when I was about eight, because my uncle is an artist and he showed me some simple techniques. After that, I watched online lessons and practised in a sketchbook every evening. When I'm drawing, I feel calm and I forget about everything else. I'm really proud when my friends ask me to draw them." },
    { t: "Write about your dream job.", b: ["What job is it?","What skills or subjects do you need?","Why would it suit you?"], m: "My dream job is to be a pilot. To become a pilot, you need to be good at maths and physics, and you have to speak English well, because it's the language of flying. You also need to stay calm in difficult situations. I think it would suit me because I love travelling and I'm good at making quick decisions. I've wanted to fly since I was a child." },
    { t: "Write about a book you have read or want to read.", b: ["What is the title and who wrote it?","What is it about?","Would you recommend it? Why or why not?"], m: "I've just finished Wonder by R. J. Palacio. It's about a boy called Auggie who has a different face because of a medical condition. He goes to school for the first time at the age of ten, and some children are unkind to him. Slowly, he makes real friends. I'd definitely recommend it, because it teaches us to be kind and it's easy to read." }
  ],

  speaking: {
    p1name: "Interview",
    p1tip: "Give a full answer with a reason or an example: <i>\"I usually go by bus because it's cheap, but when the weather is nice I walk.\"</i>",
    p1: [
      "What's your name?",
      "How old are you?",
      "Where do you live?",
      "Who do you live with?",
      "Tell us about a teacher you like.",
      "How often do you use a mobile phone?",
      "How do you get to school every day?",
      "Which do you like best, the morning or the afternoon? Why?",
      "What do you enjoy doing in your free time?",
      "Tell us about your best friend.",
      "What did you do last weekend?",
      "What are you going to do next summer?",
      "Tell us about your favourite place in your town.",
      "Do you prefer studying alone or with friends? Why?",
      "What kind of films do you like watching?",
      "Tell us about a special day you remember.",
      "What job would you like to do in the future?",
      "Do you like cooking? Why or why not?",
      "How do you usually spend your evenings?",
      "What's the best present you've ever received?"
    ],
    p2name: "Describe a photo",
    p2type: "talk",
    p2: [
      { title: "Someone learning how to do something", time: 60, say: "Here is your photograph. It shows someone learning how to do something. Please tell us what you can see in the photograph.",
        scene: [["👩","a mother"],["👧","her daughter"],["🍳","kitchen"],["📱","a tablet with a recipe"],["🥚","eggs and flour"],["😊","they are smiling"]],
        backups: ["Talk about the people.","Talk about the place.","Talk about other things in the photograph."],
        phrases: ["In this photo I can see …","On the left / right …","In the background …","She is wearing …","It looks like …","They might be …","I think they are enjoying …"],
        model: "In this photo I can see a woman and a girl. I think they are a mother and her daughter. They are in a kitchen, and they are baking something together, maybe a cake. On the table there are some eggs, flour and a big jar. The girl is mixing something and her mum is watching and helping her. There's a tablet on the table, so they are probably following a recipe online. In the background I can see a cooker and some white cupboards. They both look happy. I think they are enjoying the time together." },
      { title: "Someone at home after school", time: 60, say: "Here is your photograph. It shows someone at home after school. Please tell us what you can see in the photograph.",
        scene: [["👦","a teenage boy"],["🛋️","living room"],["📺","a big TV"],["⚽","football match"],["🪵","wooden table"],["🎮","remote controls"]],
        backups: ["Talk about the person.","Talk about the place.","Talk about other things in the photograph."],
        phrases: ["In this photo I can see …","In the foreground …","In the background …","He seems to be …","It looks like a … room","Maybe he is …"],
        model: "This photo shows a teenage boy at home. He's sitting in a living room and he's watching a football match on a big TV. He's wearing a white T-shirt, so maybe he's just come home from school. In front of him there's a wooden table with some cards, a remote control and a bowl. In the background I can see a sofa, some pictures on the wall and a wooden door. The room looks warm and comfortable. I think he is relaxing after a long day at school." },
      { title: "People spending time outdoors", time: 60, say: "Here is your photograph. It shows people spending time outdoors. Please tell us what you can see in the photograph.",
        scene: [["👨‍👩‍👦","a family"],["🌳","a park"],["🧺","a picnic blanket"],["🍉","fruit and sandwiches"],["⚽","a ball"],["☀️","sunny day"]],
        backups: ["Talk about the people.","Talk about the place.","Talk about the weather and other things."],
        phrases: ["There are … people","They are sitting on …","It looks like a sunny / warm day","Behind them …","They might be celebrating …","I think they feel …"],
        model: "In this photo there's a family having a picnic in a park. There are three people: a mum, a dad and a boy. They are sitting on a blanket on the grass under a big tree. In front of them there's some fruit, maybe watermelon, and some sandwiches. The boy has got a football, so maybe they are going to play after they eat. It looks like a warm, sunny day. They all look relaxed and happy." },
      { title: "Someone working", time: 60, say: "Here is your photograph. It shows someone working. Please tell us what you can see in the photograph.",
        scene: [["👩‍🍳","a young woman"],["☕","a café"],["🧁","cakes on the counter"],["🧾","a customer paying"],["👕","an apron"],["🪴","plants"]],
        backups: ["Talk about the person.","Talk about the place.","Talk about other things in the photograph."],
        phrases: ["She is working as …","She is wearing …","On the counter there are …","It looks busy / quiet","I think she likes / doesn't like …"],
        model: "This photo shows a young woman working in a café. She's standing behind the counter and she's wearing a dark apron. A customer is paying for a coffee, and she's smiling at him. On the counter I can see some cakes and cups. In the background there are some plants and a big menu on the wall. The café looks quite small and cosy. I think she enjoys her job because she looks friendly and relaxed." }
    ],
    p3name: "Discuss together",
    p3: [
      { title: "A school visit to a capital city", time: 120, say: "Some students from a small village school are going on a trip to their capital city. Here are some activities they could do there. Talk together about the different activities they could do, and say which would be most interesting.",
        scene: [["🧺","a market"],["🚌","a bus tour"],["🦒","the zoo"],["🖼️","a museum or art gallery"],["🏰","a castle"],["🏟️","a football stadium"]],
        phrases: ["What do you think about …?","I think … would be interesting because …","That's a good idea, but …","I'm not sure about that.","Let's choose …","I agree. / I don't agree.","Shall we decide?"],
        follow: ["Do you like visiting big cities? Why or why not?","What is the best thing to do in your capital city?","Do you prefer visiting museums or doing outdoor activities?","Is it better to travel with your family or with your school? Why?"],
        model: "A: What do you think about the bus tour?\nB: I think it's a good idea, because they can see a lot of the city in a short time.\nA: That's true. But the zoo would be more fun for young students.\nB: Maybe, but they can see animals in their village. I think the museum would be more interesting, because they can learn about history.\nA: I'm not sure about that. Some students find museums boring.\nB: OK, so shall we choose the bus tour? Everyone can enjoy it.\nA: Yes, I agree. Let's choose the bus tour." },
      { title: "A birthday present for a friend", time: 120, say: "A student wants to buy a birthday present for a friend who is moving to another country. Here are some ideas. Talk together about the different presents, and say which would be the best.",
        scene: [["📚","a book"],["📷","photo album"],["🎧","headphones"],["👕","a T-shirt"],["🌱","a plant"],["🎟️","concert tickets"]],
        phrases: ["How about …?","… would be useful because …","I don't think … is a good idea because …","What about you?","You're right.","So, we agree on …"],
        follow: ["What's the best present you have ever received?","Do you prefer giving or receiving presents?","Is it better to buy a present or make one? Why?","Should presents be expensive?"],
        model: "A: How about a photo album? The friend can remember everyone.\nB: That's a lovely idea. What about headphones?\nA: They're useful, but quite expensive. And a plant is difficult to take to another country.\nB: You're right. Concert tickets won't work either, because the friend is leaving.\nA: So, we agree on the photo album?\nB: Yes, it's the most personal present." },
      { title: "Things to do in free time", time: 120, say: "A teenager has a lot of free time in the summer holidays and wants to do something useful. Here are some ideas. Talk together about the different ideas, and say which would be the most useful.",
        scene: [["🌍","learn a language"],["🏊","learn to swim"],["💼","get a part-time job"],["🤝","volunteer"],["🍳","learn to cook"],["💻","learn to code"]],
        phrases: ["I think … is more useful than …","It might be difficult to …","That's a good point.","On the other hand …","Which one do you prefer?","Let's decide."],
        follow: ["What do you usually do in the summer holidays?","Do you think teenagers should have part-time jobs?","Which skill would you most like to learn?","Is it important to help other people? Why?"],
        model: "A: I think learning a language is the most useful, because it helps you find a good job later.\nB: That's a good point, but you can learn a language at school. Getting a part-time job is useful too, because you earn money.\nA: On the other hand, many companies don't give jobs to young teenagers.\nB: True. What about learning to cook? Everyone needs to eat!\nA: Ha, yes. But I still think a language is the best.\nB: OK, let's choose a language." }
    ]
  },

  grammar: [
    { q: "I ___ to Samarkand three times.", opts: ["have been","was","have gone"], a: 0, tag: "present perfect" },
    { q: "She ___ her homework yet.", opts: ["didn't finish","hasn't finished","doesn't finish"], a: 1, tag: "present perfect" },
    { q: "We ___ to Turkey last summer.", opts: ["have gone","went","have been"], a: 1, tag: "present perfect" },
    { q: "Have you ever ___ sushi?", opts: ["ate","eaten","eat"], a: 1, tag: "present perfect" },
    { q: "I've lived here ___ 2018.", opts: ["for","since","ago"], a: 1, tag: "present perfect" },
    { q: "They've known each other ___ ten years.", opts: ["since","for","during"], a: 1, tag: "present perfect" },
    { q: "I ___ my phone. Can you help me find it?", opts: ["lost","have lost","was losing"], a: 1, tag: "present perfect" },
    { q: "When I was a child, I ___ play outside every day.", opts: ["use to","used to","was used to"], a: 1, tag: "past" },
    { q: "I ___ dinner when the lights went out.", opts: ["had","was having","have"], a: 1, tag: "past" },
    { q: "While they were playing football, it ___ to rain.", opts: ["was starting","started","starts"], a: 1, tag: "past" },
    { q: "Did you ___ to have long hair?", opts: ["used","use","using"], a: 1, tag: "past" },
    { q: "I think it ___ rain tomorrow.", opts: ["will","is","going"], a: 0, tag: "future" },
    { q: "I'm ___ to study medicine at university. I've decided.", opts: ["will","going","go"], a: 1, tag: "future" },
    { q: "We ___ our grandparents on Sunday. It's all arranged.", opts: ["visit","are visiting","will be visit"], a: 1, tag: "future" },
    { q: "The phone is ringing. I ___ answer it.", opts: ["'ll","'m going to","am"], a: 0, tag: "future" },
    { q: "If it rains, we ___ at home.", opts: ["stay","will stay","would stay"], a: 1, tag: "conditionals" },
    { q: "If I ___ rich, I would travel around the world.", opts: ["am","was","will be"], a: 1, tag: "conditionals" },
    { q: "If you heat ice, it ___.", opts: ["melts","will melted","melted"], a: 0, tag: "conditionals" },
    { q: "What would you do if you ___ a lot of money?", opts: ["find","found","will find"], a: 1, tag: "conditionals" },
    { q: "I won't go unless you ___ with me.", opts: ["come","will come","came"], a: 0, tag: "conditionals" },
    { q: "You ___ smoke here. It's against the rules.", opts: ["mustn't","don't have to","needn't"], a: 0, tag: "modals" },
    { q: "Tomorrow is Saturday, so I ___ get up early.", opts: ["mustn't","don't have to","can't"], a: 1, tag: "modals" },
    { q: "Take an umbrella. It ___ rain later.", opts: ["might","must","should to"], a: 0, tag: "modals" },
    { q: "You look tired. You ___ go to bed.", opts: ["should","would","might"], a: 0, tag: "modals" },
    { q: "When I was five, I ___ swim.", opts: ["can't","couldn't","mustn't"], a: 1, tag: "modals" },
    { q: "This is ___ film I've ever seen.", opts: ["the worse","the worst","worst"], a: 1, tag: "comparatives" },
    { q: "My new school is much ___ than my old one.", opts: ["more big","bigger","biggest"], a: 1, tag: "comparatives" },
    { q: "This test isn't ___ difficult as the last one.", opts: ["so","than","more"], a: 0, tag: "comparatives" },
    { q: "She speaks English ___ than her brother.", opts: ["more fluently","fluenter","most fluently"], a: 0, tag: "comparatives" },
    { q: "Paper ___ from wood.", opts: ["makes","is made","made"], a: 1, tag: "passive" },
    { q: "The Registan ___ hundreds of years ago.", opts: ["built","was built","is building"], a: 1, tag: "passive" },
    { q: "The picture was painted ___ a famous artist.", opts: ["from","by","with"], a: 1, tag: "passive" },
    { q: "English ___ all over the world.", opts: ["is spoken","speaks","is speaking"], a: 0, tag: "passive" },
    { q: "\"I'm tired.\" → She said she ___ tired.", opts: ["is","was","has been"], a: 1, tag: "reported" },
    { q: "\"We will call you.\" → They said they ___ call me.", opts: ["will","would","can"], a: 1, tag: "reported" },
    { q: "\"I can swim.\" → He said he ___ swim.", opts: ["can","could","is able"], a: 1, tag: "reported" },
    { q: "He ___ me that he was working until 6.30.", opts: ["said","told","asked"], a: 1, tag: "reported" },
    { q: "\"I'm working today.\" → She said she was working ___.", opts: ["today","that day","tomorrow"], a: 1, tag: "reported" },
    { q: "That's the woman ___ lives next door.", opts: ["which","who","where"], a: 1, tag: "relative" },
    { q: "This is the café ___ we first met.", opts: ["which","who","where"], a: 2, tag: "relative" },
    { q: "I've lost the book ___ you gave me.", opts: ["who","where","that"], a: 2, tag: "relative" },
    { q: "I enjoy ___ in the mountains.", opts: ["to walk","walking","walk"], a: 1, tag: "verb patterns" },
    { q: "She decided ___ a new job.", opts: ["finding","to find","find"], a: 1, tag: "verb patterns" },
    { q: "I'm looking forward to ___ you.", opts: ["see","seeing","saw"], a: 1, tag: "verb patterns" },
    { q: "He wants ___ a pilot.", opts: ["to become","becoming","become"], a: 0, tag: "verb patterns" },
    { q: "There's ___ sugar in this tea. I can't drink it.", opts: ["too many","too much","enough"], a: 1, tag: "quantifiers" },
    { q: "He isn't old ___ to drive.", opts: ["too","enough","very"], a: 1, tag: "quantifiers" },
    { q: "How ___ people came to the party?", opts: ["much","many","lot"], a: 1, tag: "quantifiers" },
    { q: "Very ___ people know the answer. It's very difficult.", opts: ["few","little","a lot"], a: 0, tag: "quantifiers" },
    { q: "I'm really interested ___ history.", opts: ["on","in","about"], a: 1, tag: "prepositions" },
    { q: "She's very good ___ drawing.", opts: ["in","at","on"], a: 1, tag: "prepositions" },
    { q: "We arrived ___ the airport at six.", opts: ["to","at","in"], a: 1, tag: "prepositions" },
    { q: "___ it was raining, we went for a walk.", opts: ["Although","Because","So"], a: 0, tag: "linkers" },
    { q: "The film was long. ___, it was very interesting.", opts: ["Because","However","Although"], a: 1, tag: "linkers" },
    { q: "I missed the bus, ___ I was late.", opts: ["so","because","although"], a: 0, tag: "linkers" },
    { q: "I can't ___ up my mind. Both dresses are nice.", opts: ["do","make","take"], a: 1, tag: "vocab" },
    { q: "It's very noisy. I keep ___ concentration.", opts: ["losing","missing","making"], a: 0, tag: "vocab" },
    { q: "I'm having second ___ about the trip. Maybe I won't go.", opts: ["ideas","minds","thoughts"], a: 2, tag: "vocab" },
    { q: "A thin book with pictures that tells a story is a ___.", opts: ["brochure","graphic novel","notice"], a: 1, tag: "vocab" },
    { q: "You can find information about holidays in a travel ___.", opts: ["sticker","brochure","receipt"], a: 1, tag: "vocab" },
    { q: "\"I won the competition!\" \"___ Really?\"", opts: ["You're kidding!","Never mind.","I agree."], a: 0, tag: "vocab" },
    { q: "Can you ___ me a favour?", opts: ["make","do","give"], a: 1, tag: "vocab" },
    { q: "I need to ___ an appointment with the dentist.", opts: ["do","make","take"], a: 1, tag: "vocab" }
  ]
};

(function (L) {
  var l = L.listening, r = L.reading;
  r.p4.forEach(function (s) { s.text = s.example[0].replace('(0) ___', '(0) ' + s.example[1].toUpperCase()) + ' ' + s.text; });
  L.parts = {
    l1: { sec: 'listening', type: 'dlgs-pic', name: 'Listening 1', short: 'Picture questions', instr: 'Listen to the audio and choose the correct answer.', src: l.s1, n: 5 },
    l2: { sec: 'listening', type: 'audio-mcq', name: 'Listening 2', short: 'Multiple choice', instr: 'For each question, choose the correct answer.', src: l.s2 },
    l3: { sec: 'listening', type: 'audio-tf', name: 'Listening 3', short: 'True or False', instr: 'Listen and choose True or False.', src: l.s3 },
    l4: { sec: 'listening', type: 'form', name: 'Listening 4', short: 'Fill in the gaps', instr: 'Listen and fill in the gaps. Write ONE word or a number.', src: l.s4 },
    r1: { sec: 'reading', type: 'signs', name: 'Reading 1', short: 'Signs and messages', instr: 'Look at the signs and choose the correct explanation.', src: r.signs, n: 3 },
    r2: { sec: 'reading', type: 'text-tf', name: 'Reading 2', short: 'True / False / Not given', instr: 'Read the text and choose True, False or Not given.', src: r.p2, ng: true },
    r3: { sec: 'reading', type: 'text-mcq', name: 'Reading 3', short: 'Read and choose', instr: 'Read the text and for each question choose the correct option.', src: r.p3 },
    r4: { sec: 'reading', type: 'cloze-mcq', name: 'Reading 4', short: 'Choose the correct word', instr: 'Read the text and choose the correct word for each space.', src: r.p4 }
  };
  L.mock = { listening: ['l1', 'l2', 'l3', 'l4'], reading: ['r1', 'r2', 'r3', 'r4'] };
  L.drillPart = { detail: 'r3', gist: 'r3', 'not given': 'r2', signs: 'r1', numbers: 'l4' };
})(window.LEVEL);

// Vocabulary by unit (from the centre's Pre-Intermediate vocabulary checks, Units 1–20)
(function (L) {
  var T = { '1-2': 'personality and style', '3-4': 'life stages, -ed / -ing adjectives', '5-6': 'city problems and rules', '7-8': 'relationships and air travel', '9-10': 'shopping and food', '11-12': 'health and wildlife', '13-14': 'feelings and films', '15-16': 'technology and science', '17-18': 'talent and jobs', '19-20': 'reading and illusions' };
  L.vocab = [];
  for (var u in T) L.tags['w' + u] = 'Words · Units ' + u.replace('-', '–') + ' (' + T[u] + ')';
  function V(u, q, o, a) { L.vocab.push({ q: q, opts: o, a: a, tag: 'w' + u }); }
  V('1-2', "My sister's quite ___. She helps people and never gets angry.", ["patient","rude","nervous"], 0);
  V('1-2', "These jeans are too ___. I can't even sit down!", ["loose","smart","tight"], 2);
  V('1-2', "He's usually cheerful, but today he looks ___.", ["miserable","funny","careful"], 0);
  V('1-2', "Bobur is a bit ___. His room is always a mess.", ["untidy","polite","trendy"], 0);
  V('1-2', "That jacket is so ___! Everyone's wearing one.", ["trendy","messy","shy"], 0);
  V('1-2', "Aziza always says what she thinks. She's very ___.", ["shy","confident","serious"], 1);
  V('3-4', "Many students hope to ___ and study abroad.", ["retire","go to university","get married"], 1);
  V('3-4', "He wants to ___ at 50 and travel the world.", ["retire","leave school","get a job"], 0);
  V('3-4', "My dad's job is very ___.", ["bore","boring","bored"], 1);
  V('3-4', "I didn't buy the trainers. They weren't big ___.", ["too","enough","very"], 1);
  V('3-4', "She's very ___ when she drives.", ["care","careful","careless"], 1);
  V('5-6', "My phone was stolen on the metro. I think a ___ took it.", ["pickpocket","vandal","fine"], 0);
  V('5-6', "Don't forget your ___ when you go cycling.", ["helmet","uniform","bin"], 0);
  V('5-6', "The police gave him a ___ for parking in the wrong place.", ["rule","fine","crowd"], 1);
  V('5-6', "There's too much ___. The buses are always late.", ["traffic","graffiti","rubbish"], 0);
  V('5-6', "Tashkent needs more ___ where people can relax.", ["green space","traffic jam","crowd"], 0);
  V('5-6', "You mustn't cross on red. It's ___.", ["illegal","impossible","unfair"], 0);
  V('7-8', "We sometimes fall out, but we always ___.", ["make up","hang up","check in"], 0);
  V('7-8', "Don't forget to ___ two hours before your flight.", ["check in","take off","get on"], 0);
  V('7-8', "He doesn't ___ people very well. He argues a lot.", ["get on with","look after","make up"], 0);
  V('7-8', "You should always ___ when you make a mistake.", ["apologise","argue","trust"], 0);
  V('7-8', "A long line of people waiting is a ___.", ["queue","flight","conflict"], 0);
  V('9-10', "She didn't have enough money, so she couldn't ___ the dress.", ["afford","charge","cost"], 0);
  V('9-10', "I bought the wrong size, so the shop gave me a ___.", ["receipt","refund","price"], 1);
  V('9-10', "The curry was too ___. I couldn't finish it!", ["spicy","sweet","bitter"], 0);
  V('9-10', "I only bought them because they were on ___.", ["special offer","regret","checkout"], 0);
  V('9-10', "The soup was ___. I couldn't eat it!", ["delicious","disgusting","special"], 1);
  V('9-10', "Someone who buys too much is a ___.", ["shopaholic","receipt","checkout"], 0);
  V('11-12', "Wear a coat. You don't want to ___ a cold.", ["catch","break","take"], 0);
  V('11-12', "I feel very hot. I think I've got a ___.", ["fever","finger","knee"], 0);
  V('11-12', "Don't touch that! It ___ be poisonous.", ["might","probably","must"], 0);
  V('11-12', "A part of a bird used for flying is a ___.", ["wing","claw","tail"], 0);
  V('11-12', "A sharp nail on an animal's foot is a ___.", ["claw","wing","fur"], 0);
  V('13-14', "I felt ___ when I fell in front of everyone.", ["embarrassed","amazed","relaxed"], 0);
  V('13-14', "The ___ of this film is easy to follow.", ["plot","actor","trailer"], 0);
  V('13-14', "A programme where people are interviewed is a ___.", ["chat show","thriller","soundtrack"], 0);
  V('13-14', "Sad because something wasn't good = ___", ["disappointed","stressed","amazed"], 0);
  V('13-14', "That ___ was so scary!", ["comedy","horror film","chat show"], 1);
  V('15-16', "If your computer stops working, try to ___ it.", ["restart","plug","delete"], 0);
  V('15-16', "Scientists ___ experiments in the lab.", ["carry out","blow away","look up"], 0);
  V('15-16', "Don't click that link. It might be a ___!", ["virus","password","app"], 0);
  V('15-16', "My battery is low. I need to ___ it.", ["charge","install","upload"], 0);
  V('15-16', "To stay on top of water is to ___.", ["float","sink","add up"], 0);
  V('17-18', "A person who plays the guitar is a ___.", ["guitarist","guitar","guitarer"], 0);
  V('17-18', "He loves helping sick animals. He wants to be a ___.", ["journalist","vet","builder"], 1);
  V('17-18', "My uncle designs new buildings. He's an ___.", ["architect","politician","coach"], 0);
  V('17-18', "People who watch a show are the ___.", ["audience","gallery","biography"], 0);
  V('17-18', "A book about a person's life is a ___.", ["biography","gallery","review"], 0);
  V('19-20', "My dad reads the ___ every morning with his coffee.", ["brochure","notice","newspaper"], 2);
  V('19-20', "There's a ___ on the box that says FRAGILE.", ["sticker","note","advert"], 0);
  V('19-20', "I downloaded an ___. It's cheaper than a printed book.", ["e-book","poster","notice"], 0);
  V('19-20', "This picture plays a trick on your ___.", ["thought","attention","mind"], 2);
  V('19-20', "To focus your mind on something is to ___.", ["pay attention","encourage","appear"], 0);
  L.real = [{
    name: 'Sample test', file: 'audio/pre-intermediate-sample.mp3', marks: [],
    sections: [
      { instr: 'Section 1. Listen to the audio, choose the correct picture.', items: [
        { q: 'How will David travel?', img: 'img/pre-sample-1.jpg', n: 3, a: 2, tag: 'detail' },
        { q: 'What time will Roger see the dentist?', img: 'img/pre-sample-2.jpg', n: 3, a: 2, tag: 'numbers' },
        { q: 'How much will Vera pay for her lunch?', img: 'img/pre-sample-3.jpg', n: 3, a: 1, tag: 'numbers' },
        { q: 'What will the friends do in the afternoon?', img: 'img/pre-sample-4.jpg', n: 3, a: 0, tag: 'detail' },
        { q: 'What pet will Janet have?', img: 'img/pre-sample-5.jpg', n: 3, a: 1, tag: 'detail' } ] },
      { instr: 'Section 2. You will hear Jane talking to her friend, David, about going to the cinema. For each question, choose the correct answer.', items: [
        { q: 'What does Jane want to see at the cinema?', opts: ["She doesn't have a clear idea.", 'She wants to see the new James Bond film.', 'She wants to see a love story.'], a: 0, tag: 'gist' },
        { q: 'Robert', opts: ["can't come to the cinema.", 'likes action films.', 'prefers not to see the James Bond film.'], a: 2, tag: 'detail' },
        { q: 'The sad film', opts: ['is about two people who die.', "doesn't sound good to David.", 'is the only choice.'], a: 1, tag: 'detail' },
        { q: 'David thinks', opts: ['the comedy would be good for children.', 'the comedy is a good choice for everyone.', 'not everyone likes comedies.'], a: 1, tag: 'gist' },
        { q: 'Jane', opts: ['will meet David at the cinema at about eight.', 'says the film starts at about eight.', "will go to David's house at about eight."], a: 2, tag: 'detail' } ] },
      { instr: 'Section 3. Listen to Ben and Lily. Choose True or False.', items: [
        { q: 'Ben is busy tomorrow evening.', tf: false, tag: 'detail' },
        { q: 'Ben is free on Wednesday.', tf: false, tag: 'detail' },
        { q: 'They decided to meet on Thursday.', tf: true, tag: 'detail' },
        { q: 'Ben is planning to go to the dentist on Friday afternoon.', tf: true, tag: 'future' },
        { q: 'Ben will pick up Lily at 7:30 p.m. on Thursday.', tf: true, tag: 'numbers' } ] },
      { instr: 'Section 4. Listen to the information about a painting contest. Write one word or number.', title: 'Well Brooke School Painting Contest. Registration: Main Hall', items: [
        { q: 'Sports hall. Age group: ___ to 14 year-olds', accept: ['11', 'eleven'], tag: 'numbers' },
        { q: 'Display: local ___', accept: ['photos', 'photographs'], tag: 'detail' },
        { q: 'Dining Room. Age group: 15 to ___ year-olds', accept: ['18', 'eighteen'], tag: 'numbers' },
        { q: 'Price for sculptures: ___', accept: ['24', 'twenty-four', 'twenty four', '£24', '24 pounds'], tag: 'numbers' },
        { q: 'Winner announced: ___ pm', accept: ['3.30', '3:30', 'three thirty', 'half past three'], tag: 'numbers' } ] }
    ]
  }];
})(window.LEVEL);
