const fs = require('fs');

const qaData6 = [
  // WEATHER, DAILY OPERATIONS & DISASTERS
  {
    id: "qa6_1",
    title: "मौसम, आंधी, बारिश और दवा/खाद का सही समय (Daily Operations)",
    content: "**दवा/खाद:** तेज़ धूप में स्प्रे करने से पत्ते जलते हैं, हमेशा सुबह (ओस सूखने के बाद) या शाम को स्प्रे करें।\n**बारिश:** बारिश से ठीक पहले यूरिया या दवा न डालें, सब धुल जाएगा। बारिश के बाद फंगस लगने का डर होता है, इसलिए कॉपर फंगीसाइड (Copper fungicide) का स्प्रे करें।\n**आंधी/ओला:** आंधी से फसल बचाने के लिए खेत के चारो तरफ ऊंचे पेड़ (Windbreaks) लगाएं। ओला पड़ने के बाद तुरंत फंगीसाइड डालें।",
    tags: ["aaj khet me kaam", "is hafte mausam", "kal barish hogi", "aaj dawa chhidakna", "aaj khaad dal", "tez dhoop spray", "barish ke turant baad", "barish se pehle taiyari", "andhi fasal bachaye", "ola padne", "मौसम"]
  },

  // IRRIGATION RULES & SOIL ISSUES
  {
    id: "qa6_2",
    title: "सिंचाई का समय, पानी की मात्रा और मिट्टी की समस्या (Irrigation Rules)",
    content: "**सिंचाई का समय:** हमेशा शाम को या सुबह जल्दी सिंचाई करें।\n**ज़्यादा/कम पानी:** ज़्यादा पानी से जड़ें गल जाती हैं (हवा नहीं मिलती) और कम पानी से पौधे सूखते हैं।\n**मिट्टी फटना (Darar):** खेत में दरारें पड़ रही हैं मतलब पानी की सख्त ज़रूरत है और मिट्टी में ऑर्गेनिक कार्बन (गोबर खाद) कम है।\n**चिपचिपी मिट्टी:** गहरी जुताई करें और लेजर लेवेलर चलाएं।",
    tags: ["paani kitni der", "sinchai subah ya shaam", "dobara paani", "zyada paani nuksan", "kam paani asar", "darar pad gayi", "mitti chipchipi", "सिंचाई"]
  },

  // FAKE AGRI-INPUTS & WEEDS
  {
    id: "qa6_3",
    title: "असली-नकली बीज/खाद की पहचान और घास नियंत्रण (Fake Inputs & Weeds)",
    content: "**नकली खाद/बीज:** हमेशा पक्का बिल (GST Bill) लें और पैकेट पर 'Agmark' या 'ISI' होलोग्राम चेक करें। यूरिया अगर तवे पर पिघल जाए तो असली है।\n**यूरिया/DAP न मिले:** यूरिया की जगह नैनो यूरिया (Nano Urea) स्प्रे करें। DAP की जगह NPK (12:32:16) या SSP + यूरिया मिलाकर इस्तेमाल करें।\n**घास (Weeds):** घास हटाने का सबसे अच्छा तरीका बुवाई के तुरंत बाद (24 घंटे में) Pre-emergence (पेंडीमेथालिन) डालना है।",
    tags: ["ghaas bahut badh", "ghaas hatane tareeka", "weedicide kab", "dawa asli nakli", "beej asli", "nakli khaad", "acchi nursery", "sarkari beej", "sasta beej", "khaad rate", "urea mil nahi raha", "dap kami", "organic khaad", "नकली"]
  },

  // MACHINERY RENTALS
  {
    id: "qa6_4",
    title: "ट्रैक्टर, ड्रोन, रोटावेटर और मशीनरी किराये पर (Machinery Booking)",
    content: "**किराया (CHC):** सरकार के 'Custom Hiring Center (CHC)' या 'CHC Farm Machinery' ऐप से आप सस्ते में ट्रैक्टर, रोटावेटर या थ्रेशर किराये पर बुक कर सकते हैं।\n**ड्रोन स्प्रे:** इसका चार्ज आमतौर पर ₹400-₹600 प्रति एकड़ होता है।\n**पावर टिलर:** यह छोटे किसानों (1-2 एकड़) के लिए ट्रैक्टर का सस्ता विकल्प है।",
    tags: ["tractor kiraye", "rotavator kiraya", "harvester booking", "drone spray charge", "thresher kiraye", "mini tractor", "power tiller", "machine chhote kisan", "spray machine", "battery spray", "ड्रोन", "किराया"]
  },

  // MARKET RATES & STRATEGY
  {
    id: "qa6_5",
    title: "फसल का रेट, स्टोर करना और बेचना (Market Strategy)",
    content: "**रेट चेक करना:** 'e-NAM' ऐप या 'AGMARKNET' पर ताज़ा मंडी भाव देखें।\n**टमाटर/प्याज/आलू:** जब रेट गिर जाए तो प्याज/आलू को कोल्ड स्टोरेज या हवादार गोदाम में स्टोर करें। टमाटर का पेस्ट या केचप बनाकर बेच सकते हैं (Value addition)।\n**ऑनलाइन/सीधा बेचना:** FPO बनाकर सीधे रिलायंस फ्रेश या बिगबास्केट जैसी कंपनियों को बेचना बहुत सेफ और मुनाफे का सौदा है।",
    tags: ["gehu bazar bhav", "dhan rate", "makka kab bechna", "sarson bhav", "tamatar rate gir", "pyaz store", "aalu beche", "sabzi mandi", "seedha customer", "online fasal bechna", "मंडी", "रेट"]
  },

  // ANIMAL HUSBANDRY (HEALTH)
  {
    id: "qa6_6",
    title: "पशु स्वास्थ्य: गाय, भैंस, बकरी और मुर्गियों का इलाज (Animal Health)",
    content: "**बुखार/बीमारी:** गाय, भैंस या बकरी को बुखार हो तो पेरासिटामोल (पशुओं वाली) दें और नज़दीकी पशु चिकित्सक (Vet) को बुलाएं। 'e-Pashuhaat' पोर्टल का इस्तेमाल कर सकते हैं।\n**दूध/खनिज:** रोज़ाना 50 ग्राम मिनरल मिक्सचर (Mineral Mixture) देने से दूध भी बढ़ता है और पशु बार-बार बीमार नहीं पड़ता। बरसीम सबसे अच्छा हरा चारा है।",
    tags: ["gai doodh", "bhains kam doodh", "bakri bukhar", "murga bimar", "murgi ande", "bachde dast", "pashu doctor", "pashu insurance", "mineral mixture", "hara chara", "पशु डॉक्टर"]
  },

  // GOVT SCHEMES & LOAN DOCUMENTS
  {
    id: "qa6_7",
    title: "KCC लोन, फसल बीमा, सब्सिडी और सरकारी योजनाएं (Govt Finance)",
    content: "**लोन (KCC):** आधार कार्ड, खतौनी और बैंक पासबुक लेकर बैंक जाएं।\n**फसल बीमा क्लेम:** 'Crop Insurance' ऐप डाउनलोड करें और 72 घंटे के अंदर फोटो खींचकर रिपोर्ट करें।\n**किसान रजिस्ट्रेशन:** 'PM-Kisan' पोर्टल पर जाकर आधार कार्ड से आप अपना स्टेटस चेक कर सकते हैं और किसान ID (Farmer ID) बनवा सकते हैं।",
    tags: ["fasal insurance", "insurance claim", "kcc paisa", "loan documents", "subsidy apply", "pm kisan check", "sarkari yojana", "krishi adhikari baat", "soil health card", "farmer id", "बीमा"]
  },

  // ADVANCED/ORGANIC FARMING BIZ
  {
    id: "qa6_8",
    title: "नेचुरल फार्मिंग, ज़ीरो बजट, पॉलीहाउस और हाइड्रोपोनिक्स (Advanced Farming)",
    content: "**नेचुरल फार्मिंग (ज़ीरो बजट):** इसमें बाज़ार से खाद-दवा नहीं खरीदते। गाय के गोबर/गोमूत्र से जीवामृत बनाकर खेती करते हैं (खर्चा ज़ीरो, मुनाफा ज़्यादा)।\n**पॉलीहाउस/हाइड्रोपोनिक्स:** पॉलीहाउस में 15-20 लाख का खर्चा आता है (सरकार 50% सब्सिडी देती है)। हाइड्रोपोनिक्स (बिना मिट्टी की खेती) गाँव या शहर की छत पर भी हो सकती है।\n**गोबर गैस/वर्मीकम्पोस्ट:** ये बिज़नेस बहुत तेज़ी से बढ़ रहे हैं, केंचुआ खाद बनाकर आप 15-20 रुपए किलो बेच सकते हैं।",
    tags: ["organic farming munafa", "chemical farming chhodna", "natural farming", "zero budget", "gobar gas", "vermicompost business", "mushroom munafa", "polyhouse kharcha", "hydroponic gaon", "shade net", "पॉलीहाउस", "वर्मीकम्पोस्ट"]
  },

  // NICHE CROPS & PROFIT CALCULATION
  {
    id: "qa6_9",
    title: "एलोवेरा, हल्दी, अदरक और छोटी ज़मीन से 1 लाख कमाना (Niche Crops)",
    content: "**सब्जियां/मेडिसिनल प्लांट:** 1 एकड़ ज़मीन से एलोवेरा (Aloe vera), सहजन (Moringa), हल्दी या अदरक की खेती करके आप लाखों कमा सकते हैं।\n**हिसाब रखना:** रोज़ाना खर्चे (बीज, जुताई, दवा, लेबर) को एक डायरी ('Kisan Khata' ऐप) में लिखें। कुल कमाई में से यह खर्चा घटाने पर आपका शुद्ध मुनाफा निकलेगा।",
    tags: ["chhoti zameen kamai", "ek acre profitable", "sabzi kheti", "fal bagwani", "medicinal plants", "aloe vera", "moringa", "haldi", "adrak", "lahsun munafa", "kheti kharcha", "hisab", "munafa calculate", "एलोवेरा", "हल्दी"]
  },

  // FARMING MINDSET & AVOID MISTAKES
  {
    id: "qa6_10",
    title: "खेती की सबसे बड़ी गलती और अगला सीज़न (Farming Expert Advice)",
    content: "**सबसे बड़ी गलती:** बिना मिट्टी जांच (Soil test) किए आंख मूंदकर रासायनिक खाद (यूरिया/DAP) डालना और एक ही फसल बार-बार बोना (Monocropping)।\n**आज की सलाह:** अच्छा किसान वही है जो फसल बदलने (Crop rotation) पर ध्यान दे और मंडी का रेट देखकर एडवांस में फसल बोये! अगले सीज़न के लिए अभी से हरी खाद (ढैंचा) बोकर ज़मीन तैयार करें।",
    tags: ["kam risk fasal", "jaldi bikne", "agle season taiyari", "khet tayyar", "sabse badi galti", "accha kisan", "aaj ki salah", "गलती", "सलाह"]
  }
];

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

const existingIds = new Set(knowledge.map(k => k.id));
const toAdd = qaData6.filter(q => !existingIds.has(q.id));

const updatedKnowledge = [...knowledge, ...toAdd];
fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(updatedKnowledge, null, 2));
console.log(`Successfully added ${toAdd.length} expert answers for Part 6! Total items: ${updatedKnowledge.length}`);
