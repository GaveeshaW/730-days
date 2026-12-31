// 730 Days — the memories supplied so far, in chronological order.
// Each scene has a reusable illustration, narration, optional speech or a gentle choice.
const chapters = [
 {title:"The Birthday Boy",date:"28 May 2024",memory:"It started with a piece of cake",cover:"a0.webp",collect:"cake.webp",scenes:[
  {art:"a0.webp",place:"Allion Technologies · 11:00 AM",line:"Tuesday, 28 May 2024. Just a week into her internship, Gaveesha sat quietly with five fellow interns. She barely looked around the office."},
  {art:"a0.webp",place:"The office",speaker:"A voice across the office",line:"Everyone, come to the lunchroom! It's my birthday — there's cake for everyone.",bubble:"right"},
  {art:"a1.webp",place:"The interns’ table",speaker:"The birthday boy",line:"Come and join us for a piece of cake!",bubble:"right"},
  {art:"a1.webp",place:"The interns’ table",line:"She looked up. The unexpected invitation caught her completely off guard. She was shy, but she remembered that moment vividly."},
  {art:"a2.webp",place:"The lunchroom",line:"The six interns made their way to the lunchroom. The other employees were already gathering around the cake."},
  {art:"a2.webp",place:"The lunchroom",speaker:"Colleagues",line:"Happy birthday, Tharana!",bubble:"right"},
  {art:"a2.webp",place:"The lunchroom",line:"Now she knew his name.",next:"What happened next?"},
  {art:"a2.webp",place:"The lunchroom",speaker:"Gaveesha",line:"Happy birthday!",bubble:"left"},
  {art:"a2.webp",place:"The lunchroom",line:"Do you remember what she did after getting her slice of cake?",choices:[["Stayed for the celebration","The room was busy, but she was too shy to stay."],["Disappeared almost instantly","That was her very discreet escape."],["Went back to her friends","She carefully took the cake and slipped away."]]},
  {art:"a3.webp",place:"The office hallway",line:"Cake in hand, Gaveesha vanished from the lunchroom. An ordinary Tuesday became an unforgettable memory."}
 ]},
 {title:"Unspoken Words",date:"The following weeks · 2024",memory:"The familiar corridor",cover:"b0.webp",collect:"b0.webp",scenes:[
  {art:"b0.webp",place:"The office corridor",line:"After that birthday, Gaveesha grew curious about Tharana. Was he single? Where was he from? What else could she learn?"},
  {art:"a0.webp",place:"The interns’ table",line:"One of her intern friends also had a crush on him. Gaveesha joined in the friendly conversations and learned little details from the group."},
  {art:"b0.webp",place:"The walkway",line:"There were frequent glances on her walks towards the corridor. They hadn't really spoken much, so those brief moments stood out to her."},
  {art:"b0.webp",place:"The walkway",line:"One day Tharana was bent over his desk. Gaveesha couldn't see his face."},
  {art:"b0.webp",place:"The walkway",line:"His colleague leaned over, pinched him and said something. Tharana immediately looked up!",comic:true},
  {art:"b0.webp",place:"The corridor",line:"Gaveesha found the timing so funny that she laughed for the rest of the walk."}
 ]},
 {title:"An Unexpected Notification",date:"19 August 2024",memory:"The birthday message",cover:"b1.webp",collect:"b1.webp",scenes:[
  {art:"cake.webp",place:"Allion Technologies",line:"It was Gaveesha's birthday. She brought cake to the office, excited to give Tharana a piece this time."},
  {art:"a0.webp",place:"The office",line:"But he wasn't there. The day went on without the little celebration she had imagined."},
  {art:"b1.webp",place:"That evening",line:"Later, a notification appeared on her phone. Whose message could it be?",phone:"locked",next:"Open notification"},
  {art:"b1.webp",place:"That evening",speaker:"Tharana",line:"Happy birthday Gaveesha! 🎂",phone:"birthday"},
  {art:"b1.webp",place:"That evening",line:"It was such a simple message, but it made her day. She replied, delighted that he had remembered."}
 ]},
 {title:"Breaking the Silence",date:"Later in 2024",memory:"The first conversation",cover:"b2.webp",collect:"b2.webp",scenes:[
  {art:"b2.webp",place:"The office · late afternoon",line:"For a while after the birthday message, there wasn't much more conversation. Then one quiet evening, Gaveesha decided to go over to his desk."},
  {art:"b2.webp",place:"Tharana’s desk",speaker:"Gaveesha",line:"So, where are you from?",bubble:"left"},
  {art:"b2.webp",place:"Tharana’s desk",line:"They chatted for a while, getting to know a little more about each other."},
  {art:"b1.webp",place:"A few months later",line:"Then Gaveesha sent Tharana a reel for the first time. What would happen when he saw it?",phone:"reel",next:"View the reply"},
  {art:"b1.webp",place:"A few months later",line:"He replied to the reel, and they began texting casually. It was the beginning of more conversations.",phone:"reply"}
 ]},
 {title:"The 3:30 Coffee Break",date:"November 2024",memory:"The emerald",cover:"b3.webp",collect:"d3.webp",scenes:[
  {art:"b3.webp",place:"The lunchroom · 3:30 PM",line:"One random afternoon, Gaveesha went to the lunchroom for a Nescafé. The room was quiet."},
  {art:"b3.webp",place:"The lunchroom",line:"A few moments later, footsteps approached. It was Tharana. She felt shy, but they began chatting."},
  {art:"b3.webp",place:"The window counter",line:"The conversation turned to his work with gemstones.",next:"Listen to the conversation"},
  {art:"b3.webp",place:"The window counter",speaker:"Gaveesha",line:"What's the birthstone for August?",bubble:"left"},
  {art:"d3.webp",place:"The window counter",line:"He showed her the gemstone. Then she asked about another month without thinking too much."},
  {art:"b3.webp",place:"The window counter",speaker:"Gaveesha",line:"How about the month of May?",bubble:"left"},
  {art:"b3.webp",place:"The window counter",speaker:"Tharana",line:"May? Why?",bubble:"right"},
  {art:"b3.webp",place:"The window counter",line:"What little detail had she accidentally revealed?",choices:[["She remembered his birthday","Exactly — she had remembered May 28th since the birthday cake invitation."],["She was curious about gems","The gemstones were only part of the story. She had remembered his birthday."]]},
  {art:"b3.webp",place:"The window counter",speaker:"Gaveesha",line:"Well… that's your birth month, right?",bubble:"left"},
  {art:"d3.webp",place:"The window counter",line:"He smiled and showed her the May birthstone. That afternoon became the first of many long tea breaks."},
  {art:"b3.webp",place:"The lunchroom · 5:00 PM",line:"Soon, a 3:30 coffee break often stretched all the way to 5. The afternoon light changed, and the conversations became familiar.",evening:true}
 ]},
 {title:"A Christmas in White",date:"December 2024",memory:"The Christmas evening",cover:"c0.webp",collect:"c0.webp",scenes:[
  {art:"b1.webp",place:"A few days before the party",line:"Gaveesha asked if they could match outfits at the year-end office party. She was planning to buy a white dress.",phone:"match"},
  {art:"c0.webp",place:"The beachside restaurant",line:"Tharana agreed to wear a white shirt. On the day of the party, he kept texting until she reached the restaurant."},
  {art:"c0.webp",place:"The Christmas party",line:"After arriving, Gaveesha was too shy to talk with him much. She noticed another intern spending time with him by the sea and felt upset."},
  {art:"c0.webp",place:"The beach at night",line:"She left that evening without saying goodbye. Despite the matching outfits, it hadn't been the night she imagined.",evening:true},
  {art:"b1.webp",place:"Later that night",line:"Tharana messaged her throughout the night. As they chatted, the upset feelings gradually passed."},
  {art:"c0.webp",place:"A memory of Christmas",line:"The white outfits would be remembered — and would make a surprising return at another office celebration."}
 ]},
 {title:"The Pink Gerbera",date:"2 January 2025",memory:"The pink gerbera",cover:"c1.webp",collect:"d2.webp",scenes:[
  {art:"c1.webp",place:"Allion Technologies · New Year",line:"Thursday, 2 January 2025. The office reopened after the holidays. The lunchroom was decorated with traditional Sri Lankan food, lotus flowers and gerberas."},
  {art:"c1.webp",place:"The lunchroom · around 10:30 AM",line:"After everyone had eaten and left, Gaveesha returned to the lunchroom. Tharana came in a little later."},
  {art:"c1.webp",place:"The lunchroom",line:"He wore a white rolled-sleeve shirt with black denim. She wore the pink open-knit blouse over a black vest."},
  {art:"d2.webp",place:"The flowers",line:"Among the decorations was one little pink gerbera. Do you remember why this flower mattered?",choices:[["That little pink flower","It became the symbol of January 2nd."],["A familiar office decoration","This flower would become more than a decoration."]]},
  {art:"d2.webp",place:"The lunchroom",line:"Tharana placed one of the pink gerberas in her hair. For Gaveesha, that gesture marked the beginning of their relationship.",next:"Reveal the memory"},
  {art:"d2.webp",place:"2 January 2025",line:"Day 1 of 730. A new chapter began."}
 ]},
 {title:"Too Much Pizza",date:"25 February 2025",memory:"The first pizza outing",cover:"c2.webp",collect:"c2.webp",scenes:[
  {art:"c2.webp",place:"Pizza Hut",line:"25 February 2025. Their first official outing was a trip to Pizza Hut. There was an offer, so Gaveesha ordered plenty."},
  {art:"c2.webp",place:"The pizza table",line:"The pizzas arrived. There was far more food than they could comfortably finish."},
  {art:"c2.webp",place:"The pizza table",line:"So what became of all that leftover pizza?",choices:[["Take it back for friends","That's what happened. The friends got a little surprise too."],["Pack the leftovers","They packed the rest and carried it back for their friends."]]},
  {art:"c2.webp",place:"The pizza table",line:"They packed up the remaining pizza and took it to their friends. The first outing became an amusing story to remember."}
 ]},
 {title:"Made from Scratch",date:"28 April 2025",memory:"The pink-ribbon cookies",cover:"d0.webp",collect:"d0.webp",scenes:[
  {art:"d0.webp",place:"A homemade surprise",line:"28 April 2025. Gaveesha baked chocolate chip cookies herself, then carefully wrapped them in clear cellophane."},
  {art:"d0.webp",place:"A little gift",line:"She tied the package with a pink satin ribbon. A handmade gift, from start to finish.",next:"Untie the pink ribbon",ribbon:true},
  {art:"d1.webp",place:"A little gift",line:"Inside were the homemade chocolate chip cookies. A small gesture, made with care and time."}
 ]},
 {title:"Accidentally Matching",date:"30 April 2025",memory:"The black-and-white Avurudu photo",cover:"c3.webp",collect:"c3.webp",scenes:[
  {art:"c3.webp",place:"Allion Technologies · Avurudu",line:"30 April 2025. The office was decorated for the Avurudu celebration. This time, unlike Christmas, no matching outfits had been planned."},
  {art:"c3.webp",place:"The celebration",line:"Gaveesha had thought about asking, but they hadn't discussed a colour. What a surprise when they both arrived!",next:"Reveal the outfits"},
  {art:"c3.webp",place:"The celebration",line:"Black and white. Her black blouse and two-tone traditional outfit; his white shirt and black sarong. The matching happened all on its own."},
  {art:"c3.webp",place:"The celebration",line:"A photo captured the unplanned coincidence. A little callback to Christmas, and another memory worth keeping."}
 ]}
];

// The second half of the memory book. Illustrations are original, not personal photos.
chapters.push(
 {title:"A Birthday Above Colombo",date:"28 May 2025",memory:"A table above the city",cover:"new-a0.webp",collect:"new-e0.webp",scenes:[
  {art:"new-a0.webp",place:"Before his birthday",line:"Gaveesha wanted to make Tharana's first birthday of their relationship special. She asked whether he would be in Colombo on the 28th."},
  {art:"new-a0.webp",place:"28 May · Colombo",line:"He would be in the city, so she reserved a lunch table high above Colombo, with a birthday cake arranged in advance."},
  {art:"new-a0.webp",place:"A table by the window",line:"The city stretched below the pink-tinted windows. They finally had a birthday celebration of their own."},
  {art:"new-e0.webp",place:"The birthday table",line:"A little piece of cake, almost exactly a year after the cake that started everything.",next:"Save the memory"}
 ]},
 {title:"A Single Red Rose",date:"11 June 2025",memory:"The first red rose",cover:"new-a1.webp",collect:"new-a1.webp",scenes:[
  {art:"new-a1.webp",place:"11 June · The office",line:"One day Tharana brought Gaveesha a single red rose, wrapped in deep red paper with tiny white flowers and green leaves."},
  {art:"new-a1.webp",place:"A little surprise",line:"It was only one rose — but it was a moment she remembered.",next:"Keep the rose"},
  {art:"new-a1.webp",place:"The memory album",line:"Later bouquets would grow bigger. This was the little beginning."}
 ]},
 {title:"A Picture Together",date:"1 July 2025",memory:"The mirror photograph",cover:"new-a2.webp",collect:"new-a2.webp",scenes:[
  {art:"new-a2.webp",place:"1 July · A snapshot",line:"Gaveesha and Tharana took a mirror picture together. Her white dotted dress and his blue checked shirt made the snapshot easy to recognize."},
  {art:"new-a2.webp",place:"A keepsake",line:"A quick picture turned into one of the images that marked their time at the office.",next:"Save the picture"}
 ]},
 {title:"Among Friends",date:"31 July 2025",memory:"The farewell outing",cover:"new-a3.webp",collect:"new-a3.webp",scenes:[
  {art:"new-a3.webp",place:"31 July · An evening with friends",line:"The office friends gathered to say goodbye to a colleague. It was Gaveesha and Tharana's first outing together with their group."},
  {art:"new-a3.webp",place:"Under the fairy lights",line:"A familiar group, a new setting, and another evening to add to the memory album."},
  {art:"new-a3.webp",place:"The farewell",line:"Which detail brings back that evening?",choices:[["The fairy lights","Little lights and familiar faces made the evening memorable."],["The friends","It was their first group outing together."]]}
 ]},
 {title:"Happy Birthday, Love",date:"19 August 2025",memory:"The birthday cake and flowers",cover:"new-b0.webp",collect:"new-e1.webp",scenes:[
  {art:"b3.webp",place:"The office · Morning",line:"On Gaveesha's birthday, Tharana brought her to the familiar lunchroom. There was a surprise waiting."},
  {art:"new-b0.webp",place:"The window counter",line:"Red roses, white chrysanthemums, black wrapping and a red ribbon. The bouquet was waiting in the sunshine.",next:"See the surprise"},
  {art:"new-b0.webp",place:"The birthday morning",line:"From a single rose in June to this bouquet in August — the flowers had already grown."},
  {art:"new-e1.webp",place:"A birthday lunch",line:"At lunch, he had arranged a small chocolate cake and asked for a special message on the plate."},
  {art:"new-e1.webp",place:"The dessert plate",line:"The chocolate writing read: “Happy Birthday Love...” It was the detail that brought tears to her eyes.",next:"Remember the message",inscription:"Happy Birthday Love..."},
  {art:"new-b0.webp",place:"That evening",line:"Later, he gave her a Spa Ceylon gift bag. The surprises made their first celebration of her birthday especially memorable."}
 ]},
 {title:"The Silver Screen",date:"21 August 2025",memory:"Two cinema seats",cover:"new-b1.webp",collect:"new-b1.webp",scenes:[
  {art:"new-b1.webp",place:"21 August · The cinema",line:"Just two days after her birthday, they went to their first movie together."},
  {art:"new-b1.webp",place:"The blue-lit auditorium",line:"The lights dimmed, the screen lit up, and the blue glow filled the familiar photo of that evening.",next:"Save the cinema memory"}
 ]},
 {title:"A New Routine",date:"18 September 2025",memory:"A university visit",cover:"new-b2.webp",collect:"new-b2.webp",scenes:[
  {art:"b0.webp",place:"18 September · The office",line:"University was beginning, three days a week. Gaveesha said goodbye to the routine of seeing Tharana at the office every day."},
  {art:"new-b2.webp",place:"A day near university",line:"He came to visit her near university, and they went to Bing Chun to hang out and catch up."},
  {art:"new-b2.webp",place:"The café",line:"The busy routine had changed, but they still found time for a little café visit."}
 ]},
 {title:"Before Goodbye",date:"1 December 2025",memory:"A December café outing",cover:"new-b3.webp",collect:"new-b3.webp",scenes:[
  {art:"new-b3.webp",place:"1 December · Colombo",line:"Gaveesha had decided to leave the company. She wanted to enjoy the time she still had in their familiar daily routine."},
  {art:"new-b3.webp",place:"A little café",line:"They went to Ibsons for a small outing. Sometimes a simple conversation over a table was enough."}
 ]},
 {title:"The Last Day",date:"30 January 2026",memory:"The official photograph",cover:"new-c0.webp",collect:"new-c0.webp",scenes:[
  {art:"a0.webp",place:"30 January · Allion Technologies",line:"Her last day at Allion Technologies arrived. By coincidence it was also the company's year-end celebration, held in January."},
  {art:"new-c0.webp",place:"The year-end party",line:"They wore black. Against a deep blue backdrop of sparkling stars and moons, they posed for the official photographer."},
  {art:"new-c0.webp",place:"The photograph",line:"In front of their office friends, they captured a picture together on the final day of that familiar chapter.",next:"Save the photograph"}
 ]},
 {title:"Together Again",date:"25 February 2026",memory:"A February reunion",cover:"new-c1.webp",collect:"new-c1.webp",scenes:[
  {art:"new-c1.webp",place:"25 February · Colombo",line:"After nearly a month of not meeting in person, they finally had a day out together again."},
  {art:"new-c1.webp",place:"A quiet afternoon",line:"With the office routine behind them, catching up in person felt like an occasion of its own."}
 ]},
 {title:"A Little Café Reunion",date:"4 May 2026",memory:"A May afternoon",cover:"new-c2.webp",collect:"new-c2.webp",scenes:[
  {art:"new-c2.webp",place:"4 May · A café in Colombo",line:"After another long stretch apart, Tharana was in Colombo. They met at a little café."},
  {art:"new-c2.webp",place:"The café table",line:"No big occasion was needed. They were able to spend a little time together and catch up."}
 ]},
 {title:"The Pink Plush",date:"28 May 2026",memory:"The pink arcade plush",cover:"new-c3.webp",collect:"new-c3.webp",scenes:[
  {art:"new-c3.webp",place:"28 May · One Galle Face",line:"For Tharana's next birthday, they started with a visit to the mall and its brightly lit toy arcade."},
  {art:"new-c3.webp",place:"The arcade",line:"Gaveesha had an unexpected surprise: she finally got a pink plush toy from the arcade machine!",next:"Reveal the keepsake"},
  {art:"new-c3.webp",place:"A birthday souvenir",line:"The little pink toy became one of her favourite reminders of that day."},
  {art:"new-e2.webp",place:"A birthday lunch",line:"After exploring a new hotel, they sat down for another birthday buffet and a chocolate cake."},
  {art:"new-e2.webp",place:"The birthday table",line:"Two years after the original birthday invitation, cake was still part of the story."}
 ]},
 {title:"A Birthday Unlike Any Other",date:"19 August 2026",memory:"The biggest bouquet",cover:"new-d0.webp",collect:"new-d0.webp",scenes:[
  {art:"new-d0.webp",place:"19 August · A Japanese restaurant",line:"This time Tharana planned something different for Gaveesha's birthday: lunch at a Japanese restaurant, rather than their usual buffet."},
  {art:"new-d0.webp",place:"The teppanyaki counter",line:"A chef prepared their meal in front of them, lighting up the grill in a dramatic live cooking show.",next:"Watch the scene"},
  {art:"new-d0.webp",place:"The birthday flowers",line:"There was an enormous bouquet too — deep red roses, bright yellow chrysanthemums, and leafy greens."},
  {art:"new-d0.webp",place:"A birthday tradition",line:"Can you remember how the flowers changed over the years?",choices:[["One rose, then red and white, then red and yellow","Each bouquet was bigger than the one before."],["The flowers kept getting bigger","From the single rose to the largest birthday bouquet."]]},
  {art:"new-d0.webp",place:"The birthday lunch",line:"A different kind of birthday lunch, a familiar tradition of flowers, and a new memory to keep."}
 ]},
 {title:"A Day to Remember",date:"10 October 2026",memory:"The day and the concert",cover:"new-d1.webp",collect:"new-e3.webp",scenes:[
  {art:"new-d1.webp",place:"10 October · A poolside day out",line:"After another long-distance stretch, they met for a peaceful day out. The garden and turquoise pool made for a refreshing change of scene."},
  {art:"new-d1.webp",place:"A quiet afternoon",line:"There was time to relax and enjoy the day away from their usual routines."},
  {art:"new-e3.webp",place:"That evening · A concert",line:"That same evening, they joined their friends at a concert. Colourful lights, a packed audience and live music filled the venue."},
  {art:"new-e3.webp",place:"The concert",line:"Gaveesha remembered feeling safe among the busy crowd. It was the longest day they had spent together, from daylight to night."}
 ]},
 {title:"Something Blue",date:"11 December 2026",memory:"A wedding in blue",cover:"new-d2.webp",collect:"new-d2.webp",scenes:[
  {art:"new-d2.webp",place:"11 December · A friend's wedding",line:"They attended the wedding of a mutual friend — their first wedding together."},
  {art:"new-d2.webp",place:"The terrace",line:"Gaveesha wore an embroidered light-blue saree. Tharana wore a blue suit and white shirt. A cloudy Colombo sky framed the occasion."},
  {art:"new-d2.webp",place:"A wedding memory",line:"Another matching outfit, another celebration with familiar faces, another picture for the album.",next:"Save the wedding memory"}
 ]},
 {title:"Until Next Time",date:"28 December 2026",memory:"A day without a photograph",cover:"new-d3.webp",collect:"new-d3.webp",scenes:[
  {art:"new-d3.webp",place:"28 December · Colombo",line:"Their most recent day out came just before the new year. This time, Gaveesha had no photograph to look back on."},
  {art:"new-d3.webp",place:"An illustrated memory",line:"She remembered the outfits: her black top and red-and-black floral skirt, his black-and-white patterned sweater with rolled sleeves and black denim."},
  {art:"new-d3.webp",place:"A December afternoon",line:"They spent the day together, enjoying the time before another stretch apart."},
  {art:"new-d3.webp",place:"The last page of 2026",line:"Not every memory needs a photograph. Some remain vivid in the stories people tell.",next:"Keep this memory"}
 ]}
);
