// Unit tests for Intermediate. Each line: kind|question|right answer|wrong|wrong|wrong  (g = grammar, v = words)
window.LEVEL.units = [
{ u: 1, t: 'Shopping', g: 'review: present simple, present continuous, state verbs', v: 'shopping', q: `
g|I ___ this jacket. It's perfect!|love|am loving|loving|am love
g|Prices ___ at the moment. Everything is more expensive.|are going up|go up|goes up|is going up
g|She ___ to buy a new phone, but she can't afford it.|wants|is wanting|want|wanting
v|Money you get back after returning something:|refund|discount|checkout|receipt
v|Where you pay in a shop:|checkout|refund|discount|counter-offer
v|I can't ___ those shoes — they're too expensive.|afford|refund|charge|exchange
v|If I don't like the jacket, I can ___ it for another one.|exchange|discount|refund|afford
v|The online shop gives good ___.|service|serve|selfie|served
v|A lower price:|discount|refund|checkout|receipt
v|I'm tired of spending money. I should stop ___.|shopping|to shop|shop|shopped` },
{ u: 2, t: 'Best Friends Forever', g: '-ing forms', v: 'friendship and personality', q: `
g|___ in touch with old friends is important.|Keeping|Keep|To keeping|Kept
g|She's good at ___ secrets.|keeping|keep|to keep|kept
g|I can't stand ___ for people who are late.|waiting|wait|to waiting|waited
g|Samir is interested ___ learning Japanese.|in|about|on|for
g|Thanks for ___ me with my homework.|helping|help|to help|helped
v|Someone who can be trusted is ___.|reliable|sociable|jealous|thoughtful
v|He's very ___ — he always remembers your birthday.|thoughtful|jealous|unfriendly|confident
v|She's a bit ___ — she wants what others have.|jealous|reliable|easy-going|sociable
v|My best friend is so ___ — she never gets angry.|easy-going|jealous|unfriendly|nervous
v|Open and enjoys being with people:|sociable|reliable|confident|thoughtful` },
{ u: 3, t: 'Sport', g: 'review: past simple · -ing forms', v: 'sport and competitions', q: `
g|We ___ the match 2–1 last Sunday.|won|win|have won|winned
g|He's thinking about ___ part in the marathon.|taking|take|to take|took
v|A ___ is someone who watches a sport event.|spectator|player|competitor|medallist
v|Thousands of football ___ travelled to London.|supporters|supports|support|supporting
v|He's a Paralympic silver ___.|medallist|spectator|supporter|referee
v|Ntando Mahlangu takes part in many ___.|competitions|games|challenges|spectators
v|I love to ___ in sports competitions at school.|take part|participate on|join to|compete at
v|My dad is the oldest ___ in the team. (compete)|competitor|competition|competing|competive
v|He's a really ___ player — everyone likes him. (talent)|talented|talent|talents|talenting
v|The person who controls the match:|referee|coach|spectator|fan` },
{ u: 4, t: 'Extreme Weather', g: 'past simple · used to', v: 'extreme weather', q: `
g|I ___ live in a village, but now I live in the city.|used to|use to|was used to|am used to
g|Did you ___ play outside in the rain?|use to|used to|using to|uses to
g|We ___ have snow every winter, but we don't now.|used to|use to|were used|are used
g|The storm ___ last night.|started|was start|starts|has start
v|It rained all night and the river ___ by two metres.|rose|raised|fell|blew
v|The wind ___ so hard that trees fell down.|blew|shook|rained|rose
v|Many houses were ___ in the storm.|destroyed|burnt down|flooded out|blown
v|After the heavy rain, the town was in a terrible ___.|flood|drought|storm|heat
v|It was a very ___ storm. (power)|powerful|powerless|powered|power
v|After the earthquake, many people were ___. (home)|homeless|homely|homing|homes` },
{ u: 5, t: 'You Made It!', g: 'past simple and past continuous · time adverbs', v: 'making and fixing things', q: `
g|I ___ the card when my cat jumped on the table.|was drawing|drew|draw|have drawn
g|While she was sewing, she ___ her finger.|cut|was cutting|cuts|has cut
g|___, I looked for ideas online. Then I bought some paper.|First|Finally|Suddenly|Later
g|I was walking home when ___ it started to rain.|suddenly|finally|first|later
g|After three hours, we ___ finished the model.|finally|suddenly|first|then
v|Repair something broken =|mend|design|launch|create
v|Use something again instead of throwing it away =|recycle|rebuild|customise|launch
v|Plan or draw before making =|design|decorate|sew|fix
v|Join things together with a needle and thread =|sew|mend|fix|design
v|Make a new product available for the first time =|launch|create|recycle|rebuild` },
{ u: 6, t: 'Take Care of Yourself', g: 'modals: obligation, necessity, advice', v: 'health and the body', q: `
g|You ___ wear a seatbelt. It's the law.|must|should|needn't|might
g|You ___ see a doctor. You look ill.|ought to|must to|have|needn't to
g|You ___ come to school if you have a fever.|shouldn't|mustn't to|don't have|needn't to
g|We ___ hurry. We have lots of time.|don't need to|mustn't|shouldn't to|can't
v|After running in the rain, I started ___ a lot.|sneezing|blinking|yawning|concentrating
v|My back ___ after sitting too long.|aches|coughs|blinks|recovers
v|It took her a week to ___ from the flu.|recover|ache|sneeze|blink
v|He kept ___ during the film — so boring!|yawning|sneezing|recovering|aching
v|It's hard to ___ when you're tired.|concentrate|recover|blink|ache
v|Lack of sleep can change your ___.|mood|feature|device|ache` },
{ u: 7, t: 'Sound Check', g: 'present perfect and past simple', v: 'music', q: `
g|I ___ to three concerts this year.|have been|went|was|have gone
g|We ___ the band live in 2022.|saw|have seen|see|were seeing
g|___ you ever played in a band?|Have|Did|Were|Do
g|She ___ her first song when she was ten.|wrote|has written|writes|was write
v|The ___ of this song are really meaningful.|lyrics|gig|clip|festival
v|He's not a singer; he's a ___.|DJ|lyric|gig|clip
v|A ___ controls the volume during a show.|sound technician|DJ|musician|festival
v|My first ___ was at a local café — only 20 people came!|gig|lyrics|clip|record
v|The band performed ___ in London.|live|alive|lively|living
v|We went to a huge music ___ last summer.|festival|lyrics|technician|clip` },
{ u: 8, t: 'Buildings', g: 'comparatives and superlatives', v: 'describing buildings', q: `
g|This building is ___ than the old museum.|more modern|moderner|most modern|the more modern
g|The Eiffel Tower is one of the ___ landmarks in the world.|most famous|more famous|famousest|famous
g|Our street is ___ than Main Street.|narrower|more narrow than|narrowest|the narrower
g|That was the ___ concert I've ever been to!|best|better|goodest|most good
g|The new library is ___ bigger than the old one.|much|very|more|most
v|The house is very ___ with its glass walls.|modern|cosy|classic|ancient
v|I love this café — it's small and ___.|cosy|spectacular|brand new|modern
v|Their new flat is ___ — they moved in last week.|brand new|classic|ancient|cosy
v|The view from the skyscraper is ___.|spectacular|cosy|brand new|classic
v|A very tall building in a city:|skyscraper|cottage|tower block|bungalow` },
{ u: 9, t: 'The Future Is Now', g: 'future forms · future continuous', v: 'technology', q: `
g|This time tomorrow I ___ on the beach.|will be lying|will lie|am lying|lie
g|In 2050, people ___ in driverless cars.|will be travelling|are travelling|travel|travelled
g|The film ___ at 8, so don't be late.|starts|will be starting|is going start|start
g|I've decided. I ___ study computer science.|am going to|will be|am studying to|would
v|A self-driving car is an amazing new ___.|invention|satellite|display|fuel
v|Don't forget to ___ your phone before the exam.|charge|power|plug|connect
v|You can see all the data on the ___.|display|satellite|fuel|connection
v|The car won't move without ___.|fuel|display|device|invention
v|You can find your route using a ___ signal.|satellite|display|fuel|power` },
{ u: 10, t: 'Animals in Danger', g: 'zero, first and second conditional', v: 'the environment', q: `
g|If we protect the oceans, sea life ___.|will survive|survives would|would survived|survived
g|Unless people ___ cutting trees, forests will disappear.|stop|will stop|stopped|don't stop
g|If I ___ a million dollars, I'd help animals.|had|have|would have|will have
g|If you heat water to 100°C, it ___.|boils|will boiled|would boil|boiled
g|What would you do if you ___ a lion?|saw|see|will see|would see
v|Many animals are ___ because people destroy their homes.|endangered|habitat|population|jungle
v|Tigers live in the ___, where it's hot and full of trees.|jungle|environment|population|habitat
v|The world's tiger ___ is getting smaller.|population|habitat|jungle|environment
v|An animal's natural home:|habitat|population|zoo|environment
v|Pollution harms the ___.|environment|population|habitat|jungle` },
{ u: 11, t: 'Off to School', g: 'past perfect', v: 'education', q: `
g|When I arrived, the lesson ___.|had already started|already started|has already started|was already start
g|She was tired because she ___ all night.|had studied|has studied|studies|was study
g|I ___ never seen snow before I went to Moscow.|had|have|was|did
g|By the time we got there, the bus ___.|had left|left|has left|was leaving
v|Children start ___ school when they are around five.|primary|secondary|boarding|university
v|Students can live at a ___ if their homes are far away.|boarding school|primary school|degree|Year
v|My cousin is studying for a ___ in engineering.|degree|qualification|Year|education
v|At university, first-year students are ___.|undergraduates|primary|qualifications|graduates
v|Many children in this village can't ___ school regularly.|attend|do well|reach|go away
v|Parents want their children to ___ and get good grades.|do well|attend|reach|set off` },
{ u: 12, t: 'Getting Around', g: 'modals · let and make', v: 'travel', q: `
g|My parents ___ me go to the party.|let|made|allowed|let to
g|The teacher made us ___ the test again.|do|to do|doing|did
g|You ___ take your passport when you travel abroad.|have to|don't have to|should to|need
g|You ___ buy travel insurance, but it's a good idea.|don't have to|mustn't|have to|can't
g|They don't let us ___ phones in class.|use|to use|using|used
v|We usually ___ early to avoid traffic.|set off|land|unpack|reach
v|The plane will ___ at 9 p.m.|land|set off|unpack|reach
v|Mum always tells us to ___ our luggage at the hotel.|unpack|land|go away|set off
v|After the trip, we were happy to ___ home.|reach|land|set off|go away
v|We're going to ___ for the weekend.|go away|reach|unpack|land` },
{ u: 13, t: '#NoFilter', g: 'present and past simple passive · modal passives', v: 'social media', q: `
g|Photos in magazines ___ to make people look better.|are edited|edit|are editing|edited
g|This meal ___ in 10 minutes.|can be prepared|can prepare|can prepared|can be prepare
g|Tickets ___ in advance.|must be bought|must buy|must bought|must be buy
g|The video ___ by millions of people last week.|was watched|watched|is watched|was watch
g|___ opinion, natural photos are more beautiful.|In my|For my|On my|By my
v|Ali ___ a new selfie on Instagram last night.|posted|tagged|blocked|followed
v|Someone ___ me in a funny meme.|tagged|posted|commented|took down
v|I ___ the post because it wasn't true.|took down|tagged|shared|liked
v|He ___ me because we had an argument.|blocked|followed|tagged|shared
v|Everyone ___ the video on their stories.|shared|blocked|took down|tagged` },
{ u: 14, t: 'Let\'s Cook!', g: 'defining and non-defining relative clauses', v: 'cooking', q: `
g|This is the restaurant ___ we had our first date.|where|which|who|whose
g|My aunt, ___ is a chef, makes amazing plov.|who|that|which|whose
g|The cake ___ you made was delicious.|that|who|where|whose
g|That's the man ___ son is a famous cook.|whose|who|which|who's
g|Plov, ___ is made with rice, is my favourite dish.|which|that|who|where
v|___ the soup before you serve it.|Taste|Roast|Steam|Burn
v|You can ___ the chicken in the oven for 40 minutes.|roast|stir|steam|taste
v|Always ___ the vegetables so they don't stick to the pan.|stir|roast|burn|taste
v|We usually ___ dumplings over hot water.|steam|roast|stir|burn
v|The sauce might ___ if you leave it too long.|burn|steam|stir|taste` },
{ u: 15, t: 'City or Country?', g: 'articles (a, an, the, no article)', v: 'city and country life', q: `
g|My aunt is ___ doctor.|a|the|an|—
g|We visited ___ Blue Mountains last summer.|the|a|—|an
g|I love ___ nature. I go hiking every weekend.|—|the|a|an
g|___ sun is very hot today.|The|A|—|An
g|She's ___ honest person.|an|a|the|—
v|There are lots of ___ in our city, including museums and sports centres.|facilities|wildlife|street lights|flowers
v|The city centre is full of ___ — you can hardly see the stars.|street lights|wildlife|facilities|flowers
v|There are still some beautiful ___ buildings nearby.|historic|history|historian|histories
v|I love the sound of the ___ in the countryside.|wildlife|facilities|traffic|street lights
v|Life in the countryside is ___ than in the city.|quieter|more quiet|quietest|quiet` },
{ u: 16, t: 'Lights, Camera, Action!', g: 'reported speech', v: 'film', q: `
g|"I've seen the film." → She said she ___ the film.|had seen|has seen|saw|sees
g|"I'll make another film." → He said he ___ another film.|would make|will make|makes|made
g|"I'm working on a new script." → She said she ___ on a new script.|was working|is working|works|has worked
g|"We can't come." → They said they ___ come.|couldn't|can't|won't|didn't
v|The actor's ___ was amazing — he made everyone cry.|performance|soundtrack|animation|plot
v|A ___ tells the actors what to do.|director|musician|reporter|producer
v|The ___ of The Lion King was written by Elton John.|soundtrack|actor|plot|scene
v|A film or play with singing and dancing:|musical|cartoon|thriller|documentary
v|Evan started making films with his dad's ___.|camera|keyboard|screen|speaker` },
{ u: 17, t: 'Getting the Message', g: 'reported questions', v: 'communication verbs', q: `
g|"Where do you live?" → She asked me where ___.|I lived|did I live|I live|do I live
g|"Are you hungry?" → He asked me ___ hungry.|if I was|was I|if was I|that I was
g|Sally wondered ___ there would be any food.|whether|that|what|did
g|"When did you last see your cousin?" → Mum asked me when I ___ my cousin.|had last seen|last saw|did last see|have last seen
v|I had to ___ to my teacher for sending the wrong file.|apologise|warn|remind|wonder
v|Don't forget to ___ your classmate about the homework.|remind|apologise|disagree|wonder
v|You should ___ your parents if you're going to be late.|warn|wonder|disagree|apologise
v|We started to ___ about which film to watch.|disagree|remind|warn|apologise
v|I ___ why she didn't call me.|wonder|remind|warn|apologise` },
{ u: 18, t: 'We Love Celebs!', g: 'have something done', v: 'celebrities', q: `
g|I had my phone ___ at the swimming pool.|stolen|steal|stole|stealing
g|Our neighbours had their house ___ twice this year.|burgled|burgle|burgling|to burgle
g|She's going to have her hair ___ tomorrow.|cut|cutting|to cut|cuts
g|We ___ our car washed every Saturday.|have|are|make|do
v|Ronaldo is really ___ — he always talks to his fans.|charming|curious|rude|nasty
v|Some fans are completely ___ their idols.|mad about|shy of|tired of|bored by
v|She helped a fan who was ill — she's such a ___ person.|caring|stressful|nasty|lonely
v|I was ___ when I saw my favourite celebrity at the airport.|delighted|nasty|lonely|bored
v|A person who loves a celebrity very much:|fan|idol|celebrity|star` },
{ u: 19, t: 'The World of Work', g: 'clauses of purpose, reason and contrast · as / like', v: 'work', q: `
g|Apply early ___ your request can be processed on time.|so that|because|whereas|although
g|I love cities, ___ my brother prefers the countryside.|whereas|so that|because|as
g|He worked ___ a waiter while he was at university.|as|like|for|how
g|She sings ___ a professional. She's amazing!|like|as|how|similar
g|___ he was tired, he finished the report.|Although|Because|So that|Whereas
v|The company needs someone who can ___ difficult customers.|handle|deliver|ride|imagine
v|Nelson Mandela ___ many great things in his life.|achieved|imagined|chose|admired
v|To be a good manager, you need to ___ a team.|run|dream|try|carry
v|I'm applying for a ___ at a bank.|position|career|salary|promotion
v|You get work experience when you do an ___.|internship|interview|application|employer` },
{ u: 20, t: 'Making Plans', g: 'verbs with two objects · phrasal verbs', v: 'hopes and plans', q: `
g|She sent ___.|me the photo|the photo me|to me the photo|me to the photo
g|My parents bought ___ for my birthday.|me a bike|a bike me|to me a bike|for me a bike
g|Can you lend ___?|me some money|some money me|to me some money|for me money
g|He gave the book ___.|to his sister|his sister|for his sister|at his sister
v|My father always ___ my ability to do well.|believes in|joins in|works out|goes for
v|You shouldn't ___ the chance to study abroad.|miss out on|believe in|join in|work out
v|It took us a while to ___ how to use the app.|work out|join in|miss out|believe in
v|Everyone is playing volleyball — come and ___!|join in|work out|miss out|believe in
v|If you really want it, ___!|go for it|miss out|work out|join in` }
];
