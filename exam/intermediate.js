// Intermediate final exam practice. Original questions in the exam format.
// Format: Listening 15 (pictures 5, MCQ 5, gap fill 5), Reading 20 (T/F 5, MCQ 5, missing sentences 5, choose the word 5),
// Writing 80-90 words, Speaking (B1 Preliminary style: interview, discussion, general conversation).
window.LEVEL = {
  id: "intermediate",
  name: "Intermediate",
  pass: 65,
  time: { listening: 25, reading: 30, writing: 25 },
  writingWords: 80,
  writingLabel: "80–90",
  writingLink: "however, although, whereas, so that, in order to, as a result, personally",
  tags: {
    "perfect": "Present perfect simple / continuous",
    "narrative": "Past simple / continuous / perfect, used to / would",
    "future": "Future forms (will, going to, will be -ing, will have done)",
    "conditionals": "Conditionals (0, 1, 2, 3) and wish",
    "modals": "Modals (must / might / can't have, should have)",
    "passive": "Passive (all tenses), have something done",
    "reported": "Reported speech and questions",
    "relative": "Relative clauses (who / which / whose / where)",
    "verb patterns": "-ing or to + verb",
    "linkers": "although / whereas / so that / in order to",
    "two objects": "Verbs with two objects (give sb sth)",
    "comparatives": "Comparatives, too / enough, so / such",
    "prepositions": "Prepositions and dependent words",
    "vocab": "Collocations and word choice",
    "detail": "Reading and listening for detail",
    "gist": "Main idea, purpose and text links",
    "numbers": "Times, prices, numbers you hear"
  },

  listening: {
    // Section 1: picture questions, 4 options
    s1: [
      { q: "Which flat is the woman going to rent?", dlg: [["A","So, which flat did you choose in the end?"],["B","The one with the balcony was lovely, but it was on the fifth floor and there's no lift. The ground-floor flat had a garden, but it was too dark. In the end I chose the second-floor one with the big kitchen. It doesn't have a balcony, but it's bright."]], opts: ["🌇 5th floor, balcony","🌳 ground floor, garden","🍳 2nd floor, big kitchen","🏢 2nd floor, balcony"], a: 2, tag: "detail" },
      { q: "What does the man order?", dlg: [["A","Are you having the pizza again?"],["B","Not tonight. I'll have the grilled chicken with chips. Oh, and a salad on the side, please. No dessert for me."]], opts: ["🍕 + 🥗","🍗 + 🍟 + 🥗","🍗 + 🍟 + 🍰","🍕 + 🍟"], a: 1, tag: "detail" },
      { q: "How will the woman travel to the conference?", dlg: [["A","Are you flying to Edinburgh for the conference?"],["B","I was going to, but the flights are ridiculously expensive. I'd drive, but my car's being repaired. So I've booked the train. It's four hours, but I can work on the way."]], opts: ["✈️ plane","🚗 car","🚆 train","🚌 coach"], a: 2, tag: "future" },
      { q: "What time does the match start?", dlg: [["A","The match starts at half past seven, doesn't it?"],["B","It did last season. This year all evening games start fifteen minutes earlier, at a quarter past seven."],["A","Then we'd better leave at six thirty."]], opts: ["🕖 7.00","🕢 7.15","🕢 7.30","🕡 6.30"], a: 1, tag: "numbers" },
      { q: "What did the woman buy for her brother?", dlg: [["A","Did you get your brother that watch for his birthday?"],["B","I was going to, but he'd already bought one himself. I thought about a wallet, but in the end I got him a pair of headphones, because his old ones broke."]], opts: ["⌚ watch","👛 wallet","🎧 headphones","📚 book"], a: 2, tag: "narrative" },
      { q: "Which is Tom's sister?", dlg: [["A","Is that your sister, Tom, the one with long dark hair?"],["B","No, that's her friend. My sister has short fair hair. She's wearing glasses today, and a striped jumper."]], opts: ["long dark hair","short fair hair, glasses, striped jumper","short fair hair, no glasses","long fair hair, glasses"], a: 1, tag: "detail" },
      { q: "Where is the man's car parked?", dlg: [["A","Where did you leave the car?"],["B","I couldn't find a space outside the cinema, and the car park behind the bank was full. So I parked opposite the station, next to the post office."]], opts: ["🎬 outside the cinema","🏦 behind the bank","🚉 opposite the station","🏫 by the school"], a: 2, tag: "detail" },
      { q: "What will the weather be like on Saturday?", dlg: [["A","Is it still going to snow this weekend?"],["B","Apparently not. It'll be dry but very windy on Saturday, and then it might rain on Sunday evening."]], opts: ["❄️ snow","🌬️ dry and windy","🌧️ rain","☀️ hot and sunny"], a: 1, tag: "future" },
      { q: "What has the boy already done?", dlg: [["A","Have you packed for the trip yet?"],["B","Yes, I packed last night. I haven't printed the tickets yet, and I still need to charge my phone. Oh, and I've booked the taxi."]], opts: ["packed and booked the taxi","printed the tickets","charged his phone","nothing yet"], a: 0, tag: "perfect" },
      { q: "Which present did the girl like most?", dlg: [["A","You got loads of presents! Which was your favourite?"],["B","The book from my aunt was lovely, and the scarf is warm. But the best thing was the concert tickets from my brother. I've wanted to see that band for years."]], opts: ["📖 book","🧣 scarf","🎟️ concert tickets","💐 flowers"], a: 2, tag: "detail" },
      { q: "How much will the man pay?", dlg: [["A","How much is the room per night?"],["B","It's ninety pounds, or seventy-five if you book three nights or more."],["A","I'm staying for four nights."],["B","So that's seventy-five a night, three hundred in total."]], opts: ["£90","£75","£300","£360"], a: 2, tag: "numbers" },
      { q: "What sport does Anna do now?", dlg: [["A","Do you still go running every morning, Anna?"],["B","I used to, but I hurt my knee. My doctor told me to try swimming instead, and I've been doing that for two months now. I'd like to try climbing one day."]], opts: ["🏃 running","🏊 swimming","🧗 climbing","🚴 cycling"], a: 1, tag: "perfect" }
    ],
    // Section 2: one speaker, MCQ A-D
    s2: [
      { title: "Green Valley Wildlife Park", intro: "Listen to a guide welcoming visitors to a wildlife park.", dlg: [
          ["A","Good morning, everyone, and welcome to Green Valley Wildlife Park. Our walking tour takes about an hour and a half, so I hope you've all got comfortable shoes."],
          ["A","During the tour, you'll be able to feed some of the goats and rabbits in our farm area. Please don't try to touch the larger animals, though."],
          ["A","After the tour, our café is open until five. We don't sell hot food, I'm afraid, but there are fresh sandwiches, cakes and drinks."],
          ["A","If you'd like to come back for one of our night tours to see the owls, you'll need to book in advance at the ticket office, as places are limited to twenty people."],
          ["A","Finally, if you join our Friends of the Park scheme, you'll get free entry all year and ten percent off in the gift shop."]],
        qs: [
          { q: "How long is the tour?", opts: ["thirty minutes","an hour","an hour and a half","two hours"], a: 2, tag: "numbers" },
          { q: "During the tour, visitors can", opts: ["touch the large animals","feed some animals","ride the horses","take animals home"], a: 1, tag: "detail" },
          { q: "What can you buy in the café?", opts: ["hot meals","sandwiches","pizza","soup"], a: 1, tag: "detail" },
          { q: "What do you need to do to go on a night tour?", opts: ["arrive before seven","bring a torch","book a place","come in a group of twenty"], a: 2, tag: "detail" },
          { q: "Friends of the Park get", opts: ["a free tour","free entry for a year","free food in the café","a free gift"], a: 1, tag: "detail" }] },
      { title: "A talk about a career", intro: "Listen to a woman talking to students about her job as a sound engineer.", dlg: [
          ["A","Hi everyone. I'm Lucy, and I've been working as a sound engineer for twelve years. I record music for bands and for films."],
          ["A","People often think I studied music at university, but actually I did physics. I only got into sound because I'd been playing in a band, and I was curious about how recordings worked."],
          ["A","My first job was making tea in a studio! I wasn't paid much, but I watched the engineers and asked a lot of questions."],
          ["A","The hardest part of the job is the hours. When a band is recording, we can work until three in the morning."],
          ["A","My advice? Don't wait for the perfect job. Get into the building, be useful, and learn from the people around you."]],
        qs: [
          { q: "How long has Lucy been a sound engineer?", opts: ["two years","ten years","twelve years","twenty years"], a: 2, tag: "perfect" },
          { q: "What did Lucy study at university?", opts: ["music","physics","engineering","film"], a: 1, tag: "detail" },
          { q: "Why did she become interested in sound?", opts: ["Her parents were musicians.","She had played in a band.","A teacher suggested it.","She worked in a cinema."], a: 1, tag: "narrative" },
          { q: "What does she find most difficult?", opts: ["the pay","the long hours","working with bands","the equipment"], a: 1, tag: "detail" },
          { q: "What is her main advice?", opts: ["Study music first.","Wait for a well-paid job.","Start anywhere and learn.","Buy your own equipment."], a: 2, tag: "gist" }] },
      { title: "The new sports centre", intro: "Listen to a radio announcement about a new sports centre.", dlg: [
          ["A","The new Riverside Sports Centre opens next Monday, the third of March. It was built on the site of the old bus station, and it cost twelve million pounds."],
          ["A","The centre has a fifty-metre pool, a climbing wall and a large gym. The tennis courts won't be ready until the summer."],
          ["A","For the first week, everything is free for local residents. You'll just need to show something with your address on it, like a bill."],
          ["A","After that, monthly membership costs thirty pounds, or twenty for students and people over sixty-five."],
          ["A","The centre is open from six in the morning until ten at night, every day except Christmas Day."]],
        qs: [
          { q: "What was there before the sports centre?", opts: ["a park","a bus station","a school","a car park"], a: 1, tag: "passive" },
          { q: "Which facility is NOT ready yet?", opts: ["the pool","the climbing wall","the gym","the tennis courts"], a: 3, tag: "detail" },
          { q: "To use the centre free in the first week, you need", opts: ["a student card","proof of your address","a photo","to book online"], a: 1, tag: "detail" },
          { q: "How much is membership for students?", opts: ["£12","£20","£30","£65"], a: 1, tag: "numbers" },
          { q: "When is the centre closed?", opts: ["on Sundays","after 6 pm","on Christmas Day","on public holidays"], a: 2, tag: "detail" }] }
    ],
    // Section 3: gap fill, no more than two words or numbers
    s3: [
      { title: "Student Travel Card", intro: "Listen to a presenter talking about a student travel card. Write no more than TWO words or a number.", dlg: [
          ["A","If you're a student and you travel by train, the Student Travel Card could save you a lot of money. The card costs twenty-five pounds for a year."],
          ["A","With the card, you get a third off all train tickets, and on Saturdays and Sundays, bus travel in the city is completely free."],
          ["A","You can use the card for yourself and one friend travelling with you."],
          ["A","If you apply before the end of this month, you'll get two months extra at no cost."],
          ["A","To apply, just fill in the form on our website and upload a photo of your student card."]],
        fields: [["Cost","£___ a year",["25","twenty five","twenty-five"]],["Weekend buses","___",["free"]],["Card can be used by you and one","___",["friend"]],["Apply this month and get","___ extra",["two months","2 months","two-month","2-month"]],["How to apply: form on the","___",["website","our website"]]], tag: "detail" },
      { title: "Summer Volunteering Programme", intro: "Listen to information about a volunteering programme. Write no more than TWO words or a number.", dlg: [
          ["A","This summer, the City Volunteering Programme is looking for young people aged sixteen to twenty-one."],
          ["A","Volunteers can help in three areas: at the animal shelter, in the city parks, or reading with children at the library."],
          ["A","You'll need to give at least six hours a week, for a minimum of four weeks."],
          ["A","All volunteers receive free lunch every day they work, and a certificate at the end, which looks great on a CV."],
          ["A","The deadline to apply is the fifteenth of June. You can pick up an application form from the reception of the town hall."]],
        fields: [["Age","16 to ___",["21","twenty one","twenty-one"]],["Hours per week (minimum)","___",["6","six","6 hours","six hours"]],["Volunteers get free","___",["lunch"]],["Deadline","___ June",["15","15th","fifteenth","the 15th"]],["Forms from the town hall","___",["reception"]]], tag: "numbers" },
      { title: "Cookery course", intro: "Listen to a phone message about a cookery course. Write no more than TWO words or a number.", dlg: [
          ["A","Hi, this is Mark from Kitchen Academy, returning your call about our Italian cookery course."],
          ["A","The course runs on Tuesday evenings for eight weeks, starting on the fourth of October."],
          ["A","Classes begin at half past six and last for two hours. The course costs one hundred and forty pounds, which includes all the ingredients."],
          ["A","You'll just need to bring an apron and a plastic box, so that you can take your food home."],
          ["A","If you'd like to book, please call us back on 0161 772 4890. That's 0161 772 4890."]],
        fields: [["Day","___ evenings",["tuesday","tuesdays"]],["Number of weeks","___",["8","eight"]],["Start time","___",["6.30","6:30","half past six","six thirty"]],["Price","£___",["140","one hundred and forty","one hundred forty"]],["Bring an apron and a plastic","___",["box"]]], tag: "numbers" }
    ]
  },

  reading: {
    // Passage 1: True / False
    p1: [
      { title: "Weekend breaks by rail", text: [["","The Evening Post is offering readers cheap weekend breaks to three cities: York, Bath and Edinburgh. Return train tickets cost just £15 from any station in the north-west, although travel to Edinburgh costs an extra £10."],["","The offer is available from January to March, except for the Valentine's Day weekend. Travellers can stay at the Riverside Hotel in each city, where double rooms start at £40 a night, including breakfast."],["","To book, readers must collect five tokens from the newspaper and send them with the booking form. Tickets cannot be exchanged once they have been booked, and the offer is limited to two tickets per reader."]],
        qs: [["Tickets to all three cities cost the same.", false, "detail"], ["You can use the offer on Valentine's Day weekend.", false, "detail"], ["Breakfast is included in the price of the hotel room.", true, "detail"], ["Readers need tokens from the newspaper to book.", true, "detail"], ["One reader can buy as many tickets as they want.", false, "detail"]] },
      { title: "A new kind of library", text: [["","When the town of Millbrook lost its bookshop in 2019, local teacher Sarah Ellis decided to do something about it. She turned an old red telephone box into a tiny library, where people could take a book and leave one in return."],["","At first, Sarah filled the shelves with her own books. Within a month, however, neighbours were bringing so many that she had to build a second shelf. Now there are four of these libraries around the town, all looked after by volunteers."],["","Sarah says the project has done more than share books. \"People stop and chat while they're choosing,\" she explains. \"I've met neighbours I had never spoken to before.\""]],
        qs: [["Sarah started the project before the bookshop closed.", false, "narrative"], ["The first books came from Sarah's own collection.", true, "detail"], ["The library quickly became too small.", true, "detail"], ["Sarah looks after all four libraries herself.", false, "detail"], ["The project has helped people get to know each other.", true, "gist"]] },
      { title: "Learning to code at 70", text: [["","Most people think of computer programmers as young people. But 74-year-old Harold Bennett proves that age doesn't matter. Harold, a retired bus driver, started learning to code three years ago after his grandson showed him a simple game he had made."],["","Harold took a free online course and practised for two hours every morning. After a year, he had built his first app, which reminds elderly people to take their medicine. It has now been downloaded more than 50,000 times."],["","Harold doesn't earn money from the app. \"I didn't make it to get rich,\" he says. \"I made it because my friends kept forgetting their tablets.\""]],
        qs: [["Harold worked as a programmer before he retired.", false, "detail"], ["His grandson inspired him to start coding.", true, "detail"], ["Harold paid for an expensive course.", false, "detail"], ["Harold's app has been downloaded over 50,000 times.", true, "passive"], ["Harold sells his app to make money.", false, "detail"]] }
    ],
    // Passage 2: MCQ A-D
    p2: [
      { title: "Living in a lighthouse", text: [["","When Mark and Julia Hughes sold their house in the city, their friends thought they were crazy. They had bought an old lighthouse on a small island, two kilometres from the coast. It had no electricity, and the roof was falling in."],["","\"It took us four years to make it a home,\" Julia says. \"Mark is an electrician, which helped, but we did everything ourselves, from the windows to the stairs. There are 96 of those, by the way, so we don't need a gym!\""],["","Life on the island isn't always easy. In winter, storms can stop the boat for a week, so they always keep plenty of food in the house. \"The worst thing is the post,\" laughs Mark. \"Our letters arrive once a week if we're lucky.\""],["","Do they regret it? \"Never,\" says Julia. \"Every evening we watch the sun go down over the sea. You can't buy that.\""]],
        qs: [
          { q: "What did the couple's friends think of their plan?", opts: ["It was a great idea.","It was a strange decision.","It would be too expensive.","It would be easy."], a: 1, tag: "gist" },
          { q: "What helped them to restore the lighthouse?", opts: ["They hired a builder.","Mark's job.","Money from the city.","Help from their friends."], a: 1, tag: "detail" },
          { q: "Why do they keep a lot of food in the house?", opts: ["The shops are expensive.","They often have guests.","Bad weather can stop the boat.","They don't like going out."], a: 2, tag: "detail" },
          { q: "What does Mark find most annoying?", opts: ["the stairs","the storms","the post","the cold"], a: 2, tag: "detail" },
          { q: "What is the writer's main purpose?", opts: ["to explain how to restore a lighthouse","to describe the couple's unusual life","to advertise island holidays","to warn people about living on islands"], a: 1, tag: "gist" }] },
      { title: "The boy who saved the bees", text: [["","Fourteen-year-old Leo Martin had never been interested in insects until his science teacher mentioned that bee numbers were falling. \"I couldn't believe it,\" Leo says. \"Without bees, we'd lose a lot of the food we eat.\""],["","Leo started reading everything he could find. He learned that bees need wild flowers, which many gardens no longer have. So he persuaded his school to turn an unused corner of the playground into a flower garden."],["","The project was harder than he expected. Some students thought it was a waste of space, and the first seeds didn't grow because the soil was too dry. But Leo didn't give up. The next spring, the garden was full of flowers and bees."],["","Now Leo gives talks at other schools. \"You don't need a big garden,\" he tells them. \"Even a box of flowers on a window can help.\""]],
        qs: [
          { q: "What made Leo interested in bees?", opts: ["a book","something a teacher said","a TV programme","his parents"], a: 1, tag: "detail" },
          { q: "Why are bee numbers falling, according to the text?", opts: ["There are too many gardens.","There aren't enough wild flowers.","The weather is too hot.","People kill them."], a: 1, tag: "detail" },
          { q: "What happened to the first seeds?", opts: ["Students destroyed them.","They grew too quickly.","They didn't grow.","Birds ate them."], a: 2, tag: "narrative" },
          { q: "Which word best describes Leo?", opts: ["lazy","impatient","determined","shy"], a: 2, tag: "vocab" },
          { q: "What is Leo's message to other students?", opts: ["Everyone can help in a small way.","Only big gardens can help bees.","Schools should keep bees.","Bees are dangerous."], a: 0, tag: "gist" }] },
      { title: "Why I quit my phone for a month", text: [["","Journalist Amy Clarke used to check her phone more than 100 times a day. \"I'd wake up and look at it before I'd even opened my eyes properly,\" she admits. So when her editor asked if anyone would try a month without a smartphone, she volunteered."],["","The first week was difficult. Amy kept reaching for her pocket, and she got lost twice because she had no map. She bought an old paper map and an alarm clock, and slowly she adapted."],["","By the third week, Amy noticed real changes. She was sleeping better and reading again, and she was more focused at work. \"My friends complained that I was hard to contact,\" she says, \"but they got used to calling my landline.\""],["","Amy has gone back to her smartphone, but with new rules: no phone in the bedroom, and no social media before lunch."]],
        qs: [
          { q: "Why did Amy try the experiment?", opts: ["Her doctor told her to.","Her editor asked for a volunteer.","Her phone was broken.","Her friends challenged her."], a: 1, tag: "detail" },
          { q: "What problem did Amy have in the first week?", opts: ["She couldn't find her way.","She lost her job.","She couldn't sleep.","She missed a flight."], a: 0, tag: "detail" },
          { q: "What did Amy notice by the third week?", opts: ["She had more friends.","She concentrated better.","She wanted her phone back.","She was more tired."], a: 1, tag: "detail" },
          { q: "How did Amy's friends react?", opts: ["They stopped contacting her.","They found it difficult at first but adapted.","They tried the experiment too.","They were angry with her editor."], a: 1, tag: "gist" },
          { q: "What does Amy do now?", opts: ["She doesn't use a smartphone.","She uses her phone with limits.","She only uses a landline.","She uses social media all morning."], a: 1, tag: "detail" }] }
    ],
    // Passage 3: five sentences removed
    p3: [
      { title: "A festival of old games",
        text: ["Every summer, the town of Ashford holds a festival where children and adults play games from the past. There are no screens anywhere. (1) Visitors try marbles, hopscotch and wooden spinning tops instead.",
               "The festival began ten years ago when a local teacher noticed that her pupils didn't know any playground games. (2) She asked grandparents to come to school and teach them.",
               "The idea was so popular that the town decided to turn it into a festival. (3) Last year, more than five thousand people came.",
               "Many families say the best part is playing together. (4) Grandparents who rarely play video games can suddenly be the experts.",
               "The organisers hope other towns will copy the idea. (5) They have even written a free guide to help them."],
        sents: ["Phones have to stay in bags all day.", "Most of them only played games on tablets.", "It has grown bigger every year since then.", "For once, the older generation can teach the young.", "So far, three towns have asked for advice."],
        ans: [0, 1, 2, 3, 4], tag: "gist" },
      { title: "The night bus heroes",
        text: ["When the last trains have gone, thousands of people in London rely on night buses to get home. Most passengers never think about the drivers. (1)",
               "Driving at night has its own problems. Roads are quieter, but some passengers can be difficult. (2) Many drivers say patience is the most important skill.",
               "Lots of night drivers actually prefer these hours. (3) Others enjoy seeing the city when it is calm and empty.",
               "The job can also be surprisingly social. (4) Some regular passengers even bring drivers coffee.",
               "However, working at night is not healthy for everyone. (5) Companies now limit how many night shifts drivers can do in a row."],
        sents: ["But without them, the city couldn't work.", "Drivers receive special training to deal with this.", "Some say they like having their days free.", "Drivers often get to know the same faces each week.", "Doctors say it can affect sleep and diet."],
        ans: [0, 1, 2, 3, 4], tag: "gist" },
      { title: "Learning by doing",
        text: ["At Greenfield School, students don't just read about science. They do it. (1) Last term, for example, a class built a small weather station on the roof.",
               "The head teacher, Mr Okafor, believes students learn best through projects. (2) He says this keeps them interested for longer.",
               "Not everyone agreed at first. Some parents were worried that exam results would fall. (3) In fact, results have improved for three years in a row.",
               "Students say the projects teach them more than science. (4) They also learn how to manage their time.",
               "Other schools have started to visit Greenfield. (5) Mr Okafor is happy to show them around."],
        sents: ["Every month, each class works on a real-life project.", "Instead of short tasks, they work on one problem for several weeks.", "This hasn't happened.", "They have to work in teams and share ideas.", "They want to see how the projects work."],
        ans: [0, 1, 2, 3, 4], tag: "gist" }
    ],
    // Passage 4: choose the correct word, A-D
    p4: [
      { title: "Cycling to work", example: ["(0) ___ ten years ago, very few people cycled to work in our city.", "Until"], text: "Now, thanks (1) new cycle lanes, thousands of people do. Cycling is not only cheaper than driving, it also keeps you fit. Many companies now provide showers (2) that staff can arrive by bike and still look fresh. The city has also introduced a bike-sharing scheme, (3) allows people to rent a bike for a few hours. Some drivers complain that the lanes have (4) traffic worse, but most people agree that the air is cleaner. The council (5) to build another 50 kilometres of lanes by 2030.",
        qs: [{ opts: ["for","to","with","by"], a: 1, tag: "prepositions" }, { opts: ["so","such","in order","because"], a: 0, tag: "linkers" }, { opts: ["who","where","which","what"], a: 2, tag: "relative" }, { opts: ["done","made","got","caused"], a: 1, tag: "vocab" }, { opts: ["aims","dreams","hopes for","achieves"], a: 0, tag: "vocab" }] },
      { title: "A charity run", example: ["Last spring, our class (0) ___ to organise a charity run.", "decided"], text: "We wanted to raise money for the local hospital, (1) had just opened a new children's ward. We had never organised anything like it before, (2) we asked our PE teacher for advice. She encouraged us (3) start small. In the end, more than two hundred people took part. We gave (4) hospital a cheque for £3,000. The nurses were so grateful that they invited us to visit. It was one of the best experiences I have (5) had.",
        qs: [{ opts: ["that","who","which","where"], a: 2, tag: "relative" }, { opts: ["but","so","although","because"], a: 1, tag: "linkers" }, { opts: ["to","for","that","on"], a: 0, tag: "verb patterns" }, { opts: ["to the","the","for the","at the"], a: 1, tag: "two objects" }, { opts: ["never","already","ever","yet"], a: 2, tag: "perfect" }] },
      { title: "The history of the umbrella", example: ["Umbrellas have (0) ___ used for more than 3,000 years.", "been"], text: "However, at first they were used (1) protect people from the sun, not the rain. In ancient Egypt and China, only rich and important people (2) carry them. Waterproof umbrellas appeared in China, where paper umbrellas were covered (3) oil. In Europe, umbrellas were seen as something only women used until the 1750s, (4) a man called Jonas Hanway began carrying one in London. People laughed at him at first, but soon umbrellas became (5) common that everyone had one.",
        qs: [{ opts: ["for","to","so","in order"], a: 1, tag: "linkers" }, { opts: ["would","could","must","should"], a: 1, tag: "modals" }, { opts: ["by","with","in","from"], a: 1, tag: "prepositions" }, { opts: ["while","when","whereas","which"], a: 1, tag: "relative" }, { opts: ["such","so","too","very"], a: 1, tag: "comparatives" }] }
    ]
  },

  writing: [
    { t: "Write a complaint letter to a shop about a product that doesn't work.", b: ["What you bought","When and where you bought it","What the problem is"], m: "Dear Sir or Madam,\nI am writing to complain about a coffee machine I bought from your shop on Park Road on 3rd May. I paid £120 for it, which is quite expensive. Unfortunately, it stopped working after only two weeks. Although I followed the instructions carefully, it no longer heats the water, and the light keeps flashing. I would be grateful if you could replace it or give me a full refund as soon as possible.\nYours faithfully,\nDilnoza Karimova" },
    { t: "Write a review of your favourite school subject.", b: ["What subject it is and why you enjoy it","How the teacher makes lessons interesting","How this subject might help you in the future"], m: "My favourite subject is history. I enjoy it because it explains how the world became what it is today, and the stories are often more exciting than films. Our teacher, Mr Rustamov, makes lessons interesting by bringing in old maps and photos, and he often asks us to act out historical events. I think history will help me in the future, because it teaches me to think critically and compare different opinions. I'd like to study law, so these skills will be very useful." },
    { t: "Write about a hobby you started recently.", b: ["When and how you started it","What you do and how often","How it makes you feel"], m: "Six months ago I started rock climbing. A friend invited me to an indoor climbing centre for her birthday, and I loved it from the first minute. Now I go three times a week after work. I usually climb for about two hours, and on Sundays I sometimes go to the mountains with a group. At first my arms hurt a lot, but I've become much stronger. Climbing makes me feel calm and confident, because I have to focus completely and forget about my problems." },
    { t: "Write an email to your friend about your most exciting trip.", b: ["Where and when you went","What you did there","What made it special or unforgettable"], m: "Hi Sam,\nYou asked about my best trip, so here it is! Last summer I went to Istanbul with my cousins for a week. We visited the Blue Mosque and the Grand Bazaar, where I bargained for a leather bag. One evening we took a boat along the Bosphorus and watched the sunset between Europe and Asia. What made it unforgettable was a family we met on the boat, who invited us to dinner at their home. I'd never experienced such kindness from strangers.\nWrite soon,\nAziz" },
    { t: "Write about the advantages and disadvantages of living in the countryside.", b: ["What life in the countryside is like","What advantages and disadvantages it has","Would you like to live there?"], m: "Life in the countryside is usually slower and quieter than in the city. People often know their neighbours, and many grow their own fruit and vegetables. One big advantage is the clean air and the beautiful views. It is also safer and cheaper. However, there are disadvantages too. There are fewer jobs and shops, and public transport is often poor, so you need a car. Personally, I would like to live in the countryside when I retire, but for now I prefer the energy of the city." },
    { t: "Write about your favourite dish.", b: ["What ingredients are in it","How it is prepared or who cooks it best","Why it is special for you or your family"], m: "My favourite dish is lagman, a noodle soup from Central Asia. It contains hand-made noodles, beef, peppers, tomatoes, onions and garlic, with some spices. My grandmother makes the best lagman. She pulls the noodles by hand until they are long and thin, while the meat and vegetables cook slowly in a thick sauce. The dish is special for my family because we always eat it when everyone visits Grandma on Sundays. For me, the smell of lagman means home and family." },
    { t: "Write a complaint letter to an online store about a late delivery.", b: ["What you ordered","When it was supposed to arrive","How late it was"], m: "Dear Customer Service,\nI am writing about order number 45821, which I placed on your website on 1st March. I ordered a pair of running shoes and a sports bag, and I paid extra for next-day delivery. The parcel was supposed to arrive on 2nd March, but it was delivered on 12th March, ten days late. As a result, I could not use the shoes for a race I had entered. I would like a refund of the delivery cost.\nYours faithfully,\nBobur Aliyev" },
    { t: "Write about the best thing you have ever bought.", b: ["What it was and when you bought it","Why you chose it","How it has been useful to you"], m: "The best thing I have ever bought is a second-hand bicycle. I bought it two years ago from a neighbour who was moving abroad. I chose it because it was cheap and in very good condition, and I was tired of waiting for the bus every morning. Since then, it has been extremely useful. I cycle to college every day, which saves me money and time, and I've become much fitter. At weekends I explore parts of the city I had never seen before." },
    { t: "Write about a time your journey didn't go as planned.", b: ["Where you were going","What went wrong","How you solved the problem"], m: "Last winter I was travelling to Bukhara by train to visit my aunt. Halfway there, the train stopped because of heavy snow on the tracks, and we waited for three hours. My phone battery had died, so I couldn't call my aunt to tell her. In the end, a woman sitting next to me lent me her phone, and I explained what had happened. When we finally arrived, my aunt was waiting at the station with hot tea. I learned to always carry a charger!" },
    { t: "Write about a sport you like watching.", b: ["What skills are needed for it","Why it is popular or fun","A memorable match or player"], m: "My favourite sport to watch is tennis. Players need speed, strength and great concentration, because one small mistake can lose a whole set. It's popular because matches are often very dramatic, and you can see the players' emotions clearly. It's also fun because the score can change so quickly. The most memorable match I've seen was the 2019 Wimbledon final between Djokovic and Federer. It lasted almost five hours, and Djokovic won after saving two match points. I couldn't stop watching." },
    { t: "Write a review of a song or performance you love.", b: ["What it is and who created it","What you like about it","How it makes you feel"], m: "One song I never get tired of is Bohemian Rhapsody by the British band Queen. Freddie Mercury wrote it in 1975, and it is almost six minutes long. What I love most is that it changes style several times, from a slow piano ballad to opera and then to hard rock. Freddie's voice is incredible, and the lyrics tell a mysterious story. Every time I hear it, I feel full of energy, and I can't help singing along, especially in the car." },
    { t: "Write about helping others in your community.", b: ["What kind of help you gave or want to give","How people reacted","What you learned from the experience"], m: "Last year I volunteered at a centre that gives food to families who need it. Every Saturday I helped to sort donations and pack boxes, and sometimes I delivered them to elderly people who couldn't leave their homes. People were always very grateful. One old man used to tell me stories about his life while I unpacked his shopping. I learned that small actions can make a big difference, and that many people in our city are lonely. It made me want to keep helping." },
    { t: "Write about a time you were in a difficult situation.", b: ["What happened","How you felt and what you did","What you learned from it"], m: "Two years ago, I had to give a presentation in English in front of the whole school. Just before I started, I realised I had left my notes at home. I felt terrified and my hands were shaking. However, I took a deep breath, told the audience what had happened, and spoke about the topic using only my slides. Some people laughed kindly, which made me relax. I learned that preparing well is important, but staying calm and honest is even more important." },
    { t: "Write a story about how you imagine life in 50 years.", b: ["What technology or transport people might use","How work and communication could change","Whether you would like to live in that time"], m: "In fifty years, people will probably travel in self-driving electric cars, and flying taxis may be common in big cities. Robots will do most of the housework, and homes will produce their own energy. Many people will work from home, and meetings could take place in virtual reality, so colleagues will feel as if they are in the same room. However, people might spend less time together face to face. I would like to live in that time, but only if we take good care of the planet." }
  ],

  speaking: {
    p1name: "Interview",
    p1tip: "Give a full answer: answer, reason, example. <i>\"I prefer the morning, because I can concentrate better. For example, I always do my homework before school.\"</i>",
    p1: [
      "What's your name?",
      "How old are you?",
      "Where do you live?",
      "Who do you live with?",
      "Tell us about a teacher you like.",
      "How often do you use a mobile phone?",
      "How do you get to school or work every day?",
      "Which do you like best, the morning or the afternoon? Why?",
      "What do you usually do at the weekend?",
      "Tell us about something you have learned recently.",
      "What are your plans for the next few years?",
      "Tell us about a place you would like to visit.",
      "What kind of music do you listen to? Why?",
      "How do you usually celebrate your birthday?",
      "Tell us about a book or film you enjoyed recently.",
      "What job would you like to have in the future? Why?",
      "Do you prefer spending time alone or with other people?",
      "Tell us about the best day you have had this year."
    ],
    p2name: "Discussion",
    p2type: "talk",
    p2: [
      { title: "A school visit to a capital city", time: 120, say: "Some students from a small village school are going on a trip to their capital city. Here are some activities they could do there. Talk together about the different activities they could do in their capital city, and say which would be most interesting.",
        scene: [["🧺","a market"],["🚌","a bus tour"],["🦒","the zoo"],["🖼️","a museum"],["🏟️","a football stadium"],["🏰","a castle"]],
        phrases: ["Shall we start with …?","What do you think about …?","That's a good point, but …","I see what you mean, however …","It depends on …","Let's go for …","So we've decided on …"],
        model: "A: Shall we start with the bus tour? It's a good way to see the whole city.\nB: That's a good point, but the students might get bored sitting on a bus all day.\nA: I see what you mean. What about the museum? They could learn a lot about history.\nB: Maybe, but village children don't often see wild animals, so the zoo could be really exciting for them.\nA: True, although the football stadium might be more memorable for some of them.\nB: It depends on whether they like football. I think the zoo would interest everyone.\nA: OK, I agree. Let's go for the zoo." },
      { title: "Raising money for a charity", time: 120, say: "Your class wants to raise money for a local hospital. Here are some ideas for how they could do it. Talk together about the different ideas, and say which would raise the most money.",
        scene: [["🧁","a cake sale"],["🏃","a sponsored run"],["🎤","a talent show"],["🚗","washing cars"],["📚","selling old books"],["🎟️","a raffle"]],
        phrases: ["How about …?","I'd rather … because …","The problem with … is that …","That could work if …","Why don't we combine …?","Are we agreed?"],
        model: "A: How about a cake sale? Everyone loves cakes.\nB: True, but cakes are cheap, so we wouldn't make much money.\nA: Good point. What about a talent show? We could sell tickets to parents.\nB: That could work, although it needs a lot of organising. I'd rather do a sponsored run, because each runner can collect money from friends and family.\nA: Why don't we combine them? We could sell cakes at the end of the run.\nB: Great idea. So we're agreed: a sponsored run with a cake sale." },
      { title: "Improving the town for young people", time: 120, say: "The town council wants to make the town better for young people. Here are some ideas. Talk together about the different ideas, and say which would be the most useful.",
        scene: [["🛹","a skate park"],["📚","a modern library"],["🎬","a cinema"],["🚲","cycle lanes"],["🏊","a swimming pool"],["💻","a free Wi-Fi café"]],
        phrases: ["In my opinion …","I'm not sure that would …","On the other hand …","That would benefit …","Which one do you think …?","Let's decide on …"],
        model: "A: In my opinion, a swimming pool would be the most useful, because it's good for health and everyone can use it.\nB: On the other hand, it's very expensive to build and run.\nA: That's true. What about cycle lanes? They would help young people get to school safely.\nB: Yes, and they'd benefit adults too. I'm not sure a cinema would be used every day.\nA: I agree. So, cycle lanes?\nB: Yes, let's decide on cycle lanes." }
    ],
    p3name: "General conversation",
    p3type: "qs",
    p3: [
      "Would you like to have more school trips? Where would you like to go?",
      "What do you need to take when you go on a trip?",
      "Do you prefer to go on trips with your friends or your family? Why?",
      "What do you think is the best time of year to visit a city? Why?",
      "Which do you think is more interesting: visiting the countryside or visiting a city? Why?",
      "Do you think young people should do volunteer work? Why?",
      "How has technology changed the way people travel?",
      "Is it better to live in a big city or a small town? Why?",
      "What do you think people will do in their free time in the future?",
      "Should schools teach more practical skills, like cooking? Why?",
      "What's the best way to learn a new language?",
      "Do you think it's important to have a hobby? Why?"
    ]
  },

  grammar: [
    { q: "I ___ for two hours and I still haven't finished.", opts: ["have studied","have been studying","studied","am studying"], a: 1, tag: "perfect" },
    { q: "She ___ three books this month.", opts: ["has been reading","has read","reads","was reading"], a: 1, tag: "perfect" },
    { q: "How long ___ here?", opts: ["are you living","do you live","have you been living","did you live"], a: 2, tag: "perfect" },
    { q: "I've ___ finished my homework. Can I go out?", opts: ["yet","already","still","ever"], a: 1, tag: "perfect" },
    { q: "When we arrived, the film ___.", opts: ["already started","had already started","has already started","was already start"], a: 1, tag: "narrative" },
    { q: "I ___ along the street when I saw an old friend.", opts: ["walked","was walking","had walked","have walked"], a: 1, tag: "narrative" },
    { q: "When I was a child, my grandmother ___ tell me stories every night.", opts: ["would","was","use to","had"], a: 0, tag: "narrative" },
    { q: "He was tired because he ___ all day.", opts: ["has worked","had been working","is working","works"], a: 1, tag: "narrative" },
    { q: "This time tomorrow, I ___ on a beach.", opts: ["will lie","will be lying","lie","am lying"], a: 1, tag: "future" },
    { q: "By 2030, they ___ the new bridge.", opts: ["will finish","will have finished","finish","are finishing"], a: 1, tag: "future" },
    { q: "Look at those clouds! It ___ rain.", opts: ["will","is going to","shall","would"], a: 1, tag: "future" },
    { q: "If I had known about the party, I ___.", opts: ["would come","will come","would have come","came"], a: 2, tag: "conditionals" },
    { q: "If you ___ harder, you'll pass.", opts: ["study","will study","studied","would study"], a: 0, tag: "conditionals" },
    { q: "I wish I ___ speak Chinese.", opts: ["can","could","will","would can"], a: 1, tag: "conditionals" },
    { q: "If I were you, I ___ apologise.", opts: ["will","would","had","am"], a: 1, tag: "conditionals" },
    { q: "Unless it ___, we'll have a picnic.", opts: ["rains","won't rain","doesn't rain","rained"], a: 0, tag: "conditionals" },
    { q: "She isn't answering. She ___ be asleep.", opts: ["must","can't","should","has to"], a: 0, tag: "modals" },
    { q: "He ___ have seen me. I was hiding.", opts: ["must","can't","should","would"], a: 1, tag: "modals" },
    { q: "You ___ told me earlier! Now it's too late.", opts: ["should have","must have","can't have","would"], a: 0, tag: "modals" },
    { q: "I'm not sure where Ali is. He ___ be at the gym.", opts: ["might","must","can't","should"], a: 0, tag: "modals" },
    { q: "The new hospital ___ next year.", opts: ["will build","will be built","is building","builds"], a: 1, tag: "passive" },
    { q: "My car ___ at the moment.", opts: ["is repaired","is being repaired","repairs","has repaired"], a: 1, tag: "passive" },
    { q: "I had my hair ___ yesterday.", opts: ["cut","cutting","to cut","cuts"], a: 0, tag: "passive" },
    { q: "The letter ___ before I arrived.", opts: ["had been sent","has sent","was sending","sent"], a: 0, tag: "passive" },
    { q: "She asked me where I ___.", opts: ["live","lived","do I live","did I live"], a: 1, tag: "reported" },
    { q: "He asked me ___ I liked football.", opts: ["that","if","what","do"], a: 1, tag: "reported" },
    { q: "\"I'll call you tomorrow.\" → She said she would call me ___.", opts: ["tomorrow","the next day","yesterday","the day before"], a: 1, tag: "reported" },
    { q: "They told us ___ late.", opts: ["not be","don't be","not to be","not being"], a: 2, tag: "reported" },
    { q: "The man ___ car was stolen called the police.", opts: ["who","whose","which","that"], a: 1, tag: "relative" },
    { q: "Samarkand, ___ is in Uzbekistan, is very old.", opts: ["that","which","where","who"], a: 1, tag: "relative" },
    { q: "That's the restaurant ___ we had our first date.", opts: ["which","where","when","that"], a: 1, tag: "relative" },
    { q: "I'm thinking of ___ a new job.", opts: ["to look for","looking for","look for","looked for"], a: 1, tag: "verb patterns" },
    { q: "She managed ___ the exam.", opts: ["passing","to pass","pass","passed"], a: 1, tag: "verb patterns" },
    { q: "I'll never forget ___ the sea for the first time.", opts: ["to see","seeing","see","saw"], a: 1, tag: "verb patterns" },
    { q: "Remember ___ the door when you leave.", opts: ["locking","to lock","lock","locked"], a: 1, tag: "verb patterns" },
    { q: "My parents encouraged me ___ music.", opts: ["study","studying","to study","for studying"], a: 2, tag: "verb patterns" },
    { q: "___ it was raining, we went for a walk.", opts: ["Despite","Although","However","Because"], a: 1, tag: "linkers" },
    { q: "I left early ___ I wouldn't miss the train.", opts: ["so that","in order","because of","so as"], a: 0, tag: "linkers" },
    { q: "She went to the library ___ return her books.", opts: ["for","in order to","so that","because"], a: 1, tag: "linkers" },
    { q: "My sister loves sport, ___ I prefer reading.", opts: ["whereas","so that","because","despite"], a: 0, tag: "linkers" },
    { q: "___ the rain, the match went ahead.", opts: ["Although","Despite","However","Even"], a: 1, tag: "linkers" },
    { q: "Can you lend ___?", opts: ["me some money","some money me","to me some money","some money for me"], a: 0, tag: "two objects" },
    { q: "She sent the photos ___ her grandmother.", opts: ["for","to","at","-"], a: 1, tag: "two objects" },
    { q: "Our teacher gave ___.", opts: ["us a lot of homework","a lot of homework us","to us a lot of homework","us to a lot of homework"], a: 0, tag: "two objects" },
    { q: "It was ___ a good film that I watched it twice.", opts: ["so","such","too","very"], a: 1, tag: "comparatives" },
    { q: "He isn't tall ___ to play basketball.", opts: ["enough","too","so","such"], a: 0, tag: "comparatives" },
    { q: "The more you practise, the ___ you get.", opts: ["good","better","best","more good"], a: 1, tag: "comparatives" },
    { q: "I'm not very good ___ maths.", opts: ["in","at","on","with"], a: 1, tag: "prepositions" },
    { q: "It depends ___ the weather.", opts: ["of","from","on","in"], a: 2, tag: "prepositions" },
    { q: "She's afraid ___ spiders.", opts: ["from","of","about","with"], a: 1, tag: "prepositions" },
    { q: "Part of a delivery driver's job is to ___ parcels.", opts: ["deliver","install","calculate","deal"], a: 0, tag: "vocab" },
    { q: "An IT technician has to ___ software.", opts: ["deliver","install","serve","deal"], a: 1, tag: "vocab" },
    { q: "Shop assistants have to deal ___ customers.", opts: ["about","for","with","to"], a: 2, tag: "vocab" },
    { q: "She has always dreamed ___ becoming a doctor.", opts: ["to","of","for","about to"], a: 1, tag: "vocab" },
    { q: "Our team aims ___ the final this year.", opts: ["reaching","to reach","reach","for reach"], a: 1, tag: "vocab" },
    { q: "It doesn't matter if you lose. Just try your ___.", opts: ["most","best","hardest","good"], a: 1, tag: "vocab" },
    { q: "He finally ___ his goal of running a marathon.", opts: ["achieved","made","won","did"], a: 0, tag: "vocab" },
    { q: "Could you ___ me a favour?", opts: ["make","do","give","take"], a: 1, tag: "vocab" },
    { q: "We need to ___ a decision soon.", opts: ["do","take","make","have"], a: 2, tag: "vocab" }
  ]
};

(function (L) {
  var l = L.listening, r = L.reading;
  r.p4.forEach(function (s) { s.text = s.example[0].replace('(0) ___', '(0) ' + s.example[1].toUpperCase()) + ' ' + s.text; });
  L.parts = {
    l1: { sec: 'listening', type: 'dlgs-pic', name: 'Listening 1', short: 'Choose the picture', instr: 'Listen and choose the correct picture.', src: l.s1, n: 5 },
    l2: { sec: 'listening', type: 'audio-mcq', name: 'Listening 2', short: 'Multiple choice', instr: 'Listen and choose the correct option.', src: l.s2 },
    l3: { sec: 'listening', type: 'form', name: 'Listening 3', short: 'Fill in the gaps', instr: 'Listen and write no more than TWO words or a number.', src: l.s3 },
    r1: { sec: 'reading', type: 'text-tf', name: 'Reading 1', short: 'True or False', instr: 'Read the text. Choose True or False.', src: r.p1 },
    r2: { sec: 'reading', type: 'text-mcq', name: 'Reading 2', short: 'Multiple choice', instr: 'Read the text and choose the correct answer A, B, C or D.', src: r.p2 },
    r3: { sec: 'reading', type: 'gapped', name: 'Reading 3', short: 'Missing sentences', instr: 'Five sentences have been removed from the text. Choose the correct sentence for each gap.', src: r.p3 },
    r4: { sec: 'reading', type: 'cloze-mcq', name: 'Reading 4', short: 'Choose the correct word', instr: 'Read the text and choose the correct word for each space.', src: r.p4 }
  };
  L.mock = { listening: ['l1', 'l2', 'l3'], reading: ['r1', 'r2', 'r3', 'r4'] };
  L.drillPart = { detail: 'r2', gist: 'r3', numbers: 'l3' };
})(window.LEVEL);

// Vocabulary by unit (from the centre's Intermediate vocabulary tests, Units 1–20)
(function (L) {
  var T = { '1-2': 'friends, feelings, shopping', '3-4': 'sports and extreme weather', '5-6': 'making things, health', '7-8': 'music and buildings', '9-10': 'technology and environment', '11-12': 'education and travel', '13-14': 'social media and cooking', '15-16': 'city or country, film', '17-18': 'communication and celebrities', '19-20': 'work and dreams' };
  L.vocab = [];
  for (var u in T) L.tags['w' + u] = 'Words · Units ' + u.replace('-', '–') + ' (' + T[u] + ')';
  function V(u, q, o, a) { L.vocab.push({ q: q, opts: o, a: a, tag: 'w' + u }); }
  V('1-2', "Someone who can be trusted is ___.", ["sociable","reliable","jealous"], 1);
  V('1-2', "Money you get back after returning something is a ___.", ["discount","refund","checkout"], 1);
  V('1-2', "If I don't like the jacket, I can ___ it.", ["discount","refund","exchange"], 2);
  V('1-2', "He's very thoughtful. He always ___.", ["buys cheap things","remembers your birthday","complains online"], 1);
  V('1-2', "She's a bit jealous. She ___.", ["is proud of her friend","wants what others have","laughs easily"], 1);
  V('1-2', "I should stop ___. I spend too much.", ["to shop","shop","shopping"], 2);
  V('3-4', "A person who watches a sports event is a ___.", ["spectator","player","competitor"], 0);
  V('3-4', "Thousands of football ___ travelled to the final.", ["supports","supporters","support"], 1);
  V('3-4', "It rained all night and the river ___ by two metres.", ["rose","fell","blew"], 0);
  V('3-4', "After the heavy rain, the town was in a terrible ___.", ["flood","medal","fire"], 0);
  V('3-4', "It was a very ___ storm last night.", ["power","powerful","powerless"], 1);
  V('3-4', "After the earthquake, many people were ___.", ["homeless","homely","homes"], 0);
  V('5-6', "To repair something broken is to ___.", ["mend","launch","design"], 0);
  V('5-6', "To join things with a needle and thread is to ___.", ["sew","recycle","fix"], 0);
  V('5-6', "To make a new product available for the first time is to ___.", ["launch","rebuild","decorate"], 0);
  V('5-6', "It took her a week to ___ from the flu.", ["recover","sneeze","blink"], 0);
  V('5-6', "It's hard to ___ when you're tired.", ["concentrate","yawn","ache"], 0);
  V('5-6', "Lack of sleep can change your ___.", ["mood","device","feature"], 0);
  V('7-8', "The ___ of this song are really meaningful.", ["lyrics","clips","gigs"], 0);
  V('7-8', "A ___ controls the volume and effects during a show.", ["sound technician","DJ","musician"], 0);
  V('7-8', "My first ___ was at a local café. Only 20 people came!", ["gig","festival","clip"], 0);
  V('7-8', "I love this café. It's small and ___.", ["cosy","spectacular","brand new"], 0);
  V('7-8', "They moved in last week. Their flat is ___.", ["classic","brand new","cosy"], 1);
  V('9-10', "Many animals are ___ because people destroy their homes.", ["endangered","polluted","populated"], 0);
  V('9-10', "Tigers' natural home is their ___.", ["habitat","population","device"], 0);
  V('9-10', "A self-driving car is an amazing new ___.", ["invention","fuel","display"], 0);
  V('9-10', "The car won't move without ___.", ["fuel","display","satellite"], 0);
  V('9-10', "Unless people ___ cutting trees, rainforests will disappear.", ["stop","will stop","stopped"], 0);
  V('11-12', "Students can live at a ___ if their homes are far away.", ["boarding school","degree","secondary"], 0);
  V('11-12', "At university, first-year students are ___.", ["undergraduates","qualifications","primary"], 0);
  V('11-12', "We usually ___ early to avoid traffic.", ["set off","land","unpack"], 0);
  V('11-12', "You ___ buy travel insurance, but it's a good idea.", ["have to","don't have to","mustn't"], 1);
  V('11-12', "The plane will ___ at 9 p.m. local time.", ["land","set off","go away"], 0);
  V('13-14', "Someone ___ me in a funny meme.", ["tagged","blocked","took down"], 0);
  V('13-14', "He ___ me because we had an argument.", ["blocked","liked","shared"], 0);
  V('13-14', "We usually ___ dumplings over hot water.", ["steam","roast","stir"], 0);
  V('13-14', "Always ___ the vegetables so they don't stick to the pan.", ["stir","taste","burn"], 0);
  V('13-14', "Tickets ___ in advance.", ["must buy","must be bought","must bought"], 1);
  V('15-16', "There are lots of ___ in our city: museums and sports centres.", ["facilities","wildlife","street lights"], 0);
  V('15-16', "The actor's ___ was amazing. Everyone cried.", ["soundtrack","performance","animation"], 1);
  V('15-16', "A film or play with singing and dancing is a ___.", ["musical","thriller","cartoon"], 0);
  V('15-16', "Someone who tells the actors what to do is a ___.", ["director","reporter","musician"], 0);
  V('15-16', "We visited ___ Blue Mountains last summer.", ["a","the","—"], 1);
  V('17-18', "I had to ___ to my teacher for sending the wrong file.", ["apologise","remind","warn"], 0);
  V('17-18', "Don't forget to ___ your classmate about the homework.", ["remind","apologise","wonder"], 0);
  V('17-18', "Some fans are completely ___ their idols.", ["mad about","shy of","tired of"], 0);
  V('17-18', "She helped a sick fan. She's such a ___ person.", ["stressful","caring","nasty"], 1);
  V('17-18', "I had my phone ___ at the swimming pool.", ["stolen","stole","steal"], 0);
  V('19-20', "The company needs someone who can ___ difficult customers.", ["deliver","handle","ride"], 1);
  V('19-20', "Nelson Mandela ___ many great things.", ["imagined","achieved","chose"], 1);
  V('19-20', "You shouldn't ___ the chance to study abroad.", ["miss out on","believe in","work out"], 0);
  V('19-20', "It took us a while to ___ how to use the app.", ["work out","join in","go for"], 0);
  V('19-20', "My parents bought ___ a bike.", ["me","to me","for me to"], 0);

  // Real recorded audio: the school's sample test. The recording plays straight through, like the exam.
  L.real = [{
    name: 'Sample test', file: 'audio/intermediate-sample.mp3',
    marks: [['Section 1', 0], ['Section 2', 292], ['Section 3', 740]],
    sections: [
      { instr: 'Section 1. Choose the correct photo.', items: [
        { q: 'Which house is the woman going to buy?', img: 'img/int-sample-1.jpg', a: 2, tag: 'detail' },
        { q: 'What does the man want to eat?', img: 'img/int-sample-2.jpg', a: 1, tag: 'detail' },
        { q: 'Where is the hotel?', img: 'img/int-sample-3.jpg', a: 2, tag: 'detail' },
        { q: 'What did the man buy?', img: 'img/int-sample-4.jpg', a: 2, tag: 'detail' },
        { q: "Which is Tim's girlfriend?", img: 'img/int-sample-5.jpg', a: 0, tag: 'detail' } ] },
      { instr: 'Section 2. Listen to a guide welcoming a group of visitors to The Jungle Experience. Choose the correct option.', items: [
        { q: 'How long will the tour take?', opts: ['a few minutes', 'half an hour', 'an hour and a half', 'two hours'], a: 2, tag: 'detail' },
        { q: 'During the tour visitors will be able to', opts: ['answer questions', 'listen to music', 'visit the shop', 'touch some of the animals'], a: 2, tag: 'detail' },
        { q: 'Which of the following can you eat in the cafe?', opts: ['biscuits', 'hot dogs', 'soup', 'sandwiches'], a: 2, tag: 'detail' },
        { q: 'What do you need to do if you want to go on a night tour?', opts: ['arrive before 7 p.m.', 'reserve a place', 'come with other people', 'pay by credit card'], a: 1, tag: 'detail' },
        { q: 'What do you get if you become a Friend of the Jungle?', opts: ['a chance to become a volunteer', 'plenty of information', 'special prices for some things', 'free entrance for a year'], a: 3, tag: 'detail' } ] },
      { instr: 'Section 3. You will hear a presenter talking on the radio about using a Family Railcard. Write no more than two words or numbers.', title: 'Family Railcard', items: [
        { q: 'Cost: £ ___', accept: ['20', 'twenty'], tag: 'numbers' },
        { q: 'Children under 5 go for ___', accept: ['free'], tag: 'detail' },
        { q: 'Card users: two named cardholders, two other ___ and 4 children', accept: ['adults', 'adult'], tag: 'detail' },
        { q: 'Apply now and get ___ extra free', accept: ['3-month', '3 month', 'three month', 'three-month', '3 months', 'three months', '3-months', 'three-months'], tag: 'numbers' },
        { q: 'How to apply: fill in a form at your ___', accept: ['nearest station', 'station', 'local station'], tag: 'detail' } ] }
    ]
  }];
})(window.LEVEL);
