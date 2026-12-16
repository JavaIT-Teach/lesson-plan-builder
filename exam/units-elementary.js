// Unit tests for Elementary. Each line: kind|question|right answer|wrong|wrong  (g = grammar, v = words)
window.LEVEL.units = [
{ u: 1, t: 'Sports and Games', g: 'adverbs of frequency', v: 'sports and equipment', q: `
g|I ___ late for school. I'm never late!|am never|never am|am always
g|He ___ plays tennis on Saturdays.|usually|is usually|usual
g|We ___ go swimming in winter. It's too cold.|hardly ever|always|usually
g|They ___ tired after football.|are often|often are|often
g|How ___ do you play volleyball?|often|many|much
v|Sanjik goes ___ every Sunday. He loves the waves.|surfing|snowboarding|cycling
v|You need a ___ to play tennis.|racket|board|uniform
v|We go ___ in the mountains in winter.|snowboarding|surfing|sailing
v|You can't surf without a ___.|board|racket|helmet
v|Which goes with "go"?|cycling|volleyball|breakfast` },
{ u: 2, t: 'This Is My Day', g: 'present simple and present continuous', v: 'daily routines', q: `
g|I usually ___ up at 6:30.|wake|wakes|am waking
g|He ___ his homework after lunch every day.|does|is doing|do
g|Look! My sister ___ basketball.|is playing|plays|play
g|They ___ breakfast together every morning.|have|has|are having
g|Shh! The baby ___.|is sleeping|sleeps|sleep
v|I usually ___ my room on Sundays.|tidy|wear|go
v|First I get up, then I get ___.|dressed|breakfast|shoes
v|Put ___ your shoes. We're late!|on|in|at
v|We ___ breakfast at 7.|have|do|make
v|Nilufar isn't wearing her school ___ today. It's Saturday.|uniform|racket|board` },
{ u: 3, t: 'Great Sounds', g: 'like, love, hate + -ing', v: 'music and instruments', q: `
g|I love ___ to music in the car.|listening|listen|to listening
g|She hates ___ in front of people.|singing|sing|sings
g|Do you like ___ the guitar?|playing|play|plays
g|My brother doesn't mind ___ the dishes.|washing|wash|to washing
g|We enjoy ___ to concerts.|going|go|to go
v|Diyora can play the ___ and the guitar.|piano|album|concert
v|The band will ___ in London next month.|give a concert|record a tour|go an album
v|They want to ___ around Europe next summer.|go on tour|give a tour|make a tour
v|He plays the ___ in a jazz band.|saxophone|concert|lyrics
v|My cousin plays the ___ — boom, boom, boom!|drums|violin|flute` },
{ u: 4, t: 'It Was Awesome!', g: 'past simple of be · there was / there were', v: 'feelings and opinion adjectives', q: `
g|The party ___ awesome!|was|were|is
g|My friends ___ at the concert yesterday.|were|was|are
g|___ a lot of people at the match.|There were|There was|It was
g|I ___ tired last night. I went to bed early.|was|were|am
g|"Was the film good?" "No, it ___."|wasn't|weren't|didn't
v|I'm so ___ before my guitar exam tomorrow!|nervous|happy|bored
v|The singer's voice was ___. I couldn't stop listening!|brilliant|horrible|angry
v|My little brother got ___ because the music was too loud.|upset|interested|excited
v|The party was ___! Everyone was dancing.|awesome|afraid|terrible
v|The film was ___. I didn't like it at all.|terrible|amazing|brilliant` },
{ u: 5, t: 'Moments in History', g: 'dates (in / on) · past simple: regular verbs', v: 'history verbs', q: `
g|Amir Temur was born ___ 1336.|in|on|at
g|My birthday is ___ 5th May.|on|in|at
g|We moved to Tashkent ___ March.|in|on|at
g|Amelia Earhart ___ across the Atlantic alone.|travelled|travel|travels
g|Marie Curie ___ in a laboratory.|worked|work|works
v|Marie Curie ___ the Nobel Prize.|received|crossed|painted
v|Amelia Earhart ___ the Atlantic Ocean in a plane.|crossed|received|discovered
v|Columbus ___ America in 1492.|discovered|invented|received
v|Who ___ the telephone?|invented|discovered|crossed
v|He ___ the famous picture in 1503.|painted|invented|received` },
{ u: 6, t: 'What a Great Job!', g: 'past simple: negatives and questions', v: 'jobs', q: `
g|I ___ to work yesterday. I was ill.|didn't go|didn't went|not went
g|___ you see the news last night?|Did|Do|Were
g|"Did she like the job?" "Yes, she ___."|did|liked|was
g|Where ___ he work last year?|did|was|does
g|We ___ the bus. We walked.|didn't take|didn't took|not take
v|A ___ is someone who takes photos for work.|photographer|mechanic|nurse
v|A ___ fixes machines and cars.|mechanic|manager|dentist
v|A ___ looks after your teeth.|dentist|pilot|engineer
v|A ___ flies planes.|pilot|engineer|manager
v|An engineer's job is ___ because they solve difficult problems.|interesting|boring|easy` },
{ u: 7, t: 'An Exciting Trip', g: 'past simple: irregular verbs', v: 'holidays and travel', q: `
g|We ___ to Paris last summer.|went|goed|go
g|I ___ a lot of photos.|took|taked|take
g|She ___ presents for her friends.|bought|buyed|buy
g|They ___ the Eiffel Tower.|saw|seed|see
g|We ___ in a nice hotel.|stayed|stood|stay
v|We packed our ___ and took a train.|suitcase|carpet|bookshelf
v|We met our ___, who showed us the city.|tour guide|map|blanket
v|I love to ___ in summer and swim in the sea.|lie on the beach|go sightseeing|stay at a hotel
v|We walked around the city to ___.|go sightseeing|lie on the beach|buy a map
v|Use a ___ so you don't get lost.|map|blanket|carpet` },
{ u: 8, t: 'Favourite Places', g: 'someone, anyone, nothing, everywhere…', v: 'home and furniture', q: `
g|There's ___ at the door. Can you open it?|someone|anyone|no one
g|I can't find my keys ___!|anywhere|somewhere|nowhere
g|Is there ___ to eat? I'm hungry.|anything|something|nothing
g|___ came to my party. I was sad.|No one|Anyone|Someone
g|I looked ___ for my phone — in my bag, in the car, in the kitchen.|everywhere|anywhere|nowhere
v|I relaxed in my ___ with a book.|armchair|carpet|suitcase
v|Put the books on the ___.|bookshelf|blanket|carpet
v|It's cold. Take a ___ for the bed.|blanket|bookshelf|armchair
v|My cat was sleeping on the ___ on the floor.|carpet|ceiling|bookshelf
v|A small room for cooking =|kitchen|bedroom|garden` },
{ u: 9, t: 'Clothes and Fashion', g: 'possessive pronouns (mine, yours…) · made of', v: 'clothes and materials', q: `
g|This isn't my bag. ___ is red.|Mine|My|Me
g|Is this your pen or ___?|hers|her|she
g|That car is ___. (we)|ours|our|us
g|My jacket is made ___ leather.|of|from|with
g|"Whose shoes are these?" "They're ___."|his|him|he's
v|When it's sunny, I wear my ___.|sunglasses|scarf|boots
v|My T-shirt is made of ___, so it's soft.|cotton|metal|plastic
v|These ___ are perfect for walking in the mountains.|boots|sunglasses|gloves
v|My necklace is made of ___.|metal|wool|cotton
v|I wear ___ when I go running.|trainers|boots|a scarf` },
{ u: 10, t: 'Buying Things', g: 'some, any, a lot of, a few, a bit of', v: 'shopping', q: `
g|I've got ___ money. Let's go shopping!|a lot of|a few|any
g|There are ___ apples. Not many.|a few|a bit of|a lot
g|Can I have ___ sugar in my tea?|a bit of|a few|many
g|We haven't got ___ bread.|any|some|a few
g|There are ___ nice shops in the mall.|some|any|a bit of
v|There's a big ___ this weekend — 50% off!|sale|price|wallet
v|I lost my ___, so I can't buy anything.|wallet|discount|sale
v|The ___ of this jacket is too high.|price|sale|wallet
v|We got a 10% ___ because we're students.|discount|price|wallet
v|Where do you pay in a shop?|at the checkout|at the sale|at the price` },
{ u: 11, t: 'Eating Out', g: 'comparative adjectives · as … as', v: 'food and restaurants', q: `
g|A burger is ___ than chips.|healthier|healthyer|more healthy
g|Pizza is not ___ salad.|as healthy as|as healthier as|so healthy than
g|This café is ___ than that restaurant.|cheaper|more cheap|cheapest
g|ApexPizza is ___ Bellissimo.|not as popular as|not as popular than|popularer than
g|The soup is ___ than yesterday.|better|gooder|more good
v|My mum loves ___ because she's vegetarian.|mushrooms|burgers|chicken
v|Do you like ice-___ with strawberries?|cream|water|pasta
v|I drink ___ at a restaurant. It's healthier than cola.|mineral water|cream|burger
v|At CuCucina, you can eat ___ with tomato sauce.|pasta|mineral water|cream
v|"Can I have the ___, please?" "Here's the menu."|menu|bill|waiter` },
{ u: 12, t: 'The Latest Technology', g: 'superlative adjectives', v: 'gadgets', q: `
g|This is ___ phone in the shop.|the most expensive|the expensivest|more expensive
g|The Bluebird phone is ___ of all.|the worst|the baddest|worse
g|My new headphones are ___.|the most comfortable|the comfortablest|more comfortabler
g|It's ___ day of the year.|the hottest|the hotest|hottest than
g|She's ___ student in our class.|the best|the goodest|the better
v|I can't type without my ___.|keyboard|speaker|tracker
v|My dad checks his steps with his ___.|fitness tracker|keyboard|speaker
v|The ___ plays music really loudly.|speaker|laptop|keyboard
v|My ___ is lighter than my old computer.|laptop|speaker|tracker
v|I take selfies with my ___.|smartphone|keyboard|speaker` },
{ u: 13, t: 'Healthy Bodies', g: 'should / shouldn\'t', v: 'health problems', q: `
g|You've got a temperature. You ___ go to school.|shouldn't|should|don't should
g|You ___ drink lots of water.|should|shouldn't|should to
g|If your leg hurts, you ___ play football.|shouldn't|should|must
g|___ I go to the doctor?|Should|Do|Am
g|I've got a headache. I ___ watch TV so much.|shouldn't|should|not should
v|I've got a toothache. I should go to the ___.|dentist|library|pharmacy
v|You can buy medicine at the ___.|pharmacy|café|car park
v|When you have a ___, drink hot tea and rest.|cold|toothache|leg
v|My ___ hurts. I can't eat.|stomach|hair|nail
v|I feel hot. I think I've got a ___.|temperature|headache|cough` },
{ u: 14, t: 'Getting Around Town', g: 'review: should · there is / are', v: 'places in town', q: `
g|___ a new café near the station.|There's|There are|It's
g|You ___ cross the road here. It's dangerous.|shouldn't|should|don't
v|You can read books or study at the ___.|library|post office|bus station
v|We waited for the number 7 bus at the ___.|bus station|police station|library
v|You send letters at the ___.|post office|library|café
v|Ali works at the ___ — he helps people with passports.|police station|post office|café
v|There's a ___ beside the bank. The coffee is great.|café|police station|post office
v|You can leave your car in the ___.|car park|pharmacy|library
v|Go ___ the bridge and turn left.|across|between|opposite
v|The bank is ___ the café and the shop.|between|across|along` },
{ u: 15, t: 'Mysteries in Nature', g: 'past continuous', v: 'geography: mountain, river, island…', q: `
g|Eric Shipton ___ in the Himalayas when he found the footprints.|was climbing|climbed|were climbing
g|The explorers ___ for the Yeti.|were looking|was looking|looking
g|At 8 o'clock I ___ dinner.|was having|were having|had having
g|They ___ in the snow that day.|weren't walking|wasn't walking|didn't walking
g|What ___ you doing at 10 last night?|were|was|did
v|Mount Everest is the highest ___ in the world.|mountain|river|lake
v|An ___ is land with water all around it.|island|cliff|lake
v|Don't stand near the edge of the ___!|cliff|lake|island
v|We crossed the ___ by boat.|river|mountain|cliff
v|They swam in a beautiful blue ___.|lake|cliff|mountain` },
{ u: 16, t: 'Amazing Animals', g: 'past simple and past continuous', v: 'animals', q: `
g|I ___ TV when the phone rang.|was watching|watched|were watching
g|While we were walking, it ___ to rain.|started|was starting|starts
g|She ___ when she saw the snake.|screamed|was screaming|scream
g|The dog ___ when I came home.|was sleeping|slept|sleeps
g|What were you doing when the lights ___ out?|went|were going|go
v|It's very big and grey. It has a long trunk.|elephant|bear|lion
v|It's small and eats cheese.|mouse|duck|rabbit
v|It climbs trees and eats bananas.|monkey|bear|chicken
v|It has long ears and jumps fast.|rabbit|mouse|duck
v|It's brown and sleeps in winter.|bear|monkey|lion` },
{ u: 17, t: 'What Are You Watching?', g: 'be going to', v: 'TV and entertainment', q: `
g|I ___ watch the match tonight.|am going to|going to|will going to
g|Look at the clouds! It ___ rain.|is going to|are going to|goes to
g|___ you going to see the new film?|Are|Do|Will
g|They ___ going to stay at home. They're going out.|aren't|don't|isn't
g|What ___ she going to do this weekend?|is|does|are
v|A device to change channels without getting up:|remote control|channel|stream
v|A funny TV programme for children:|cartoon|talent show|channel
v|A show where people sing or dance to win a prize:|talent show|cartoon|news
v|BBC One and MTV are TV ___.|channels|remotes|fans
v|You can watch it any time you want, not at a fixed time:|on demand|live|channel` },
{ u: 18, t: 'Magazines and Books', g: 'making suggestions', v: 'books and magazines', q: `
g|___ go to the library!|Let's|Shall|Why
g|___ don't we read this book?|Why|What|How
g|How ___ watching a film tonight?|about|for|of
g|___ we buy a magazine?|Shall|Let's|Why
g|What about ___ to the bookshop?|going|go|to go
v|My sister reads ___ of new films in magazines.|reviews|remotes|lights
v|There's a great new ___ about football on TV.|programme|headline|remote
v|The big words at the top of a newspaper story:|headline|review|novel
v|A long story in a book:|novel|headline|advert
v|Someone who writes books:|author|reader|actor` },
{ u: 19, t: 'School Can Be Fun!', g: 'have to / don\'t have to', v: 'school collocations', q: `
g|I ___ get up early on school days.|have to|has to|having to
g|She ___ wear a uniform. Her school hasn't got one.|doesn't have to|don't have to|hasn't to
g|___ we have to do the homework today?|Do|Does|Have
g|We ___ go to school on Sunday.|don't have to|doesn't have to|haven't to
g|He ___ study hard for the exam.|has to|have to|must to
v|I always ___ my homework on time.|do|make|take
v|I ___ notes in class.|take|do|make
v|He didn't study, so he ___ the test.|failed|passed|took
v|Find the odd one out: uniform, backpack, notebook, ___|dog|pen|book
v|Find the odd one out: canoeing, sailing, swimming, ___|reading|surfing|diving` },
{ u: 20, t: 'Families', g: 'adverbs of manner · adverbs of degree', v: 'family', q: `
g|My grandfather drives very ___.|slowly|slow|slowlly
g|She speaks English ___.|well|good|goodly
g|He did his homework ___.|carefully|careful|carefuly
g|The children played ___ in the garden.|happily|happy|happyly
g|The test was ___ easy. I finished in 10 minutes.|really|real|very much
v|My mother's father =|grandfather|uncle|cousin
v|My uncle's daughter =|cousin|niece|aunt
v|My father's sister =|aunt|niece|cousin
v|My brother's son =|nephew|cousin|uncle
v|My grandparents' grandchildren are me and my ___.|cousins|uncles|aunts` }
];
