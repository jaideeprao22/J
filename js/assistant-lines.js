// Word onsets are in hundredths of a second. The last string describes
// mouth opening at 20 samples/sec, measured from each finished recording.
// The same timings also animate the captions with sound off.
export const clips = {
  welcome: {
    text: 'Welcome. I’m Dr. Jaideep’s assistant. Would you like a quick tour?',
    starts: [0, 124, 147, 178, 233, 387, 399, 415, 452, 461, 488],
    mouth: '0279953653100000000002221999969912773698846754565577304442000000000000000000028599889654322833691136875431000'
  },
  welcome2: {
    text: 'See that little heartbeat on my stethoscope? Tap it for a closer look.',
    starts: [0, 34, 56, 88, 145, 154, 172, 325, 353, 417, 441, 446, 495],
    mouth: '128999879823692896499840265458888977169467336551100000000000000002699337674200000000039893144997669777642043000'
  },
  tour: {
    text: 'Where would you like to start? Pick a topic, and I’ll take you there.',
    starts: [0, 29, 41, 54, 75, 86, 188, 206, 212, 293, 305, 319, 346, 359],
    mouth: '027998686877774476628643120000000000004929538924750200000005899646972287676542000'
  },
  fieldwork: {
    text: 'Dr. Jaideep’s nutrition study involved 328 household interviews.',
    starts: [0, 40, 103, 160, 203, 300, 501, 565],
    mouth: '02697149549897377746389933495465541653677886598985231221100003599886279647578614369864578666255000000599753798953398474334233640000'
  },
  studies: {
    text: 'The quantum studies cover cancer, diabetes, kidney disease and cyberchondria.',
    starts: [0, 20, 61, 138, 165, 254, 363, 397, 453, 484],
    mouth: '22294498457655077454557200002685814688555577200000029999569834667741221002693796595687776625787876679966734888465542000000000'
  },
  apps: {
    text: 'Curious about your screen habits, your biological age, or access to care?',
    starts: [0, 48, 77, 96, 136, 237, 251, 331, 423, 438, 484, 495],
    mouth: '014997996696786378766159887558623213520000000001685489998955935888754766311000000000069897146664527435875430000'
  },
  collaborate: {
    text: 'Dr. Jaideep welcomes research partners in prevention, digital health and ageing.',
    starts: [0, 36, 131, 183, 234, 277, 287, 375, 418, 464, 488],
    mouth: '02994387588763645421211000279962599657985588643058734657754858974678882000026958679747873210039887876366433100'
  },
  education: {
    text: 'For his degree in community medicine, Dr. Jaideep studied nutrition in rural Telangana.',
    starts: [0, 29, 48, 91, 104, 157, 250, 277, 333, 377, 433, 456, 496],
    mouth: '12214978845946986677726899886476686556335812322100399258579895576658339778449925785577735887699877713798978875542000'
  },
  practice: {
    text: 'Four years of rural practice gave him a close look at gaps in primary care.',
    starts: [0, 37, 64, 77, 107, 195, 215, 227, 231, 270, 285, 295, 334, 345, 384],
    mouth: '0129999797857736988983159512344740111001996889523987546827543893045984399878713677542100'
  },
  quantum: {
    text: 'One study used 100 qubits. The other used 156.',
    starts: [0, 34, 78, 107, 173, 288, 305, 373, 446],
    mouth: '1179988644965776788834699885796464223895342156200000000000259997757400000015975677140000038997599576797277217766763036630000'
  },
  quantum2: {
    text: 'A qubit is the quantum computer’s unit of information.',
    starts: [0, 19, 138, 149, 159, 209, 290, 337, 348],
    mouth: '0286256996477432100000000000867803799548882782598356663210007999872877993799986645532000'
  },
  software: {
    text: 'Each dot on this globe marks a reported disease outbreak in India.',
    starts: [0, 50, 92, 109, 126, 210, 256, 266, 346, 414, 487, 500],
    mouth: '0233984482499540530566886206765344301100006999823740667922598448645124696688778662078832026675241088358856443100'
  },
  papers: {
    text: 'Could a visit to the dentist help detect high blood pressure?',
    starts: [0, 20, 29, 64, 75, 85, 133, 152, 198, 227, 255],
    mouth: '127999569687148695498624745695276248732435877655894149764632000'
  },
  imaging: {
    text: 'Both patent applications cover ways to measure clinical images. They’re still pending.',
    starts: [0, 42, 87, 173, 199, 236, 248, 281, 324, 434, 450, 484],
    mouth: '02699953117961794397139337755435564259798689886159889859513888277788655545300000000000049974299741588635432000'
  },
  protocols: {
    text: 'Before a review begins, the team records its question and methods in a protocol.',
    starts: [0, 61, 67, 103, 214, 227, 256, 307, 323, 373, 415, 535, 545, 552],
    mouth: '126933988842799847996494585424455200000000029477998882379876367450387315557328878754895235424630000000000008996149847446642210'
  },
  enterprise: {
    text: 'Before medicine, Dr. Jaideep worked on making vehicle tracking more affordable in India.',
    starts: [0, 40, 165, 196, 274, 317, 329, 381, 430, 482, 512, 573, 587],
    mouth: '0298399988978665443400000000000005995178699985757511211002899327999999624898548886339724795266623799961741598776576772589665342100'
  },
  tools: {
    text: 'Pick an app to explore. PAUSE looks at screen habits. Decades looks at ageing.',
    starts: [0, 24, 36, 54, 67, 194, 251, 281, 290, 325, 443, 545, 570, 579],
    mouth: '01972999940277637316965321000000000000005997897641069336735626988769544126620000000000000498258667565000000002863597998656642210'
  },
  editing: {
    text: 'Dr. Jaideep also helped start a journal for health research in Telangana.',
    starts: [0, 38, 138, 186, 216, 269, 277, 324, 340, 373, 447, 461],
    mouth: '01798359579984565530122100019885767775289316717976613176369986667238415961357656564552000179347989869876542000'
  },
  skills: {
    text: 'Dr. Jaideep speaks English, Hindi and Telugu.',
    starts: [0, 35, 91, 128, 211, 253, 282],
    mouth: '1299339559977367736607834169856866520000000599777625888824675524432000'
  },
  connect: {
    text: 'Have a study in mind? Tell Dr. Jaideep who it could help, and where you’d like to work together.',
    starts: [0, 22, 26, 61, 71, 171, 196, 226, 279, 293, 304, 324, 399, 413, 430, 451, 471, 485, 509],
    mouth: '029998717968888888775200000000000039998499127649986578735894025943785501000000003778987686578524768851476863430000'
  },
  research: {
    text: 'Welcome to the research collection. You can explore Zenodo records here.',
    starts: [0, 39, 49, 60, 110, 216, 232, 246, 285, 349, 392],
    mouth: '114998389876979666985513757326553010000000099369826307988479888578876871576463675433000000'
  },
  research2: {
    text: 'Curious about fieldwork? Look for the study of older adults in Sangareddy.',
    starts: [0, 55, 81, 217, 240, 252, 261, 316, 333, 374, 434, 454],
    mouth: '02569976666959851239862464461200000000000003991215797607959888759633099886962874666447548886678869878545321000'
  },
  review: {
    text: 'Does heavy screen use contribute to dry eyes? That’s one question under review.',
    starts: [0, 44, 70, 107, 134, 187, 196, 226, 326, 351, 383, 429, 462],
    mouth: '0211116967968965169887766751795596465177489878875368620000000000049946348988536853355724788668846764320000'
  },
  searches: {
    text: 'Can searching for health information make you more anxious? These studies follow medical students.',
    starts: [0, 25, 80, 95, 122, 186, 223, 240, 264, 403, 432, 483, 523, 563],
    mouth: '0159867799556877278489716872777975654456785125877886106833644463000000000000000004996787189546774169799846998538664267524420352000'
  },
  archive: {
    text: 'Try searching for a cancer type, a software project or a DOI.',
    starts: [0, 34, 95, 114, 118, 160, 247, 256, 304, 378, 421, 430],
    mouth: '1124998676995456566229971379835834686410100000000256689411786139634783301110039999824953299776488987157654431000'
  },
  archive2: {
    text: 'Each study links to its results. You can also check earlier versions.',
    starts: [0, 32, 109, 155, 171, 183, 316, 327, 341, 378, 422, 464],
    mouth: '11993394178465552000007996215742697346868853144100000000000000049579998669873588403069887889857976654433540000'
  },
  meetings: {
    text: 'The poster looks at internet use among medical students. The talk focuses on adolescent health.',
    starts: [0, 16, 68, 101, 112, 147, 172, 201, 239, 330, 344, 381, 438, 450, 507],
    mouth: '119527976269845960458589577963677568888778959265734665345483110000028368886221992576686887994978666853387532210'
  },
  field: {
    text: 'This study took eighteen months of fieldwork in the villages of Sangareddy.',
    starts: [0, 27, 102, 137, 184, 225, 234, 301, 314, 322, 403, 412],
    mouth: '12596641983456500000039735079730568777995336673249764366575327786497763666611000275758987783699886675333431000'
  },
  contact: {
    text: 'Planning a collaboration? Start with your research question and the role you have in mind.',
    starts: [0, 41, 46, 181, 224, 238, 256, 303, 404, 437, 447, 485, 541, 569, 580],
    mouth: '01799898934998499986656441000000000064199984358688869865875532376415566401110000387776647768877773464588767764775576778765533321000'
  },
  decades: {
    text: 'Two people born on the same day can have different biological ages. Here’s why.',
    starts: [0, 30, 70, 95, 104, 112, 147, 230, 248, 272, 311, 389, 559, 586],
    mouth: '127998259628863898787777598887675456300000000004988995589239753389887964744978875455556100000000000000000000000049996598655430000'
  },
  age: {
    text: 'One of these estimates uses markers from a routine blood test.',
    starts: [0, 26, 36, 63, 111, 147, 191, 206, 210, 259, 285],
    mouth: '016999759875895255672548966853899714953689779634877757752356466120000'
  },
  risk: {
    text: 'Each score answers a different question. Check who the score was designed for.',
    starts: [0, 32, 77, 119, 124, 159, 402, 452, 478, 488, 528, 545, 589],
    mouth: '03993796179877716887578684972793359651743310000000000000000000000000000000000011199984550136988879852797765972978988753276332200'
  },
  habits: {
    text: 'A single reading is a snapshot. Tracking it over time makes patterns easier to see.',
    starts: [0, 14, 52, 109, 125, 130, 260, 301, 313, 338, 421, 450, 513, 562, 579],
    mouth: '029879984977898588794148696729860475531000000000000125993499978997774597645771211000499525123840146667148685566651576657755431000'
  },
  stages: {
    text: 'Here’s a way for families living apart to keep track of care.',
    starts: [0, 167, 173, 207, 222, 273, 302, 384, 395, 423, 454, 467],
    mouth: '0210000000000000000000000010099968988986541761598878974896889513855724112100139338951469752851329864430000'
  },
  tele: {
    text: 'This pilot connects people in rural Telangana with volunteer specialists.',
    starts: [0, 27, 64, 100, 135, 150, 189, 292, 305, 356],
    mouth: '0289731997781288952402981677777998887514978656753377111100298579898458964078546344404520000'
  },
  languages: {
    text: 'Patients can switch between Telugu and English on their phone.',
    starts: [0, 84, 99, 150, 195, 242, 259, 350, 370, 388],
    mouth: '01799775677612210299783882488209455999735989679898527974787664000000002876788623686533342000'
  },
  visits: {
    text: 'They can choose a video call, a voice call or a text conversation.',
    starts: [0, 22, 41, 69, 74, 107, 175, 182, 210, 286, 299, 304, 340],
    mouth: '02896389577876959688643466663000000475998504776620000000007971596255388575676574432100'
  },
  doctors: {
    text: 'During a consultation, the specialist can see the patient’s current medicines and allergies.',
    starts: [0, 41, 48, 184, 194, 262, 280, 309, 319, 370, 410, 525, 556],
    mouth: '017999989539976784498575436300000000049951996686766103886759787812886648550368887358465555686311110000000399777846877555433530000'
  },
  care: {
    text: 'Here are the checks that happen before a prescription goes out.',
    starts: [0, 19, 22, 33, 72, 85, 121, 158, 161, 220, 251],
    mouth: '0399979368941639669816886941798607761493346646665588840000'
  },
  pause: {
    text: 'Has a quick symptom search ever kept you scrolling? PAUSE explores habits like that.',
    starts: [0, 22, 28, 64, 104, 143, 162, 193, 203, 319, 365, 423, 465, 485],
    mouth: '0197962497013669626755767653596862494249772398753357610000000000039888784663720899974287195466984289640000'
  },
  screen: {
    text: 'Six questionnaires cover habits from gaming to searching for health information.',
    starts: [0, 40, 127, 174, 226, 279, 357, 368, 425, 441, 469],
    mouth: '117882660299556767523556730003785973683781377222110069964999765466200000586688735566734944985397298886666642100'
  },
  wellness: {
    text: 'The next questions look at sleep, attention, productivity and emotional health.',
    starts: [0, 14, 40, 90, 106, 114, 191, 287, 408, 437, 495],
    mouth: '039993662497346786783737669741100000003835997556664000000019999326957455641221000189888899998566988568742231000'
  },
  depth: {
    text: 'How much time do you have? Choose the level of detail that suits you.',
    starts: [0, 16, 39, 59, 69, 80, 164, 191, 200, 222, 234, 274, 287, 319],
    mouth: '039989544875345557763000000000000279865989868843984267666255851545331000'
  },
  patterns: {
    text: 'Compare what you do online with how you feel afterwards.',
    starts: [0, 48, 73, 98, 128, 210, 223, 249, 272, 353],
    mouth: '12797399996897258987489857877798544210000049648998878852158766850000002988334524323551000'
  },
  iphone: {
    text: 'On your iPhone, open Safari and add the web app to your home screen.',
    starts: [0, 22, 41, 152, 180, 282, 296, 319, 326, 357, 381, 439, 468, 496],
    mouth: '039988899983266436501100000000699489669229865443100000002683598489599747267625200000000477788767778673587634431000'
  },
  ortho: {
    text: 'What goes into an ordinary day? This guide looks at twelve parts of daily life.',
    starts: [0, 29, 64, 91, 100, 146, 289, 312, 394, 425, 438, 477, 526, 538, 579],
    mouth: '027993399987698377888885887884776543210000000000000000000059881398558751000000039825694043598961168764025875499887887775421110'
  },
  pillars: {
    text: 'Sleep, movement and nutrition are three of the areas you can explore.',
    starts: [0, 95, 180, 201, 321, 326, 365, 373, 386, 443, 457, 470],
    mouth: '02748975000000000004999947775430000059999994459564557300000000005623898888568888756468756883488253166442210'
  },
  guides: {
    text: 'Read the same topic from a patient, clinician or public health perspective.',
    starts: [0, 34, 43, 76, 121, 138, 143, 235, 329, 346, 410, 449],
    mouth: '126997378759877239715621248870389653453300000000299996554660111000399225946732100028842331001761573045421000000000000'
  },
  myths: {
    text: 'What’s the evidence for a detox? Let’s trace those claims back to the research.',
    starts: [0, 36, 46, 93, 110, 115, 346, 373, 406, 432, 502, 532, 550, 558],
    mouth: '129925519985948655527873696456401442000000000000000000000000000000000299373469985199972249866786600003598402476869757864205541000'
  },
};

export const followUps = {
  welcome: 'welcome2', quantum: 'quantum2', research: 'research2', archive: 'archive2'
};

export const topics = [
  ['Fieldwork', 'fieldwork', 'Read the field study', 'research.html#dissertation'],
  ['Quantum research', 'studies', 'Browse Zenodo records', 'research.html#zenodo'],
  ['Health apps', 'apps', 'Explore the health apps', 'index.html#tools'],
  ['Collaborate', 'collaborate', 'Contact Dr. Rao', 'contact.html']
];
