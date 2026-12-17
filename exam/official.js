// Official Cambridge sample tasks (free samples from cambridgeenglish.org), added to each level's
// writing topics and speaking banks. Tasks marked ⭐ come from the samples; example answers are ours.
window.OFFICIAL = (function () {
  var ketEmails = [
    { t: '⭐ Cambridge sample (A2 Key): You want to go swimming on Saturday with your English friend, Toni. Write an email to Toni.',
      b: ['Ask Toni to go swimming with you on Saturday.', 'Say where you want to go swimming.', 'Say how you will travel there.'],
      m: "Hi Toni,\nWould you like to go swimming with me on Saturday? I want to go to the new sports centre in the city centre, because it has a big pool and a café. We can go there by bus. The number 12 bus stops near your house, so I'll meet you at the bus stop at ten o'clock. It only takes twenty minutes. Let me know!\nSee you,\nAziz" },
    { t: '⭐ Cambridge sample (A2 Key for Schools): You are going shopping with your English friend Pat tomorrow. Write an email to Pat.',
      b: ['Say where you want to meet.', 'Say what time you want to meet.', 'Say what you want to buy.'],
      m: "Hi Pat,\nI'm really happy we're going shopping tomorrow! Let's meet outside the big shopping centre, next to the cinema. Is eleven o'clock OK for you? I need to buy a present for my sister's birthday, maybe a bag or a nice T-shirt. I also want to buy some new trainers for school, because mine are too small now.\nSee you tomorrow,\nMadina" }
  ];
  var petWriting = [
    { t: '⭐ Cambridge sample (B1 Preliminary): Write an email to your English-speaking friend Sandy. You are coming to stay with Sandy for a week. Sandy asks: would you like to go to a rock concert on your first evening, or relax at home? Shall we go climbing in the mountains?',
      b: ['Me too! (say you are excited too)', 'Say which you prefer: the concert or relaxing at home', 'No, because … (say why you do not want to go climbing)', 'Ask Sandy a question'],
      m: "Hi Sandy,\nThanks for your email. I'm really excited about my visit too! I'd love to go to the rock concert on my first evening. I'll be tired after the journey, but live music always gives me energy, and I've never been to a concert in another country. I don't really want to go climbing in the mountains, though, because I'm afraid of heights. Could we go for a walk by the lake instead? By the way, what's the weather like there at the moment? Should I bring a warm jacket?\nSee you soon,\nJasur" },
    { t: '⭐ Cambridge sample (B1 Preliminary): You see this notice on an English-language website. Articles wanted! FILMS. What kind of films do you enjoy? Do you prefer watching them at the cinema or at home? Why? Write an article.',
      b: ['What kind of films you enjoy, and why', 'Cinema or home: which you prefer', 'Reasons and an example'],
      m: "Films I love\nI enjoy all kinds of films, but my favourites are science fiction films. I love seeing the future and imagining how people will live in a hundred years. My favourite is Interstellar, which I have watched four times!\nSo where do I prefer to watch them? For big action films, the cinema is the best, because the screen is huge and the sound is amazing. However, I usually watch films at home with my family. It's cheaper, we can stop the film to get snacks, and we can talk about it together. For me, home wins." },
    { t: '⭐ Cambridge sample (B1 Preliminary): Write a story. Your story must begin with this sentence: As the plane flew lower, Lou saw the golden beaches of the island below.',
      b: ['Begin with the sentence', 'Say what happened next', 'Give the story a clear ending'],
      m: "As the plane flew lower, Lou saw the golden beaches of the island below. She smiled. After a long year of work, she finally had two weeks of holiday. But when she arrived at the hotel, the receptionist looked worried. 'I'm sorry, we have no room for you,' he said. Lou didn't know what to do. Then an old fisherman who was standing nearby said, 'You can stay with my family.' That evening, Lou ate fresh fish on the beach with her new friends and watched the sun go down. It was the best holiday of her life." },
    { t: '⭐ Cambridge sample (B1 Preliminary for Schools): Write an email to your English teacher Mrs Lake. She wants the class to have an end-of-year party, in the classroom or in the park.',
      b: ['Great! (say you like the idea)', 'Explain which place you prefer and why', 'Suggest activities or games', 'Tell Mrs Lake what food you should have'],
      m: "Dear Mrs Lake,\nWhat a great idea to have an end-of-year party! I think everyone in our class will be really happy. I'd prefer to go to the park, because the weather is usually sunny in June and there's more space to play. We could play football or volleyball, and maybe have a quiz with prizes. For food, I think we should bring sandwiches, fruit and some cakes, and lots of cold drinks. Everyone could bring one thing to share.\nBest wishes,\nNodira" },
    { t: '⭐ Cambridge sample (B1 Preliminary for Schools): You see this in your school English-language magazine. Articles wanted! WHAT MAKES YOU LAUGH? Tell us what you find funny and who you enjoy laughing with. Do you think it is good to laugh a lot? Why? Write an article.',
      b: ['What you find funny', 'Who you enjoy laughing with', 'Is it good to laugh a lot? Why?'],
      m: "Laughing is the best medicine\nWhat makes me laugh? Funny videos of animals, especially cats that fall off sofas! I also love comedy films, and my uncle's terrible jokes at family dinners.\nI enjoy laughing most with my best friend, Dilnoza. We have known each other since we were six, so we only need to look at each other and we start laughing.\nI think it's really good to laugh a lot. When you laugh, you forget your problems and feel relaxed. It also brings people closer together. So my advice is: find something funny every day!" },
    { t: '⭐ Cambridge sample (B1 Preliminary for Schools): Write a story. Your story must begin with this sentence: Jo looked at the map and decided to go left.',
      b: ['Begin with the sentence', 'Say what happened next', 'Give the story a clear ending'],
      m: "Jo looked at the map and decided to go left. The path went into a dark forest, and soon she couldn't hear the other students from her class. She started to feel nervous. Then she heard a strange noise behind a tree. Slowly, she walked closer and saw a small dog with its leg caught in some old wire. Jo carefully helped it, and the happy dog ran off along the path. She followed it, and after ten minutes she came out of the forest right next to her teacher! 'Where have you been?' he asked. Jo just smiled." }
  ];
  var relax = { title: '⭐ Cambridge sample: Activities to help a man relax', time: 120,
    say: 'A young man works very hard, and has only one free day a week. He wants to find an activity to help him relax. Here are some activities that could help him relax. Talk together about the different activities he could do, and say which would be most relaxing.',
    scene: [['🎣', 'fishing by a river'], ['📖', 'reading at home'], ['🍳', 'cooking'], ['🎨', 'painting outside'], ['🏊', 'swimming'], ['🥾', 'walking in the hills'], ['🎉', 'going to a party']],
    phrases: ['What do you think about …?', 'I think … would be relaxing because …', "That's a good idea, but …", "I'm not sure about that.", 'Shall we decide?', 'I agree. / I don\'t agree.'],
    follow: ['What do you do when you want to relax? Why?', 'Do you prefer to relax with friends or alone? Why?', 'Is it important to do exercise in your free time? Why or why not?', 'Is it useful to learn new skills in your free time? Why or why not?', 'Do you think people spend too much time working or studying these days? Why or why not?'],
    model: "A: Let's start with fishing. I think it's very relaxing, because it's quiet and you are near the water.\nB: Maybe, but you have to wait for a long time. That could be boring for a young man. What about swimming? It's good exercise, and exercise helps you relax.\nA: That's true. But if he works very hard, he might be too tired for sport. Reading at home is easy and relaxing.\nB: I agree, but he probably sits inside all week. I think he needs to go outside. Walking in the hills is good exercise, and the fresh air is relaxing too.\nA: Good point. And a party?\nB: No, parties are fun, but they're noisy, so they aren't really relaxing.\nA: OK, so shall we choose walking in the hills?\nB: Yes, I think that's the best one." };
  return {
    beginner: {
      p2: [
        { title: '⭐ Cambridge sample: Favourite restaurants', a: { who: "Sarah's favourite restaurant", pic: '🍕', info: { 'Name': 'Rainbows', 'Like eating': 'pizza', 'Where': 'Hill Street', 'Time it opens': '12.30', 'Cheap or expensive': 'cheap' } },
          b: { who: "George's favourite restaurant", pic: '🍝', info: { 'Name': 'The Black Cat', 'Like eating': 'pasta', 'Where': 'North Street', 'Time it opens': "12 o'clock", 'Cheap or expensive': 'expensive' } },
          askB: { 'Name': "What's the name of the restaurant?", 'Like eating': 'What does George like eating there?', 'Where': 'Where is it?', 'Time it opens': 'What time does it open?', 'Cheap or expensive': 'Is it cheap or expensive?' } },
        { title: '⭐ Cambridge sample: Castles', a: { who: "Grace's castle", pic: '🏰', info: { 'Where': 'in a forest', 'Name': 'Silver Castle', 'Who lives there': 'an artist', 'How old': '1000 years', 'Interesting': 'no' } },
          b: { who: "George's castle", pic: '🏯', info: { 'Where': 'on a mountain', 'Name': 'Black Castle', 'Who lives there': 'a queen', 'How old': '500 years', 'Interesting': 'yes' } },
          askB: { 'Where': 'Where is the castle?', 'Name': "What's the name of the castle?", 'Who lives there': 'Who lives there?', 'How old': 'How old is it?', 'Interesting': 'Is it interesting?' } }
      ]
    },
    elementary: {
      writing: ketEmails,
      p1: ['What subject do you like best?', 'What clothes do you wear to school?', 'What time do you finish school?', 'What do you eat after school?', 'Please tell me something about the homework you have to do.']
    },
    'pre-intermediate': {
      writing: ketEmails,
      p1: ['How do you get to school or work every day?', 'What did you do yesterday evening?', 'Do you think that English will be useful for you in the future? Why?', 'Tell us about the people you live with.'],
      p2: [
        { title: '⭐ Cambridge sample: People learning a language', time: 60, say: 'Here is your photograph. It shows people learning a language. Please tell us what you can see in the photograph.',
          scene: [['👨‍🎓', 'a young man writing'], ['👩‍🎓', 'two young women'], ['📚', 'shelves of books'], ['📝', 'notebooks and a tablet'], ['🪑', 'a big table'], ['🤔', 'they look busy']],
          backups: ['Talk about the people.', 'Talk about the place.', 'Talk about other things in the photograph.'],
          phrases: ['In this photo I can see …', 'On the left / right …', 'In the background …', 'It looks like …', 'They might be …'],
          model: "In this photo I can see three young people. I think they are students and they are learning a language, maybe English. They are sitting at a big table, and it looks like they are in a library, because in the background there are lots of shelves with books. The young man on the left is writing in his notebook. The girl in the middle is looking at a tablet, and she is writing too. The girl on the right is reading. They all look quite serious, so maybe they are studying for an exam." },
        { title: '⭐ Cambridge sample: People at a party', time: 60, say: 'Here is your photograph. It shows people at a party. Please tell us what you can see in the photograph.',
          scene: [['👨‍👩‍👧‍👦', 'a family'], ['🌻', 'a girl with sunflowers'], ['🏡', 'a garden outside a house'], ['🍰', 'food and drinks on the table'], ['☀️', 'a sunny day'], ['🎁', 'a surprise?']],
          backups: ['Talk about the people.', 'Talk about the place.', 'Talk about other things in the photograph.'],
          phrases: ['In this photo I can see …', 'On the left / right …', 'In the background …', 'It looks like …', 'They might be …'],
          model: "This photo shows a party in a garden. It's a sunny day. There's a table with food and drinks on it, and some older people are sitting at the table. Maybe they are grandparents. In front, there's a boy and a girl standing. The girl is holding some yellow sunflowers behind her back, so I think it's a surprise. Maybe it's someone's birthday, and the children want to give the flowers to their grandmother. In the background I can see a white house and some trees. Everyone looks happy." }
      ],
      p3: [relax]
    },
    intermediate: {
      writing: petWriting,
      p2: [relax],
      p3: ['What do you do when you want to relax? Why?', 'Do you prefer to relax with friends or alone? Why?', 'Is it important to do exercise in your free time? Why or why not?', 'Is it useful to learn new skills in your free time? Why or why not?', 'Do you think people spend too much time working or studying these days? Why or why not?']
    }
  };
})();
