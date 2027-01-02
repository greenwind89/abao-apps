// 10 Curated English Vocabulary Worlds (150 words from Kindergarten to Grade 2+) + Quests, Ranks & Boutique
window.VocabData = (() => {
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const WORLDS = [
    {
      id: "animals",
      num: 1,
      name: "Animal Kingdom",
      icon: "🐾",
      grade: "Kindergarten",
      gradeCode: "K",
      bossEmoji: "🦁",
      bossName: "King Lion Quiz",
      desc: "Meet cute pets, forest friends, and wild safari animals!",
      words: [
        { word: "cat", emoji: "🐱", syl: "cat", part: "noun", hint: "A soft pet that says meow and loves naps.", sentence: "The sleepy ___ curled up on the sofa." },
        { word: "dog", emoji: "🐶", syl: "dog", part: "noun", hint: "A friendly pet that wags its tail and barks.", sentence: "My happy ___ loves to chase the ball." },
        { word: "duck", emoji: "🦆", syl: "duck", part: "noun", hint: "A water bird that swims in ponds and says quack.", sentence: "The yellow ___ splashed in the pond." },
        { word: "frog", emoji: "🐸", syl: "frog", part: "noun", hint: "A green hopper that sits on lily pads.", sentence: "A tiny green ___ jumped onto a leaf." },
        { word: "bird", emoji: "🐦", syl: "bird", part: "noun", hint: "An animal with feathers and wings that sings.", sentence: "A blue ___ sang outside my window." },
        { word: "fish", emoji: "🐠", syl: "fish", part: "noun", hint: "An animal with fins that breathes underwater.", sentence: "An orange ___ swam around the coral." },
        { word: "bear", emoji: "🐻", syl: "bear", part: "noun", hint: "A big furry forest animal that loves berries and honey.", sentence: "The big brown ___ ate sweet berries." },
        { word: "rabbit", emoji: "🐰", syl: "rab·bit", part: "noun", hint: "A fluffy hopper with long ears and a cotton tail.", sentence: "The white ___ nibbled on a crunchy carrot." },
        { word: "turtle", emoji: "🐢", syl: "tur·tle", part: "noun", hint: "A slow animal that carries a hard shell on its back.", sentence: "The little ___ hid inside its shell." },
        { word: "monkey", emoji: "🐵", syl: "mon·key", part: "noun", hint: "A playful climber with a long tail that swings in trees.", sentence: "A silly ___ swung from branch to branch." },
        { word: "tiger", emoji: "🐯", syl: "ti·ger", part: "noun", hint: "A giant wild cat with orange fur and black stripes.", sentence: "The striped ___ walked quietly through the grass." },
        { word: "panda", emoji: "🐼", syl: "pan·da", part: "noun", hint: "A black-and-white bear that munches bamboo.", sentence: "The fluffy ___ chewed on green bamboo." },
        { word: "zebra", emoji: "🦓", syl: "ze·bra", part: "noun", hint: "An animal like a horse covered in black and white stripes.", sentence: "A fast ___ galloped across the sunny plain." },
        { word: "whale", emoji: "🐳", syl: "whale", part: "noun", hint: "A giant ocean animal that spouts water from its top.", sentence: "The huge blue ___ leaped above the waves." },
        { word: "elephant", emoji: "🐘", syl: "el·e·phant", part: "noun", hint: "A huge gray animal with big ears and a long trunk.", sentence: "The gentle ___ sprayed water with its trunk." },
      ],
    },
    {
      id: "kitchen",
      num: 2,
      name: "Yummy Kitchen",
      icon: "🍓",
      grade: "Kindergarten",
      gradeCode: "K",
      bossEmoji: "🧁",
      bossName: "Master Chef Quiz",
      desc: "Learn tasty fruits, snacks, drinks, and sweet treats!",
      words: [
        { word: "apple", emoji: "🍎", syl: "ap·ple", part: "noun", hint: "A round red or green fruit that crunches when you bite it.", sentence: "I packed a shiny red ___ for lunch." },
        { word: "banana", emoji: "🍌", syl: "ba·nan·a", part: "noun", hint: "A long yellow fruit that you peel before eating.", sentence: "She peeled a sweet yellow ___ for breakfast." },
        { word: "grape", emoji: "🍇", syl: "grape", part: "noun", hint: "A tiny round purple or green fruit that grows in bunches.", sentence: "I ate a juicy purple ___ from the bowl." },
        { word: "peach", emoji: "🍑", syl: "peach", part: "noun", hint: "A soft fuzzy orange-pink fruit with a big pit inside.", sentence: "This ripe summer ___ tastes so sweet!" },
        { word: "carrot", emoji: "🥕", syl: "car·rot", part: "noun", hint: "A crunchy orange vegetable that grows underground.", sentence: "The bunny crunched on a fresh ___." },
        { word: "bread", emoji: "🍞", syl: "bread", part: "noun", hint: "A warm baked food used to make sandwiches and toast.", sentence: "Dad sliced warm ___ for our sandwiches." },
        { word: "cheese", emoji: "🧀", syl: "cheese", part: "noun", hint: "A yummy yellow food made from milk that melts on pizza.", sentence: "Mice love nibbling on yellow ___." },
        { word: "cookie", emoji: "🍪", syl: "cook·ie", part: "noun", hint: "A small round baked treat often filled with chocolate chips.", sentence: "I shared a chocolate chip ___ with my sister." },
        { word: "honey", emoji: "🍯", syl: "hon·ey", part: "noun", hint: "A thick, golden sweet syrup made by busy bees.", sentence: "Bees make golden ___ inside their hive." },
        { word: "milk", emoji: "🥛", syl: "milk", part: "noun", hint: "A creamy white drink that helps your bones grow strong.", sentence: "I poured a cold glass of ___ with dinner." },
        { word: "juice", emoji: "🧃", syl: "juice", part: "noun", hint: "A sweet drink squeezed from fresh fruits like oranges.", sentence: "She sipped cool orange ___ through a straw." },
        { word: "salad", emoji: "🥗", syl: "sal·ad", part: "noun", hint: "A healthy bowl of fresh green leaves and veggies.", sentence: "We mixed lettuce and tomatoes into a fresh ___." },
        { word: "pizza", emoji: "🍕", syl: "piz·za", part: "noun", hint: "A round baked pie topped with tomato sauce and melted cheese.", sentence: "Everyone grabbed a hot slice of ___." },
        { word: "cupcake", emoji: "🧁", syl: "cup·cake", part: "noun", hint: "A tiny cake with swirly frosting on top.", sentence: "Her birthday ___ had pink sprinkles on top." },
        { word: "watermelon", emoji: "🍉", syl: "wa·ter·mel·on", part: "noun", hint: "A huge green summer fruit that is juicy red inside.", sentence: "We ate cool slices of ___ at the picnic." },
      ],
    },
    {
      id: "home-school",
      num: 3,
      name: "Home & School",
      icon: "🏡",
      grade: "Grade K–1",
      gradeCode: "G1",
      bossEmoji: "🦉",
      bossName: "Owl Teacher Quiz",
      desc: "Everyday objects around your bedroom, house, and classroom!",
      words: [
        { word: "book", emoji: "📖", syl: "book", part: "noun", hint: "Pages put together with stories or pictures to read.", sentence: "Mom read a bedtime ___ before sleep." },
        { word: "pencil", emoji: "✏️", syl: "pen·cil", part: "noun", hint: "A wooden tool with an eraser used for writing and drawing.", sentence: "I sharpened my yellow ___ to write my name." },
        { word: "crayon", emoji: "🖍️", syl: "cray·on", part: "noun", hint: "A colorful stick of wax used for coloring pictures.", sentence: "She colored the rainbow with a pink ___." },
        { word: "ruler", emoji: "📏", syl: "ru·ler", part: "noun", hint: "A straight tool with numbers used to measure how long things are.", sentence: "Use a ___ to draw a neat straight line." },
        { word: "desk", emoji: "🪑", syl: "desk", part: "noun", hint: "A table where you sit to draw, read, or do homework.", sentence: "She kept her crayons tidy on her ___." },
        { word: "clock", emoji: "⏰", syl: "clock", part: "noun", hint: "Something that ticks and tells you what time it is.", sentence: "The ___ on the wall showed eight o'clock." },
        { word: "lamp", emoji: "💡", syl: "lamp", part: "noun", hint: "A light you switch on when a room gets dark.", sentence: "Turn on the bedside ___ so we can read." },
        { word: "pillow", emoji: "🛏️", syl: "pil·low", part: "noun", hint: "A soft fluffy cushion where you rest your head at night.", sentence: "My head sank into the soft ___." },
        { word: "blanket", emoji: "🧣", syl: "blan·ket", part: "noun", hint: "A warm soft cover you pull over yourself in bed.", sentence: "She wrapped up in a cozy ___ on the couch." },
        { word: "mirror", emoji: "🪞", syl: "mir·ror", part: "noun", hint: "Shiny glass where you can see your own reflection.", sentence: "I smiled at myself in the bathroom ___." },
        { word: "window", emoji: "🪟", syl: "win·dow", part: "noun", hint: "Clear glass in a wall so you can look outside.", sentence: "Raindrops tapped gently against the ___." },
        { word: "garden", emoji: "🌷", syl: "gar·den", part: "noun", hint: "An outdoor yard where flowers and vegetables grow.", sentence: "Butterflies danced in Grandma's flower ___." },
        { word: "backpack", emoji: "🎒", syl: "back·pack", part: "noun", hint: "A bag with two straps you wear on your shoulders for school.", sentence: "I zipped my lunchbox inside my ___." },
        { word: "library", emoji: "📚", syl: "li·brar·y", part: "noun", hint: "A quiet place filled with hundreds of books you can borrow.", sentence: "We borrowed three fairy tale books from the ___." },
        { word: "umbrella", emoji: "☂️", syl: "um·brel·la", part: "noun", hint: "A folding cover you hold above your head to stay dry in rain.", sentence: "Open your pink ___ because it started to rain!" },
      ],
    },
    {
      id: "actions",
      num: 4,
      name: "Action Heroes",
      icon: "🤸",
      grade: "Grade 1",
      gradeCode: "G1",
      bossEmoji: "🦸‍♀️",
      bossName: "Hero Action Quiz",
      desc: "Exciting doing words (verbs!) that bring your stories to life!",
      words: [
        { word: "jump", emoji: "🦘", syl: "jump", part: "verb", hint: "To push off the ground with your feet into the air.", sentence: "How high can you ___ over the rope?" },
        { word: "climb", emoji: "🧗", syl: "climb", part: "verb", hint: "To use your hands and feet to go up a ladder, tree, or hill.", sentence: "The squirrel can ___ right up the tall oak tree." },
        { word: "swim", emoji: "🏊", syl: "swim", part: "verb", hint: "To move smoothly through water by kicking and paddling.", sentence: "Dolphins love to ___ fast through the waves." },
        { word: "dance", emoji: "💃", syl: "dance", part: "verb", hint: "To move and twirl your body along to music.", sentence: "Turn up the music so we can ___!" },
        { word: "laugh", emoji: "😂", syl: "laugh", part: "verb", hint: "To make a happy giggling sound when something is funny.", sentence: "The silly clown made all the kids ___." },
        { word: "whisper", emoji: "🤫", syl: "whis·per", part: "verb", hint: "To speak very, very softly so only someone close can hear.", sentence: "Please ___ quietly inside the library." },
        { word: "listen", emoji: "👂", syl: "lis·ten", part: "verb", hint: "To pay close attention with your ears.", sentence: "Close your eyes and ___ to the singing birds." },
        { word: "share", emoji: "🤝", syl: "share", part: "verb", hint: "To let someone else enjoy part of what you have.", sentence: "Kind friends always ___ their toys and snacks." },
        { word: "build", emoji: "🧱", syl: "build", part: "verb", hint: "To put pieces together to make a house, tower, or castle.", sentence: "Let's ___ a giant sandcastle at the beach!" },
        { word: "explore", emoji: "🧭", syl: "ex·plore", part: "verb", hint: "To travel around a new place to see what you can find.", sentence: "We walked along the trail to ___ the forest." },
        { word: "paint", emoji: "🎨", syl: "paint", part: "verb", hint: "To make colorful art using a brush and bright colors.", sentence: "I want to ___ a purple unicorn on my paper." },
        { word: "carry", emoji: "🛍️", syl: "car·ry", part: "verb", hint: "To hold something in your hands and bring it with you.", sentence: "Can you help me ___ this basket of apples?" },
        { word: "chase", emoji: "🏃", syl: "chase", part: "verb", hint: "To run quickly after someone or something in play.", sentence: "The playful puppy loves to ___ soap bubbles." },
        { word: "discover", emoji: "🔍", syl: "dis·cov·er", part: "verb", hint: "To find something amazing that you never knew before.", sentence: "We went to the beach to ___ shiny seashells." },
        { word: "celebrate", emoji: "🎉", syl: "cel·e·brate", part: "verb", hint: "To have a joyful party for a special happy day.", sentence: "We blew up balloons to ___ her birthday!" },
      ],
    },
    {
      id: "nature",
      num: 5,
      name: "Nature & Weather",
      icon: "🌦️",
      grade: "Grade 1",
      gradeCode: "G1",
      bossEmoji: "🌈",
      bossName: "Storm & Sky Quiz",
      desc: "Explore sparkling weather, tall mountains, oceans, and forests!",
      words: [
        { word: "rainbow", emoji: "🌈", syl: "rain·bow", part: "noun", hint: "A bright colorful arch in the sky after it rains.", sentence: "After the shower, a bright ___ appeared in the sky." },
        { word: "cloud", emoji: "☁️", syl: "cloud", part: "noun", hint: "A fluffy white or gray puff floating high in the sky.", sentence: "That fluffy ___ looks just like a bunny!" },
        { word: "thunder", emoji: "⛈️", syl: "thun·der", part: "noun", hint: "The loud booming sound you hear during a storm.", sentence: "We heard a loud rumble of ___ outside." },
        { word: "lightning", emoji: "⚡", syl: "light·ning", part: "noun", hint: "A bright zig-zag flash of light across a stormy sky.", sentence: "A bright flash of ___ lit up the dark clouds." },
        { word: "breeze", emoji: "🍃", syl: "breeze", part: "noun", hint: "A soft, gentle wind that feels nice on your face.", sentence: "A cool summer ___ made the wind chimes tinkle." },
        { word: "puddle", emoji: "💧", syl: "pud·dle", part: "noun", hint: "A little pool of rainwater left on the sidewalk.", sentence: "She jumped into a muddy ___ with her rain boots!" },
        { word: "snowflake", emoji: "❄️", syl: "snow·flake", part: "noun", hint: "One tiny lacy crystal of falling winter snow.", sentence: "A tiny ___ melted right on my nose." },
        { word: "sunshine", emoji: "☀️", syl: "sun·shine", part: "noun", hint: "Warm bright golden light coming from the sun.", sentence: "Golden ___ streamed through the bedroom curtains." },
        { word: "forest", emoji: "🌲", syl: "for·est", part: "noun", hint: "A big wild land covered with lots and lots of trees.", sentence: "Deer and owls live deep inside the green ___." },
        { word: "mountain", emoji: "🏔️", syl: "moun·tain", part: "noun", hint: "A giant rocky hill that reaches high into the clouds.", sentence: "Snow sparkled on top of the tall ___." },
        { word: "island", emoji: "🏝️", syl: "is·land", part: "noun", hint: "A piece of land with water all the way around it.", sentence: "We took a boat across the sea to a sunny ___." },
        { word: "ocean", emoji: "🌊", syl: "o·cean", part: "noun", hint: "A huge body of salty blue water where whales live.", sentence: "Waves rolled softly onto the ___ beach." },
        { word: "volcano", emoji: "🌋", syl: "vol·ca·no", part: "noun", hint: "A special mountain that can puff smoke and hot glowing lava.", sentence: "We built a baking-soda ___ in science class!" },
        { word: "season", emoji: "🍂", syl: "sea·son", part: "noun", hint: "One of the four parts of the year: spring, summer, fall, or winter.", sentence: "Spring is my favorite ___ because flowers bloom." },
        { word: "meadow", emoji: "🌼", syl: "mead·ow", part: "noun", hint: "A wide grassy field filled with wildflowers.", sentence: "Ponies ran happily across the sunny ___." },
      ],
    },
    {
      id: "adjectives",
      num: 6,
      name: "Sparkle Words",
      icon: "✨",
      grade: "Grade 1–2",
      gradeCode: "G2",
      bossEmoji: "🧚",
      bossName: "Fairy Adjectives Quiz",
      desc: "Awesome describing words (adjectives!) to paint vivid pictures with words!",
      words: [
        { word: "brave", emoji: "🦁", syl: "brave", part: "adjective", hint: "Not letting fear stop you when trying something tricky.", sentence: "The ___ little knight walked into the dark cave." },
        { word: "gentle", emoji: "🕊️", syl: "gen·tle", part: "adjective", hint: "Kind, soft, and careful so you don't hurt anyone.", sentence: "Be very ___ when you pet the tiny kitten." },
        { word: "curious", emoji: "🧐", syl: "cu·ri·ous", part: "adjective", hint: "Eager to ask questions and learn how things work.", sentence: "The ___ puppy sniffed every corner of the yard." },
        { word: "clever", emoji: "🦊", syl: "clev·er", part: "adjective", hint: "Quick at thinking of smart ideas and solving puzzles.", sentence: "The ___ fox figured out how to open the gate." },
        { word: "friendly", emoji: "🤗", syl: "friend·ly", part: "adjective", hint: "Warm, welcoming, and nice to everyone you meet.", sentence: "Our ___ neighbor always waves hello to us." },
        { word: "gigantic", emoji: "🦕", syl: "gi·gan·tic", part: "adjective", hint: "Much, much bigger than normal — super huge!", sentence: "A ___ dinosaur footprint was found in the rock." },
        { word: "tiny", emoji: "🐞", syl: "ti·ny", part: "adjective", hint: "Very, very small — like a ladybug on a leaf.", sentence: "A ___ ladybug landed right on my thumb." },
        { word: "bright", emoji: "🌟", syl: "bright", part: "adjective", hint: "Shining with lots of clear, cheerful light.", sentence: "One ___ star twinkled above the rooftop." },
        { word: "smooth", emoji: "🪨", syl: "smooth", part: "adjective", hint: "Flat and silky with no bumps or rough spots.", sentence: "She found a flat, ___ pebble by the river." },
        { word: "bumpy", emoji: "🚜", syl: "bump·y", part: "adjective", hint: "Covered with little lumps so it shakes up and down.", sentence: "The wagon bounced along the ___ dirt road." },
        { word: "cozy", emoji: "🛋️", syl: "co·zy", part: "adjective", hint: "Warm, snug, and super comfortable inside.", sentence: "Our reading nook feels warm and ___ on rainy days." },
        { word: "sparkling", emoji: "💎", syl: "spar·kling", part: "adjective", hint: "Shining with lots of tiny twinkling flashes of light.", sentence: "The princess wore a ___ diamond tiara." },
        { word: "patient", emoji: "🐢", syl: "pa·tient", part: "adjective", hint: "Able to wait calmly without getting upset.", sentence: "Wait with a ___ smile while the cookies bake." },
        { word: "proud", emoji: "🏆", syl: "proud", part: "adjective", hint: "Feeling super happy about something great you did.", sentence: "She felt so ___ after riding her bike all alone!" },
        { word: "honest", emoji: "💖", syl: "hon·est", part: "adjective", hint: "Always telling the truth even when it is hard.", sentence: "An ___ friend tells the truth every time." },
      ],
    },
    {
      id: "community",
      num: 7,
      name: "Helpers & Town",
      icon: "🏙️",
      grade: "Grade 1–2",
      gradeCode: "G2",
      bossEmoji: "👩‍🚀",
      bossName: "Town Helpers Quiz",
      desc: "Meet amazing community helpers and fun places around town!",
      words: [
        { word: "doctor", emoji: "👩‍⚕️", syl: "doc·tor", part: "noun", hint: "A caring helper who checks your health when you feel sick.", sentence: "The kind ___ listened to my heartbeat." },
        { word: "teacher", emoji: "👩‍🏫", syl: "teach·er", part: "noun", hint: "Someone at school who helps children learn new things.", sentence: "Our ___ showed us how to read a new story." },
        { word: "baker", emoji: "👩‍🍳", syl: "bak·er", part: "noun", hint: "A person who makes fresh bread, muffins, and cakes.", sentence: "The ___ pulled warm cinnamon rolls from the oven." },
        { word: "farmer", emoji: "🧑‍🌾", syl: "farm·er", part: "noun", hint: "A hard worker who grows vegetables and cares for barn animals.", sentence: "The ___ picked baskets of red strawberries." },
        { word: "pilot", emoji: "👩‍✈️", syl: "pi·lot", part: "noun", hint: "A trained person who flies an airplane high in the sky.", sentence: "The ___ landed the airplane smoothly on the runway." },
        { word: "artist", emoji: "👩‍🎨", syl: "art·ist", part: "noun", hint: "A creative person who paints, draws, or makes sculptures.", sentence: "The ___ painted a giant mural of dolphins." },
        { word: "scientist", emoji: "👩‍🔬", syl: "sci·en·tist", part: "noun", hint: "Someone who does experiments to discover how nature works.", sentence: "The ___ looked at tiny drops of water under a lens." },
        { word: "astronaut", emoji: "👩‍🚀", syl: "as·tro·naut", part: "noun", hint: "A brave explorer who travels into outer space in a rocket.", sentence: "The ___ floated weightlessly inside the spaceship." },
        { word: "hospital", emoji: "🏥", syl: "hos·pi·tal", part: "noun", hint: "A big building where doctors and nurses help people get well.", sentence: "The ambulance drove safely to the ___." },
        { word: "museum", emoji: "🏛️", syl: "mu·se·um", part: "noun", hint: "A special place where you visit art, fossils, and history.", sentence: "We saw a huge dinosaur skeleton at the ___." },
        { word: "bakery", emoji: "🥐", syl: "bak·er·y", part: "noun", hint: "A yummy shop that smells like fresh bread and cupcakes.", sentence: "The ___ on the corner sells warm croissants." },
        { word: "market", emoji: "🛒", syl: "mar·ket", part: "noun", hint: "A busy place where families buy fresh fruit and food.", sentence: "We bought sweet mangoes at the Saturday ___." },
        { word: "theater", emoji: "🎭", syl: "the·a·ter", part: "noun", hint: "A big room with rows of seats to watch plays or movies.", sentence: "The lights dimmed inside the ___ before the play began." },
        { word: "bridge", emoji: "🌉", syl: "bridge", part: "noun", hint: "A strong road built over a river so people can cross.", sentence: "Our car drove across the tall ___ over the river." },
        { word: "village", emoji: "🏘️", syl: "vil·lage", part: "noun", hint: "A small, cozy town with cottages and friendly neighbors.", sentence: "A quiet ___ sat nestled beside the green hills." },
      ],
    },
    {
      id: "feelings-opposites",
      num: 8,
      name: "Feelings & Opposites",
      icon: "🎭",
      grade: "Grade 2",
      gradeCode: "G2",
      bossEmoji: "🦋",
      bossName: "Heart & Mind Quiz",
      desc: "Express big feelings and compare opposites like a Grade 2 superstar!",
      words: [
        { word: "excited", emoji: "🤩", syl: "ex·cit·ed", part: "adjective", hint: "Full of happy energy because something fun is about to happen.", sentence: "I was so ___ to visit the zoo on Sunday!" },
        { word: "surprised", emoji: "😮", syl: "sur·prised", part: "adjective", hint: "Feeling amazed when something happens that you didn't expect.", sentence: "She looked ___ when everyone shouted Happy Birthday!" },
        { word: "calm", emoji: "😌", syl: "calm", part: "adjective", hint: "Peaceful, relaxed, and not worried or loud.", sentence: "Take three deep breaths to feel quiet and ___." },
        { word: "grateful", emoji: "🙏", syl: "grate·ful", part: "adjective", hint: "Feeling thankful for kindness and good things in your life.", sentence: "I feel ___ for my loving family and friends." },
        { word: "cheerful", emoji: "😄", syl: "cheer·ful", part: "adjective", hint: "Happy, sunny, and spreading big smiles around.", sentence: "Her ___ laughter brightened the whole room." },
        { word: "shy", emoji: "🫣", syl: "shy", part: "adjective", hint: "Feeling a little quiet or nervous around new people.", sentence: "The ___ bunny peeked softly from behind the bush." },
        { word: "ancient", emoji: "🏺", syl: "an·cient", part: "adjective", hint: "From a very, very long time ago — thousands of years old!", sentence: "We saw an ___ stone castle on top of the cliff." },
        { word: "modern", emoji: "🚅", syl: "mod·ern", part: "adjective", hint: "Brand new and made for today's world (opposite of ancient).", sentence: "That shiny train is super fast and ___." },
        { word: "heavy", emoji: "🏋️", syl: "heav·y", part: "adjective", hint: "Weighing a lot and hard to lift up.", sentence: "The big suitcase was too ___ to lift with one hand." },
        { word: "light", emoji: "🪶", syl: "light", part: "adjective", hint: "Weighing almost nothing — easy to lift like a feather.", sentence: "The white bird feather felt as ___ as air." },
        { word: "empty", emoji: "🫙", syl: "emp·ty", part: "adjective", hint: "Having nothing left inside at all.", sentence: "After eating all the cookies, the jar was ___!" },
        { word: "crowded", emoji: "🎪", syl: "crowd·ed", part: "adjective", hint: "Packed full of lots and lots of people.", sentence: "The carnival was ___ with laughing families." },
        { word: "narrow", emoji: "🛤️", syl: "nar·row", part: "adjective", hint: "Thin from side to side — not wide at all.", sentence: "We walked single-file along the ___ garden path." },
        { word: "wide", emoji: "🛣️", syl: "wide", part: "adjective", hint: "Very broad with lots of space from side to side.", sentence: "The giant eagle stretched its ___ wings to soar." },
        { word: "polite", emoji: "🎀", syl: "po·lite", part: "adjective", hint: "Using kind manners like saying please and thank you.", sentence: "It is ___ to say thank you when someone helps you." },
      ],
    },
    {
      id: "science-space",
      num: 9,
      name: "Science & Space",
      icon: "🚀",
      grade: "Grade 2",
      gradeCode: "G2",
      bossEmoji: "🪐",
      bossName: "Galaxy Explorer Quiz",
      desc: "Blast off into Grade 2 science, space, plants, and amazing nature!",
      words: [
        { word: "planet", emoji: "🪐", syl: "plan·et", part: "noun", hint: "A huge round world like Earth or Saturn that circles the sun.", sentence: "Saturn is a famous ___ with shimmering rings." },
        { word: "rocket", emoji: "🚀", syl: "rock·et", part: "noun", hint: "A powerful flying ship that blasts off into space.", sentence: "The silver ___ roared into the starry sky." },
        { word: "galaxy", emoji: "🌌", syl: "gal·ax·y", part: "noun", hint: "A gigantic spinning family of billions of stars in space.", sentence: "Our home Earth lives inside the Milky Way ___." },
        { word: "gravity", emoji: "🍎", syl: "grav·i·ty", part: "noun", hint: "The invisible pull that keeps our feet on the ground.", sentence: "Because of ___, tossed balls always come back down." },
        { word: "telescope", emoji: "🔭", syl: "tel·e·scope", part: "noun", hint: "A special tube with lenses that lets you see faraway stars.", sentence: "We peeked at the moon's craters through a ___." },
        { word: "comet", emoji: "☄️", syl: "com·et", part: "noun", hint: "An icy space traveler with a glowing tail zooming past stars.", sentence: "A glowing ___ streaked across the night sky." },
        { word: "habitat", emoji: "🌿", syl: "hab·i·tat", part: "noun", hint: "The natural home where a wild animal or plant lives.", sentence: "A shady pond is the perfect ___ for frogs." },
        { word: "fossil", emoji: "🦕", syl: "fos·sil", part: "noun", hint: "The ancient print of a leaf or dinosaur bone turned to rock.", sentence: "Scientists carefully brushed dust off a dinosaur ___." },
        { word: "magnet", emoji: "🧲", syl: "mag·net", part: "noun", hint: "A piece of metal that pulls paperclips and iron right to it.", sentence: "The horseshoe ___ picked up all the paperclips!" },
        { word: "shadow", emoji: "👤", syl: "shad·ow", part: "noun", hint: "A dark shape made on the ground when something blocks light.", sentence: "My ___ looked super tall in the late afternoon sun." },
        { word: "energy", emoji: "⚡", syl: "en·er·gy", part: "noun", hint: "The power that makes things move, shine, and work.", sentence: "Healthy food gives your body ___ to play all day." },
        { word: "recycle", emoji: "♻️", syl: "re·cy·cle", part: "verb", hint: "To turn old paper, bottles, or cans into useful new things.", sentence: "We ___ plastic bottles to keep our Earth clean." },
        { word: "blossom", emoji: "🌸", syl: "blos·som", part: "noun", hint: "A pretty flower that opens on a tree in springtime.", sentence: "Pink cherry ___ petals floated on the spring breeze." },
        { word: "caterpillar", emoji: "🐛", syl: "cat·er·pil·lar", part: "noun", hint: "A wiggly little crawler that grows into a butterfly.", sentence: "The hungry green ___ munched on a juicy leaf." },
        { word: "skeleton", emoji: "🦴", syl: "skel·e·ton", part: "noun", hint: "All the strong bones inside a body that hold it up.", sentence: "Your ___ protects your heart and helps you stand tall." },
      ],
    },
    {
      id: "grade2-stars",
      num: 10,
      name: "Grade 2 Story Stars",
      icon: "👑",
      grade: "Grade 2+ 🔥",
      gradeCode: "G2+",
      bossEmoji: "🐉",
      bossName: "Grand Word Dragon",
      desc: "Big, awesome Grade 2 reading words for true young bookworms!",
      words: [
        { word: "enormous", emoji: "🐋", syl: "e·nor·mous", part: "adjective", hint: "Extremely huge — much bigger than ordinary!", sentence: "An ___ blue whale swam peacefully under our boat." },
        { word: "delicious", emoji: "🍰", syl: "de·li·cious", part: "adjective", hint: "Tasting super yummy and wonderful!", sentence: "Grandma's warm strawberry pie was ___!" },
        { word: "mysterious", emoji: "🔮", syl: "mys·te·ri·ous", part: "adjective", hint: "Full of secrets and hard to explain — like magic!", sentence: "A ___ glowing key lay hidden beneath the tree." },
        { word: "adventure", emoji: "🗺️", syl: "ad·ven·ture", part: "noun", hint: "An exciting trip full of new places and surprises.", sentence: "Every good book takes you on a thrilling ___." },
        { word: "treasure", emoji: "💎", syl: "treas·ure", part: "noun", hint: "A collection of precious jewels, gold, or special keepsakes.", sentence: "The map led straight to a chest of sparkling ___." },
        { word: "imagine", emoji: "💭", syl: "im·ag·ine", part: "verb", hint: "To make creative pictures and stories inside your mind.", sentence: "Close your eyes and ___ riding a flying unicorn!" },
        { word: "wonderful", emoji: "🌟", syl: "won·der·ful", part: "adjective", hint: "So great and lovely that it fills you with joy.", sentence: "We had a ___ afternoon playing at the park." },
        { word: "important", emoji: "⭐", syl: "im·por·tant", part: "adjective", hint: "Matters a whole lot and should not be forgotten.", sentence: "Brushing your teeth every night is very ___." },
        { word: "remember", emoji: "🧠", syl: "re·mem·ber", part: "verb", hint: "To keep something in your mind and think of it again.", sentence: "Did you ___ to bring your library book today?" },
        { word: "protect", emoji: "🛡️", syl: "pro·tect", part: "verb", hint: "To keep someone or something safe from harm.", sentence: "A bicycle helmet helps ___ your head when you ride." },
        { word: "favorite", emoji: "💖", syl: "fa·vor·ite", part: "adjective", hint: "The one you like best out of all of them.", sentence: "Purple is my ___ color in the whole crayon box." },
        { word: "together", emoji: "👯", syl: "to·geth·er", part: "adverb", hint: "With each other as a team, side by side.", sentence: "The sisters built a giant blanket fort ___." },
        { word: "journey", emoji: "🚂", syl: "jour·ney", part: "noun", hint: "A long trip traveling from one place to another.", sentence: "The little train began its long ___ across the hills." },
        { word: "courage", emoji: "🦁", syl: "cour·age", part: "noun", hint: "Strength in your heart to be brave even when nervous.", sentence: "She found the ___ to sing on stage in front of everyone." },
        { word: "magnificent", emoji: "🏰", syl: "mag·nif·i·cent", part: "adjective", hint: "Grand, breathtaking, and amazingly beautiful!", sentence: "The fireworks put on a ___ show in the night sky." },
      ],
    },
  ];

  // Dress-Up Boutique items for Word Quest!
  const SHOP_ITEMS = [
    { id: "hat-none", slot: "hat", icon: "🚫", name: "No Hat", price: 0, free: true },
    { id: "hat-bow", slot: "hat", icon: "🎀", name: "Story Bow", price: 20 },
    { id: "hat-grad", slot: "hat", icon: "🎓", name: "Scholar Cap", price: 30 },
    { id: "hat-flower", slot: "hat", icon: "🌸", name: "Blossom Wreath", price: 35 },
    { id: "hat-crown", slot: "hat", icon: "👑", name: "Reading Crown", price: 50 },
    { id: "hat-wizard", slot: "hat", icon: "🎩", name: "Word Wizard Hat", price: 65 },
    { id: "hat-galaxy", slot: "hat", icon: "🌠", name: "Starlight Tiara", price: 95 },

    { id: "gear-none", slot: "gear", icon: "🚫", name: "No Gear", price: 0, free: true },
    { id: "gear-book", slot: "gear", icon: "📖", name: "Spellbook", price: 25 },
    { id: "gear-wand", slot: "gear", icon: "🪄", name: "Word Wand", price: 30 },
    { id: "gear-glasses", slot: "gear", icon: "👓", name: "Smart Glasses", price: 35 },
    { id: "gear-pencil", slot: "gear", icon: "✏️", name: "Golden Pencil", price: 45 },
    { id: "gear-globe", slot: "gear", icon: "🌍", name: "Explorer Globe", price: 60 },
    { id: "gear-trophy", slot: "gear", icon: "🏆", name: "Grade 2 Trophy", price: 100 },

    { id: "aura-none", slot: "aura", icon: "🚫", name: "Soft Glow", price: 0, free: true },
    { id: "aura-mint", slot: "aura", icon: "💚", name: "Meadow Glow", price: 25 },
    { id: "aura-gold", slot: "aura", icon: "✨", name: "Golden Sparkle", price: 40 },
    { id: "aura-rainbow", slot: "aura", icon: "🌈", name: "Rainbow Halo", price: 60 },
    { id: "aura-galaxy", slot: "aura", icon: "🌌", name: "Galaxy Aura", price: 85 },

    { id: "pet-owl", slot: "pet", icon: "🦉", name: "Professor Owl", price: 45 },
    { id: "pet-dragon", slot: "pet", icon: "🐲", name: "Story Dragon", price: 55 },
    { id: "pet-mermaid", slot: "pet", icon: "🧜‍♀️", name: "Pearl Mermaid", price: 80 },
    { id: "pet-fairy", slot: "pet", icon: "🧚", name: "Word Fairy", price: 95 },
  ];

  const QUEST_POOL = [
    { id: "vq-ans-10", icon: "✅", title: "Answer 10 words right", target: 10, metric: "correctAnswers", reward: 25 },
    { id: "vq-spell-3", icon: "🔤", title: "Spell 3 words with tiles", target: 3, metric: "wordsSpelled", reward: 30 },
    { id: "vq-mem-1", icon: "🃏", title: "Win 1 Memory Match game", target: 1, metric: "memoryWins", reward: 35 },
    { id: "vq-blitz-8", icon: "⚡", title: "Score 8 in Word Blitz", target: 8, metric: "bestBlitzScore", reward: 35 },
    { id: "vq-boss-1", icon: "🐉", title: "Beat 1 World Boss Quiz", target: 1, metric: "bossWins", reward: 45 },
    { id: "vq-pro-1", icon: "🔥", title: "Finish a round in Grade 2 Pro", target: 1, metric: "proRounds", reward: 50 },
    { id: "vq-streak-8", icon: "🌟", title: "Get an 8-word streak", target: 8, metric: "bestStreak", reward: 30 },
    { id: "vq-ans-20", icon: "📚", title: "Answer 20 words right", target: 20, metric: "correctAnswers", reward: 40 },
  ];

  const RANKS = [
    { minXp: 0, title: "Word Sprout", icon: "🌱" },
    { minXp: 70, title: "Kindergarten Reader", icon: "🌼" },
    { minXp: 180, title: "Story Fairy", icon: "🧚" },
    { minXp: 340, title: "Grade 1 Explorer", icon: "🧭" },
    { minXp: 550, title: "Vocabulary Princess", icon: "👑" },
    { minXp: 850, title: "Grade 2 Scholar", icon: "🎓" },
    { minXp: 1250, title: "Grand Word Wizard", icon: "🔮" },
  ];

  function getAllWords() {
    const all = [];
    WORLDS.forEach((w) => {
      w.words.forEach((item) => {
        all.push({ ...item, worldId: w.id, worldName: w.name, gradeCode: w.gradeCode });
      });
    });
    return all;
  }

  function findWorld(id) {
    return WORLDS.find((w) => w.id === id) || WORLDS[0];
  }

  function getRank(xp) {
    let cur = RANKS[0];
    let next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].minXp) {
        cur = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    return { cur, next };
  }

  return {
    WORLDS,
    SHOP_ITEMS,
    QUEST_POOL,
    RANKS,
    shuffle,
    getAllWords,
    findWorld,
    getRank,
  };
})();
