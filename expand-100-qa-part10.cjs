const fs = require('fs');

const qaData10 = [
  // CROP PLANNING & SEED SELECTION
  {
    id: "qa10_1",
    title: "क्या बोएं? रिस्क, मुनाफा, हाइब्रिड बीज और प्लानिंग (Crop Planning & Seeds)",
    content: "**कम रिस्क/बजट:** सरसों, चना, बाजरा और ग्वार उगाएं।\n**ज़्यादा मुनाफा (1 Acre):** एक एकड़ में पॉलीहाउस लगाकर शिमला मिर्च/टमाटर उगाएं, लाखों की कमाई होगी।\n**बीज:** हमेशा 'सर्टिफाइड' (Certified) या हाइब्रिड (Hybrid) बीज लें। हाइब्रिड बीज की पैदावार बहुत ज़्यादा होती है, लेकिन इसे हर साल नया खरीदना पड़ता है। बीज खरीदते समय पैकेट पर 'Expiry Date' और 'Lot Number' ज़रूर चेक करें।",
    tags: ["khet me is baar kya", "kam risk", "zyada munafa", "ek acre income", "kam paise kheti", "area ke hisab", "is season beej", "beej company", "hybrid beej desi", "beej kharidte waqt", "budget ke hisab", "chhoti zameen badi kamai"]
  },

  // SOIL & WATER MANAGEMENT
  {
    id: "qa10_2",
    title: "मिट्टी की ताकत, पानी की बचत और सूखे से बचाव (Soil & Water Management)",
    content: "**मिट्टी की ताकत:** यूरिया का इस्तेमाल कम करें (इसकी जगह नैनो यूरिया स्प्रे करें) और हरी खाद (ढैंचा) या जीवामृत डालें।\n**पानी की बचत:** ड्रिप इरिगेशन (Drip) और मल्चिंग (Mulching) अपनाएं, इससे 70% पानी बचता है। बारिश का पानी बचाने के लिए खेत में 'फार्म पोंड' (Farm Pond) बनाएं।\n**सूखा पड़ने पर:** तुरंत मल्चिंग करें और पोटैशियम (Potassium) का हल्का स्प्रे करें, इससे पौधा सूखे को सहने लायक बनता है।",
    tags: ["khaad kab kitni", "matra pata", "organic zyada acchi", "urea kam", "mitti taakat", "fertility", "paani bachat", "kam paani paidawar", "barish paani", "sukha pad jaye", "bijli na ho sinchai", "solar pump"]
  },

  // DAILY MONITORING & SPRAY RULES
  {
    id: "qa10_3",
    title: "खेत की रोज़ देखभाल, रोग की पहचान और स्प्रे के नियम (Daily Care & Spray)",
    content: "**रोज़ क्या चेक करें:** फसल को रोज़ देखना बहुत ज़रूरी है! रोज़ सुबह पत्तों के पीछे (निचली सतह) पर कीड़े और नमी चेक करें।\n**रोग/दाग:** पत्ते पर दाग दिखते ही फंगीसाइड (जैसे कॉपर ऑक्सीक्लोराइड) का स्प्रे कर दें ताकि रोग न फैले।\n**स्प्रे के नियम:** स्प्रे हमेशा सुबह (ओस सूखने के बाद) या शाम को करें। तेज़ हवा में स्प्रे न करें। दो स्प्रे के बीच कम से कम 10-15 दिन का गैप रखें।",
    tags: ["roz kya check", "fasal roz dekhna", "patte daag", "keeda lagte hi", "rog failne", "spray gap", "spray subah shaam", "tez hawa spray", "barish baad spray", "kaunsi dawa", "chori se suraksha", "jaanwaron se bachau"]
  },

  // ANIMAL HUSBANDRY & FODDER
  {
    id: "qa10_4",
    title: "गाय, भैंस, बकरी और मुर्गियों की देखभाल एवं चारा (Animal Husbandry)",
    content: "**डेयरी और खेती:** यह सबसे बेहतरीन कॉम्बो है! खेती का कचरा पशुओं का चारा बनता है और पशुओं का गोबर खेत की खाद।\n**खुराक:** एक भैंस को रोज़ 25-30 किलो हरा चारा (नेपियर या बरसीम) और सूखा चारा दें। दूध बढ़ाने के लिए 50 ग्राम मिनरल मिक्चर रोज़ दें।\n**बीमारी:** बकरी को पीपीआर (PPR) और मुर्गियों को रानीखेत की बीमारी जल्दी होती है, इनका समय पर वैक्सीन ज़रूर लगवाएं।",
    tags: ["gai dekhbhal", "bhains chara", "bakri bimari", "murga murgi feed", "pashu vaccine", "doodh badhane", "doctor kab", "chara ghar par", "silage banaye", "dairy kheti ek sath"]
  },

  // GOVT SCHEMES & FINANCE
  {
    id: "qa10_5",
    title: "सरकारी योजना, KCC, सब्सिडी और कृषि अधिकारी (Govt Schemes & Finance)",
    content: "**PM किसान और लोन:** PM किसान का पैसा 'PM-Kisan' पोर्टल पर आधार नंबर डालकर चेक करें। KCC (किसान क्रेडिट कार्ड) का इस्तेमाल सिर्फ खाद, बीज और दवा खरीदने (खेती) के लिए करें, शादी-ब्याह के लिए नहीं।\n**मदद/ट्रेनिंग:** सब्सिडी के लिए ज़िले के कृषि अधिकारी (Agriculture Officer) या KVK (कृषि विज्ञान केंद्र) से मिलें, वहां फ्री ट्रेनिंग और मिट्टी जांच की सुविधा होती है।",
    tags: ["sarkari yojana", "pm kisan check", "kcc use", "loan sahi tareeka", "subsidy apply", "fasal bima", "krishi adhikari salah", "sarkari training", "farmer producer organization", "krishi vigyan kendra"]
  },

  // MARKET, STORAGE & BRANDING
  {
    id: "qa10_6",
    title: "फसल बेचना, कोल्ड स्टोरेज, ऑनलाइन बिक्री और ब्रांडिंग (Market & Storage)",
    content: "**कब बेचें:** अगर मंडी में रेट कम है, तो आलू/प्याज को कोल्ड स्टोरेज या हवादार गोदाम में रखें।\n**ऑनलाइन/सीधा बेचना:** 100 किसान मिलकर FPO (Farmer Producer Organization) बनाएं और अपना ब्रांड (Brand) रजिस्टर करें। ऑर्गेनिक फसल की अच्छी पैकिंग करके आप WhatsApp या Facebook के ज़रिए सीधे शहर के ग्राहकों (Customers) को दोगुने रेट पर बेच सकते हैं।",
    tags: ["mandi bechni", "rate badhne intezar", "fasal store", "cold storage", "online fasal beche", "seedha customer", "farming brand", "organic mehenga", "packing acchi", "export karna"]
  },

  // ADVANCED FARMING & STARTUPS
  {
    id: "qa10_7",
    title: "मशरूम, फिश फार्मिंग, पॉलीहाउस और स्मार्ट फार्मिंग (Advanced Farming)",
    content: "**भविष्य की खेती:** हाइड्रोपोनिक्स (बिना मिट्टी की खेती) और पॉलीहाउस का भविष्य बहुत शानदार है।\n**बिज़नेस:** खेती के साथ मधुमक्खी पालन (Bee keeping), मछली पालन और मशरूम फार्मिंग से आप बहुत कम ज़मीन में लाखों कमा सकते हैं।\n**AI और टेक्नोलॉजी:** हाँ! आप अपने मोबाइल (AI) से खेत का मौसम, मंडी रेट और यहाँ तक कि फोटो खींचकर बीमारी का इलाज भी जान सकते हैं। ड्रोन से स्प्रे में समय और दवा दोनों की बचत होती है।",
    tags: ["mushroom shuru", "fish farming", "bee keeping", "goat farming", "polyhouse lagwana", "shade net ugaye", "hydroponic future", "ai kheti fayda", "drone spray", "smart farming", "tech use", "mobile kheti manage", "ai bimari", "photo ilaaj", "future profitable"]
  },

  // FARM ECONOMICS & MANAGEMENT
  {
    id: "qa10_8",
    title: "खेती का हिसाब, मुनाफा कैलकुलेशन और सबसे बड़ी गलती (Farm Management)",
    content: "**हिसाब (Record Keeping):** खेती को बिज़नेस समझें! मोबाइल के 'Kisan Khata' ऐप या एक डायरी में रोज़ का लेबर, खाद और बीज का खर्चा लिखें।\n**मुनाफा:** कुल कमाई में से यह डायरी वाला खर्चा घटाने पर असली मुनाफा (Net Profit) पता चलेगा।\n**सबसे बड़ी गलती:** बिना मिट्टी की जांच कराए अंधाधुंध यूरिया डालना और मंडी का रेट देखे बिना पुरानी फसलें बोना एक किसान की सबसे बड़ी गलती है।",
    tags: ["hisab rakhu", "roz income kharcha", "munafa calculate", "agle season planning", "kaunsi galti", "naya kisan", "business banau", "roz farming planning", "safal kisan zaruri"]
  },

  // ACTION PLAN & EXPERT ADVICE
  {
    id: "qa10_9",
    title: "आज का प्लान, अगली तैयारी और AI की सबसे अच्छी सलाह (AI Expert Advice)",
    content: "**क्या उगाएं:** हमेशा वही सब्ज़ी/फसल उगाएं जिसकी कटाई के समय मंडी में सप्लाई कम और डिमांड ज़्यादा हो (Off-season)। फलदार पेड़ लगाना एक 'लॉन्ग-टर्म' इन्वेस्टमेंट है।\n**मेरी सबसे अच्छी सलाह:** आज ही अपने खेत का एक 'क्रॉप रोटेशन चार्ट' (Crop Rotation Chart) बनाएं, यानी अगले 1 साल में कौन-कौन सी फसलें बदल-बदल कर बोनी हैं, उसकी प्लानिंग आज ही कागज़ पर लिख लें। खेती एक बिज़नेस है, इसे बिना प्लानिंग के कभी न करें!",
    tags: ["ek khet saal bhar", "sabzi hamesha demand", "fal faydemand", "aaj mausam kaam", "agle hafte boya", "agle mahine taiyari", "is saal bhav", "nuksan bachu", "aaj sabse acchi salah", "aaj se behtar"]
  }
];

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

const existingIds = new Set(knowledge.map(k => k.id));
const toAdd = qaData10.filter(q => !existingIds.has(q.id));

const updatedKnowledge = [...knowledge, ...toAdd];
fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(updatedKnowledge, null, 2));
console.log(`Successfully added ${toAdd.length} expert answers for Part 10! Total items: ${updatedKnowledge.length}`);
