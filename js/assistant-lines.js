// Word onsets are in hundredths of a second. The last string describes
// mouth opening at 20 samples/sec, measured from each finished recording.
// The same timings also animate the captions with sound off.
export const clips = {
  welcome: {
    text: 'Welcome. I’m Dr. Rao’s assistant. Would you like a quick tour?',
    starts: [0, 84, 101, 142, 189, 272, 287, 300, 321, 328, 358],
    mouth: '0499941253100000056637971058689777873333273203200000000574798992430146002388863000'
  },
  welcome2: {
    text: 'See that little heartbeat on my stethoscope? Tap it for a closer look.',
    starts: [0, 24, 41, 63, 107, 115, 133, 230, 257, 268, 282, 289, 326],
    mouth: '0237789979896379402657777763256114217740000000159934912498127953464542000'
  },
  tour: {
    text: 'Where would you like to start? Pick a topic, and I’ll take you there.',
    starts: [0, 21, 37, 49, 65, 74, 141, 159, 166, 228, 245, 257, 282, 296],
    mouth: '0478677367991153348640000000077392399706740000377994289415524322000'
  },
  fieldwork: {
    text: 'Dr. Rao’s nutrition study involved 328 household interviews.',
    starts: [0, 37, 82, 131, 189, 237, 394, 459],
    mouth: '0797037689998742363128635632066443200047539999301577754776475200154147751048730014993229972047454343211000'
  },
  studies: {
    text: 'The 16 quantum studies cover cancer, diabetes, kidney disease and cyberchondria.',
    starts: [0, 19, 77, 121, 198, 225, 314, 423, 457, 513, 544],
    mouth: '22299993652999954498457655077454557200002685814688555577200000029999569834667741221002693796595687776625787876679966734888465542000000000'
  },
  apps: {
    text: 'Curious about your screen habits, your biological age, or access to care?',
    starts: [0, 40, 62, 82, 123, 184, 193, 264, 312, 325, 369, 379],
    mouth: '14999943669737873221577653453320021004419999799531476466653110285386133732141257642000'
  },
  collaborate: {
    text: 'Dr. Rao welcomes research partners in prevention, digital health and ageing.',
    starts: [0, 30, 70, 124, 172, 241, 256, 318, 367, 399, 421],
    mouth: '07702889999520399506865214884369621039703776423102515659853376540284552764688610047666632321000'
  },
  education: {
    text: 'For his degree in community medicine, Dr. Rao studied nutrition in rural Telangana.',
    starts: [0, 11, 25, 56, 69, 114, 180, 209, 251, 294, 374, 399, 439],
    mouth: '09984362689875266887327797733453100029406899989741022297573676128534753100026765698688630056664797531000'
  },
  practice: {
    text: 'Four years of rural practice gave him a close look at gaps in primary care.',
    starts: [0, 24, 64, 88, 121, 195, 220, 230, 236, 273, 317, 329, 408, 417, 458],
    mouth: '0199978987521283104799982028410243221002599466711699331595100002743059710122100000534875554201210000'
  },
  quantum: {
    text: 'One study used 100 qubits. The other used 156.',
    starts: [0, 23, 54, 82, 156, 251, 263, 321, 356],
    mouth: '0599874419967651146774246223987841127534201210000003799999873100003677522263228865882365117504633373001210000'
  },
  quantum2: {
    text: 'A qubit is the quantum computer’s unit of information.',
    starts: [0, 13, 71, 89, 96, 145, 203, 247, 261],
    mouth: '0461238859970007735512697327514621566753205999961085772477862221000'
  },
  software: {
    text: 'Each dot on this globe marks a reported disease outbreak in India.',
    starts: [0, 32, 61, 82, 97, 145, 192, 204, 260, 319, 382, 401],
    mouth: '078243059994077766420378863001899702332077830199698327754777643058830077540000366553543100'
  },
  papers: {
    text: 'Could a visit to the dentist help detect high blood pressure?',
    starts: [0, 18, 24, 57, 72, 82, 150, 175, 226, 244, 268],
    mouth: '0289954965602655539741873320001996018303897100598259810442221000'
  },
  imaging: {
    text: 'Both patent applications cover ways to measure clinical images. They’re still pending.',
    starts: [0, 24, 60, 140, 167, 212, 226, 270, 315, 378, 394, 421],
    mouth: '099910179846971631288532442202748868998732024789637986112877278567632320100069942598117865332000'
  },
  protocols: {
    text: 'Before a review begins, the team records its question and methods in a protocol.',
    starts: [0, 40, 44, 84, 139, 148, 183, 231, 244, 314, 332, 391, 403, 407],
    mouth: '0421499998963478736315322110440325876841369962523028944225443100366688213321211675017975123421000'
  },
  enterprise: {
    text: 'Before medicine, Dr. Rao worked on making vehicle tracking more affordable in India.',
    starts: [0, 36, 98, 133, 170, 211, 222, 292, 334, 388, 412, 473, 492],
    mouth: '042179977956333332006930387899998631379710555675045443100014998159613379514443357872059953243210145543321000'
  },
  tools: {
    text: 'Pick an app to explore. PAUSE looks at screen habits. Decades looks at ageing.',
    starts: [0, 20, 28, 48, 64, 134, 183, 214, 228, 258, 334, 403, 431, 447],
    mouth: '0192989950367432057764100000169999632488233872304765466443021000000298058765222003742478116522211000'
  },
  editing: {
    text: 'Dr. Rao also helped start a journal for health research in Telangana.',
    starts: [0, 37, 66, 108, 136, 168, 173, 215, 248, 278, 334, 353],
    mouth: '03981287999973106943963794033198245269775321787641159711574256412211574169876464221100'
  },
  skills: {
    text: 'Dr. Rao speaks English, Hindi and Telugu.',
    starts: [0, 38, 75, 121, 170, 221, 247],
    mouth: '0399206999998863320872331047778632047765763003787437885232000'
  },
  connect: {
    text: 'Have a study in mind? Tell Dr. Rao who it could help, and where you’d like to work together.',
    starts: [0, 22, 26, 63, 74, 135, 161, 196, 241, 266, 275, 291, 325, 341, 380, 399, 419, 432, 457],
    mouth: '0276532279677666988642000001399949940575998876310388892035435761016664899997556368601355761014332211000'
  },
  research: {
    text: 'Welcome to the research collection. You can explore 19 Zenodo records here.',
    starts: [0, 39, 49, 60, 110, 216, 232, 246, 300, 358, 424, 467],
    mouth: '114998389876979666985513757326553010000000099369826307988889988444966688479888578876871576463675433000000'
  },
  research2: {
    text: 'Curious about fieldwork? Look for the study of older adults in Sangareddy.',
    starts: [0, 43, 63, 135, 154, 167, 175, 221, 247, 285, 323, 334],
    mouth: '028999955499212896368500000395118764519866532277202796688626751324323676677753000'
  },
  review: {
    text: 'Does heavy screen use contribute to dry eyes? That’s one question under review.',
    starts: [0, 24, 60, 106, 143, 194, 208, 245, 296, 317, 341, 397, 425],
    mouth: '079632497777452169888874332310153385883026226999965676653321963169984279322354322675778537752000'
  },
  searches: {
    text: 'Can searching for health information make you more anxious? These studies follow medical students.',
    starts: [0, 22, 59, 74, 104, 190, 211, 218, 238, 313, 334, 379, 415, 448],
    mouth: '01563479437728844994263375664236553000476257799997332311211000249864299686441899899569734542452310111000'
  },
  archive: {
    text: 'Try searching for a cancer type, a software project or a DOI.',
    starts: [0, 22, 76, 95, 98, 138, 171, 177, 222, 279, 305, 308],
    mouth: '0289855881367662178412774343135310245589416841399624740069999734778888457642000'
  },
  archive2: {
    text: 'Each study links to its results. You can also check earlier versions.',
    starts: [0, 46, 96, 124, 137, 151, 229, 239, 252, 279, 315, 366],
    mouth: '0000067144319955431179733268422653896102210000462889738613796011079989898437863221122100'
  },
  meetings: {
    text: 'The poster looks at internet use among medical students. The talk focuses on adolescent health.',
    starts: [0, 12, 50, 79, 96, 130, 158, 184, 215, 278, 286, 320, 368, 384, 441],
    mouth: '03518975497793349601778794357544657755664143326433111001322499711793545755885149897843442362000'
  },
  field: {
    text: 'This study took eighteen months of fieldwork in the villages of Sangareddy.',
    starts: [0, 20, 63, 88, 124, 173, 187, 243, 255, 263, 328, 345],
    mouth: '058441996864218602970067778964222202821399767652078694799935864310374337877899662000'
  },
  contact: {
    text: 'Planning a collaboration? Start with your research question and the role you have in mind.',
    starts: [0, 31, 38, 137, 161, 176, 187, 227, 277, 296, 304, 363, 374, 397, 405],
    mouth: '16988786258996699853265410001499562577773355111562213321277786699997420015557965666754331000'
  },
  decades: {
    text: 'Two people born on the same day can have different biological ages. Here’s why.',
    starts: [0, 23, 89, 125, 139, 145, 178, 205, 225, 243, 292, 358, 414, 439],
    mouth: '057991595068763100199986545655678765687532017886107942994306999899552463544133222001596349852100'
  },
  age: {
    text: 'One of these estimates uses markers from a routine blood test.',
    starts: [0, 20, 28, 66, 137, 168, 224, 241, 244, 302, 332],
    mouth: '07999579995442887237651132028968738997037442118896596044877740598303632331000'
  },
  risk: {
    text: 'Each score answers a different question. Check who the score was designed for.',
    starts: [0, 25, 83, 127, 132, 171, 231, 267, 292, 302, 368, 382, 421],
    mouth: '06725651699995100388536745405935522483313200000459920115986666339998631001752554987521432100'
  },
  habits: {
    text: 'A single reading is a snapshot. Tracking it over time makes patterns easier to see.',
    starts: [0, 11, 54, 99, 118, 123, 204, 242, 253, 277, 325, 345, 397, 439, 452],
    mouth: '045559879976996765430556732698323432000001299448885797952688875105842027997765313774556413432541100'
  },
  stages: {
    text: 'Here’s a way for families living apart to keep track of care.',
    starts: [0, 26, 30, 53, 69, 125, 155, 195, 205, 232, 263, 273],
    mouth: '07994788997247218987777634895777112874002114840359833510267431000'
  },
  tele: {
    text: 'This pilot connects people in rural Telangana with volunteer specialists.',
    starts: [0, 22, 66, 106, 145, 166, 212, 282, 293, 349],
    mouth: '068421799977300477832006617960565448998653118776479754311642699874368630584323311001000'
  },
  languages: {
    text: 'Patients can switch between Telugu and English on their phone.',
    starts: [0, 61, 86, 119, 194, 245, 276, 319, 335, 348],
    mouth: '0499548775331288733399224622588887752002489955874158775469979962288896139741100'
  },
  visits: {
    text: 'They can choose a video call, a voice call or a text conversation.',
    starts: [0, 14, 31, 79, 88, 124, 169, 176, 209, 248, 266, 269, 307],
    mouth: '0882675459987521573878995227764310652799531476541037750259523148654236523332000'
  },
  doctors: {
    text: 'During a consultation, the specialist can see the patient’s current medicines and allergies.',
    starts: [0, 27, 33, 124, 136, 197, 212, 230, 238, 282, 316, 402, 417],
    mouth: '02999972796483249843443200444089535996304643373603763463201587225644233331120000046569996213211221000'
  },
  care: {
    text: 'Here are the checks that happen before a prescription goes out.',
    starts: [0, 20, 23, 35, 69, 82, 120, 147, 151, 212, 236],
    mouth: '089996724596126833683277521588415430593366578533321000'
  },
  pause: {
    text: 'Has a quick symptom search ever kept you scrolling? PAUSE explores habits like that.',
    starts: [0, 19, 24, 47, 87, 127, 159, 183, 191, 262, 317, 366, 399, 414],
    mouth: '0785713843458716764397122104958812821642289866530000016999974330253206995259562354105432000'
  },
  screen: {
    text: 'Six questionnaires cover habits from gaming to searching for health information.',
    starts: [0, 37, 110, 138, 206, 226, 270, 286, 325, 340, 370],
    mouth: '02499253179532898998430385996761331022100037636999986400355795368268459931652434312232100'
  },
  wellness: {
    text: 'The next questions look at sleep, attention, productivity and emotional health.',
    starts: [0, 12, 35, 96, 114, 125, 179, 253, 336, 348, 390],
    mouth: '04899241499327873323732613448985000004138983497620049871249587852001688997326645742000'
  },
  depth: {
    text: 'How much time do you have? Choose the level of detail that suits you.',
    starts: [0, 13, 40, 75, 83, 97, 149, 190, 199, 237, 248, 312, 336, 373],
    mouth: '05989623025898845652354431000013799864497899379972068723686532103732437613345321000'
  },
  patterns: {
    text: 'Compare what you do online with how you feel afterwards.',
    starts: [0, 58, 85, 96, 125, 185, 205, 228, 251, 303],
    mouth: '1684379998753694137403998998888776442298135899878730027786532357711433320022100'
  },
  iphone: {
    text: 'On an iPhone, you can add the web app to your home screen from Safari.',
    starts: [0, 15, 26, 98, 106, 124, 151, 160, 192, 224, 234, 254, 276, 320, 337],
    mouth: '08886489951386432004743841697439659994136533015889648864313876541586375189621000'
  },
  ortho: {
    text: 'What goes into an ordinary day? This guide looks at twelve parts of daily life.',
    starts: [0, 40, 72, 121, 135, 186, 235, 258, 288, 310, 320, 354, 392, 403, 436],
    mouth: '00000797379984678533653314543798777764575210000099533766646623821219992003993232116787767652010'
  },
  pillars: {
    text: 'Sleep, movement and nutrition are three of the areas you can explore.',
    starts: [0, 46, 96, 106, 163, 175, 202, 211, 229, 262, 268, 282],
    mouth: '023499600379975875016752398433221263059997474479887344176322066531000'
  },
  guides: {
    text: 'Read the same topic from a patient, clinician or public health perspective.',
    starts: [0, 22, 29, 62, 105, 121, 126, 176, 247, 256, 294, 314],
    mouth: '06995954698742686055108782168644651117778444664101622796952599104530530032000'
  },
  myths: {
    text: 'What’s the evidence for a detox? Let’s trace those claims back to the research.',
    starts: [0, 25, 42, 105, 124, 127, 198, 218, 253, 283, 336, 368, 386, 394],
    mouth: '06934175498688732210001996258324421012107933139963239984312888776320069860027598763324310221000'
  },
};

export const followUps = {
  welcome: 'welcome2', quantum: 'quantum2', research: 'research2', archive: 'archive2'
};

export const topics = [
  ['Fieldwork', 'fieldwork', 'Read the field study', 'research.html#dissertation'],
  ['Quantum research', 'studies', 'Browse 19 Zenodo records', 'research.html#zenodo'],
  ['Health apps', 'apps', 'Explore the health apps', 'index.html#tools'],
  ['Collaborate', 'collaborate', 'Contact Dr. Rao', 'contact.html']
];
