// Unit tests for Beginner. Each line: kind|question|right answer|wrong|wrong  (g = grammar, v = words)
window.LEVEL.units = [
{ u: 1, t: 'All About Me', g: 'be (am / is / are) · my, your, his, her', v: 'countries and nationalities', q: `
g|I ___ from Uzbekistan.|am|is|are
g|My friends ___ very nice.|are|is|am
g|This is Ali. ___ sister is twelve.|His|Her|He
g|Anna is my friend. ___ eyes are blue.|Her|His|She
g|We ___ not late today.|are|is|am
v|He is from Italy. He is ___.|Italian|Italy|Italish
v|They are from China. They are ___.|Chinese|Chinan|China
v|She is from Turkey. She is ___.|Turkish|Turkey|Turkian
v|We are from Brazil. We are ___.|Brazilian|Brazil|Brazilish
v|I'm very ___. Let's eat something.|hungry|small|happy` },
{ u: 2, t: 'My Family', g: 'our, their · possessive \'s · be questions and short answers', v: 'family words', q: `
g|"Are you a student?" "Yes, I ___."|am|are|is
g|"Is your brother tall?" "No, he ___."|isn't|aren't|not
g|This is ___ bike. (my sister)|my sister's|my sisters|my sister
g|We live here. This is ___ house.|our|their|we
g|They have a cat. ___ cat is black.|Their|There|They
g|___ your parents at home?|Are|Is|Am
v|My mother and father are my ___.|parents|children|brothers
v|My father's mother is my ___.|grandmother|aunt|sister
v|My mum's sister is my ___.|aunt|uncle|cousin
v|My aunt's son is my ___.|cousin|brother|nephew` },
{ u: 3, t: 'My Home', g: 'there is / there are · in / on · have got', v: 'rooms and furniture', q: `
g|___ a bed in my room.|There is|There are|It is
g|___ three books on the table.|There are|There is|They is
g|___ any chairs in the kitchen?|Are there|Is there|There are
g|The clock is ___ the wall.|on|in|at
g|The cat is ___ the box.|in|on|at
v|I sleep in the ___.|bedroom|kitchen|bathroom
v|I watch TV in the ___.|living room|bathroom|hall
v|The fridge is in the ___.|kitchen|garden|bedroom
v|The books are on the ___.|shelf|window|wall
v|I have a shower in the ___.|bathroom|living room|dining room` },
{ u: 4, t: 'My Things', g: 'have got (+ / − / ?) · possessive \'s', v: 'school things, clothes and colours', q: `
g|I ___ a new phone.|have got|has got|am got
g|My brother ___ a bike.|has got|have got|is got
g|___ you got a pen?|Have|Has|Do
g|"Has she got a dog?" "No, she ___."|hasn't|haven't|isn't
g|We ___ got a big car. It's small.|haven't|hasn't|aren't
v|I write with a ___.|pen|ball|bag
v|I listen to music with my ___.|headphones|book|pencil
v|I keep my things in my ___.|bag|pen|ball
v|I wear a ___ when it's cold.|coat|T-shirt|shorts
v|My jacket is ___.|blue|banana|school` },
{ u: 5, t: 'What Can You Do?', g: 'can / can\'t · in, on, behind, under', v: 'action verbs (ride, cook, paint, swim)', q: `
g|A bird ___ fly.|can|can't|cans
g|A fish ___ walk.|can't|can|isn't
g|___ you swim?|Can|Do|Are
g|"Can he play the guitar?" "Yes, he ___."|can|does|is
g|The dog is ___ the table. You can't see it.|under|on|in
g|The guitar is ___ the door.|behind|in|at
v|I ___ a horse on Sundays.|ride|cook|paint
v|My mum can ___ spaghetti.|cook|ride|swim
v|She can ___ a picture of a cat.|paint|play|sing
v|He can ___ the guitar.|play|sing|ride` },
{ u: 6, t: 'Party Time!', g: 'countable / uncountable · some, any, lots of · on, at, from, until', v: 'food and drink', q: `
g|There are ___ biscuits on the table.|some|any|a
g|There isn't ___ milk.|any|some|a
g|Is there ___ cheese?|any|some|many
g|My birthday is ___ Saturday.|on|in|at
g|The party is ___ 6 o'clock.|at|on|in
g|The shop is open ___ 9 ___ 6.|from / until|at / on|on / at
v|We drink ___ at the party.|lemonade|rice|cheese
v|My mum bakes a ___ for my birthday.|cake|tomato|rice
v|We buy ___ to make a salad.|tomatoes|biscuits|cakes
v|I don't like cheese, but I like ___.|butter|bread|juice` },
{ u: 7, t: 'My Day', g: 'present simple (+ / −)', v: 'daily routines and time', q: `
g|I ___ up at seven o'clock.|get|gets|getting
g|My sister ___ breakfast at eight.|has|have|having
g|He ___ TV in the morning.|doesn't watch|don't watch|not watch
g|We ___ to school by bus.|go|goes|going
g|She ___ her homework after dinner.|does|do|dos
v|I ___ at 7 o'clock and have a shower.|get up|go to bed|have dinner
v|We ___ at 12 o'clock at school.|have lunch|go to bed|get up
v|They eat ___ at 6.30 in the evening.|dinner|breakfast|lunch
v|9:30 = It's half past ___.|nine|ten|thirty
v|5:45 = It's quarter to ___.|six|five|four` },
{ u: 8, t: 'At School', g: 'present simple questions · Wh- questions', v: 'school subjects', q: `
g|___ you like maths?|Do|Does|Are
g|___ your brother play football?|Does|Do|Is
g|"Do they go to school on Sunday?" "No, they ___."|don't|doesn't|aren't
g|___ do you live? In Tashkent.|Where|What|When
g|___ does the lesson start? At nine.|What time|Where|Who
g|___ is your teacher? Mr Aliev.|Who|What|Where
v|We run and play games in ___.|PE|maths|history
v|We learn about numbers in ___.|maths|music|art
v|Zilola writes in her ___.|notebook|lunch|dinner
v|Find the odd one out: maths, English, history, ___|rice|art|music` },
{ u: 9, t: 'Feeling Good', g: 'like / love / hate + -ing · object pronouns', v: 'sports and activities', q: `
g|I like ___ football.|playing|play|plays
g|She loves ___.|dancing|dance|dances
g|Do you like ___?|swimming|swim|swims
g|This is my brother. I love ___.|him|he|his
g|Where are the keys? I can't find ___.|them|they|their
g|Can you help ___? I don't understand.|me|I|my
v|You move in water. =|swimming|basketball|yoga
v|You throw a ball into a net. =|basketball|swimming|yoga
v|You learn acting on stage. =|drama|music|judo
v|You stretch and relax your body. =|yoga|football|tennis` },
{ u: 10, t: 'Things We Do', g: 'present continuous (+ / − / ?)', v: 'clubs and free-time activities', q: `
g|Look! The children ___ in the park.|are playing|play|is playing
g|I ___ a book now.|am reading|read|reading
g|She ___ TV at the moment. She's sleeping.|isn't watching|doesn't watch|not watching
g|___ you listening to me?|Are|Do|Is
g|"What is he doing?" "He ___ his homework."|is doing|does|do
v|I like going on a ___ with my friends in the park.|picnic|judo|cooking
v|Damir goes to the ___ club on Thursday.|judo|picnic|lunch
v|On Friday we have a ___ course. We make pizza!|cooking|judo|football
v|Khusanov is good at ___. He kicks the ball well.|football|cooking|picnic
v|Find the odd one out: tennis, football, swimming, ___|pizza|hockey|judo` },
{ u: 11, t: 'My Digital Life', g: 'adverbs of frequency · How much? / How many?', v: 'phones, computers, the internet', q: `
g|I ___ late for school. (0%)|am never|never am|never
g|She ___ plays games on her phone. (100%)|always|never|sometimes
g|They ___ watch videos at night. (50%)|sometimes|always|never
g|How ___ apps have you got?|many|much|long
g|How ___ is this laptop?|much|many|old are
v|You type on a ___.|keyboard|screen|website
v|I send a ___ to my friend on my phone.|message|keyboard|laptop
v|You watch videos on the ___.|screen|keyboard|mouse
v|I take a ___ with my phone camera.|photo|message|game
v|You find information on a ___.|website|keyboard|charger` },
{ u: 12, t: 'Working Life', g: 'present simple / present continuous · can (requests)', v: 'jobs', q: `
g|My dad usually ___ at a hospital.|works|is working|work
g|Today he ___ at home.|is working|works|work
g|___ I open the window, please?|Can|Do|Am
g|"Can you help me?" "Yes, of ___."|course|sure|please
g|She ___ a uniform every day.|wears|is wearing|wear
v|A ___ writes news stories.|journalist|nurse|farmer
v|A ___ helps sick people in a hospital.|nurse|journalist|firefighter
v|A ___ stops fires.|firefighter|photographer|musician
v|My uncle works on a farm. He's a ___.|farmer|footballer|waiter
v|A ___ takes pictures.|photographer|farmer|nurse` },
{ u: 13, t: 'Places and Transport', g: 'review: there is / are · can', v: 'places in town and transport', q: `
g|___ a big park near my house.|There is|There are|It are
g|You ___ buy food at the supermarket.|can|can't|is
v|You wait for your train at the ___.|station|cinema|bank
v|We buy food at the ___.|supermarket|hospital|museum
v|A ___ carries people in the air.|plane|tram|coach
v|The ___ is a place to see films.|cinema|bank|station
v|In London, many people travel on the ___.|Underground|supermarket|park
v|A ___ is for sick people.|hospital|tram|bank
v|You get money at the ___.|bank|park|coach
v|Find the odd one out: taxi, bus, train, ___|banana|tram|plane` },
{ u: 14, t: 'Out and About', g: 'and, but, because, or · Let\'s / Shall we', v: 'going out in town', q: `
g|I like tea ___ I don't like coffee.|but|because|or
g|I'm tired ___ I get up at five.|because|but|or
g|Do you want juice ___ water?|or|but|because
g|___ go to the cinema!|Let's|Shall|We
g|___ we go to the park?|Shall|Let's|Do
g|I've got a sister ___ a brother.|and|or|because
v|We see old things in a ___.|museum|station|supermarket
v|"Shall we play football?" "Good ___!"|idea|thanks|please
v|You can walk and play in the ___.|park|bank|station
v|Let's meet ___ the cinema at 5.|at|on|of` },
{ u: 15, t: 'What Shall I Wear?', g: 'plurals (spelling) · describing people', v: 'clothes', q: `
g|one box, two ___|boxes|boxs|boxies
g|one dress, three ___|dresses|dresss|dressies
g|one baby, two ___|babies|babys|babyes
g|one child, four ___|children|childs|childrens
g|She ___ long black hair.|has got|is|have got
g|He ___ tall and thin.|is|has got|have
v|You wear ___ on your feet.|shoes|a scarf|a hat
v|She's wearing a long blue ___ at the party.|dress|shoes|glasses
v|I wear ___ when it's hot.|shorts|a coat|gloves
v|Find the odd one out: trousers, jeans, skirt, ___|perfume|dress|shirt` },
{ u: 16, t: 'Shopping and Presents', g: 'review: some / any · have got', v: 'shopping and presents', q: `
g|I want to buy ___ stamps.|some|any|a
g|Have you got ___ money?|any|some|a
v|Glasses help people ___ better.|see|hear|walk
v|An ___ protects you from the rain.|umbrella|rucksack|perfume
v|I brush my teeth with a ___.|toothbrush|diary|stamp
v|Don't forget to buy a ___ for your friend's birthday!|present|toothbrush|stamp
v|You wear ___ on your feet when it rains.|boots|gloves|glasses
v|A ___ is a bag you carry on your back.|rucksack|diary|card
v|You cut paper with ___.|scissors|a toothbrush|paint
v|I write in my ___ every day.|diary|umbrella|perfume` },
{ u: 17, t: 'Different Places', g: 'comparatives (short and long adjectives)', v: 'places in nature', q: `
g|Today is ___ than yesterday.|colder|more cold|coldest
g|Tashkent is ___ than Jizzakh.|bigger|biger|more big
g|Summer is ___ than spring.|hotter|hoter|more hot
g|Flowers are ___ than grass.|more beautiful|beautifuller|most beautiful
g|My test was ___ than yours.|better|gooder|more good
g|The city is ___ than the village.|noisier|noisyer|more noisy
v|Ali can swim in the ___.|sea|forest|desert
v|A lot of trees grow in a ___.|forest|river|desert
v|A ___ is usually hot and dry.|desert|river|lake
v|My village is small, but the ___ is beautiful.|countryside|city|station` },
{ u: 18, t: 'The Weather', g: 'it (weather) · with, for, until', v: 'weather and seasons', q: `
g|___ is sunny today.|It|There|This
g|___ often snows in winter.|It|There|He
g|I'm going to the shop ___ my mum.|with|for|until
g|This present is ___ you.|for|with|until
g|We stay at school ___ 3 o'clock.|until|for|with
v|December, January and February are in ___.|winter|summer|spring
v|Take an umbrella. It's ___.|raining|sunny|hot
v|It's very ___. Wear a coat!|cold|hot|warm
v|There's a lot of ___. We can make a snowman!|snow|rain|sun
v|Find the odd one out: rain, snow, sun, ___|trousers|wind|cloud` },
{ u: 19, t: 'A Fantastic Concert', g: 'past simple: be (was / were) · Wh- questions', v: 'concerts and feelings', q: `
g|The concert ___ fantastic!|was|were|is
g|We ___ at home yesterday.|were|was|are
g|I ___ tired after the party.|was|were|am
g|___ you at school yesterday?|Were|Was|Did
g|"Was it cold?" "No, it ___."|wasn't|weren't|didn't
g|___ was the concert? On Saturday.|When|Where|Who
v|You go here to listen to live music.|concert|museum|zoo
v|The music was very ___ at the concert.|loud|cold|wet
v|I was very ___ before the concert. I love that singer!|excited|tired|bored
v|A group of people who play music together =|band|fan|ticket` },
{ u: 20, t: 'Animals', g: 'past simple (+ / −)', v: 'animals', q: `
g|We ___ to the zoo last Sunday.|went|go|goed
g|I ___ a big elephant.|saw|see|seed
g|She ___ photos of the lions.|took|taked|takes
g|They ___ a giraffe. It was not there.|didn't see|didn't saw|don't saw
g|He ___ football yesterday.|played|plaied|play
g|We ___ lunch in the park.|had|haved|have
v|A ___ has black and white stripes.|zebra|crocodile|giraffe
v|A ___ eats leaves from tall trees.|giraffe|crocodile|monkey
v|Find the odd one out: elephant, crocodile, giraffe, ___|train|tiger|lion
v|A ___ is very big and grey.|elephant|zebra|monkey` }
];
