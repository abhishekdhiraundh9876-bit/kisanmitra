const fs = require('fs');

const qaData5 = [
  // CROP PLANNING, ROTATION & RISK
  {
    id: "qa5_1",
    title: "कौन सी फसल बोएं? रिस्क, मेहनत और मुनाफा (Crop Planning & Rotation)",
    content: "**सबसे अच्छी फसल:** यह आपकी मिट्टी और पानी पर निर्भर करता है। 'Crop Rec' टूल से चेक करें।\n**कम रिस्क/मेहनत:** सरसों, चना और बाजरा में मेहनत और रिस्क सबसे कम है।\n**बिना सिंचाई:** चना और जौ बिना सिंचाई के भी हो जाते हैं।\n**क्रॉप रोटेशन/मिक्सड फार्मिंग:** एक ही खेत में दो फसलें (जैसे गन्ने के साथ चना) उगाने से ज़मीन की ताकत बढ़ती है। एक साल में 3 फसलें लेने के लिए रबी और खरीफ के बीच जायद (मूंग/उड़द) बोएं।",
    tags: ["mere khet ke liye fasal", "is saal rate", "kam risk", "kam mehnat", "zyada paani fasal", "bina sinchai", "do fasal", "teen fasal", "crop rotation", "mixed farming", "सबसे अच्छी फसल"]
  },

  // SOIL FERTILITY, CARBON & GREEN MANURE
  {
    id: "qa5_2",
    title: "मिट्टी की ताकत, केंचुआ, हरी खाद और कम्पोस्ट (Soil Health & Organic)",
    content: "**मिट्टी की ताकत/कार्बन:** खेत में केंचुए (Earthworms) बढ़ाने के लिए रासायनिक खाद (यूरिया/DAP) कम करें और गोबर की खाद डालें।\n**हरी खाद (Green Manure):** मई-जून में ढैंचा (Dhaincha) या सनई (Sunhemp) बोएं और 45 दिन बाद खेत में जोत दें, यह यूरिया का बाप है।\n**कम्पोस्ट:** किचन वेस्ट और गोबर से कम्पोस्ट 60-90 दिन में तैयार हो जाती है। बायो-कम्पोस्ट में केंचुए या फंगस (ट्राइकोडर्मा) मिले होते हैं जो सादे गोबर से बहुत बेहतर हैं।",
    tags: ["mitti fertility", "mitti zinda", "earthworm", "organic carbon", "green manure", "dhaincha", "sunhemp", "compost kitne din", "kitchen waste khaad", "bio compost", "हरी खाद"]
  },

  // SOIL ISSUES (pH, Salinity)
  {
    id: "qa5_3",
    title: "खेत में सफेद नमक, खट्टी या क्षारीय मिट्टी का इलाज (Soil pH & Salinity)",
    content: "**सफेद नमक (Salinity):** खेत में पानी भरकर निकाल दें (Leaching) और जिप्सम (Gypsum) डालें।\n**खट्टी मिट्टी (Acidic - pH < 6):** इसे सुधारने के लिए खेत में चूना (Lime) डालें।\n**क्षारीय मिट्टी (Alkaline - pH > 8):** इसे सुधारने के लिए जिप्सम या हरी खाद (ढैंचा) का इस्तेमाल करें। अपना 'Soil Health Card' कृषि विज्ञान केंद्र से बनवाएं ताकि सही pH पता चले।",
    tags: ["safed namak", "mitti khatti", "alkaline mitti", "pH check", "soil health card", "जिप्सम"]
  },

  // WATER & IRRIGATION SUBSIDY
  {
    id: "qa5_4",
    title: "पानी की बचत, ड्रिप, स्प्रिंकलर और सोलर पंप (Irrigation Tech)",
    content: "**ड्रिप/स्प्रिंकलर:** इसपर सरकार 70-90% तक सब्सिडी देती है, किसान को 10-20 हज़ार ही देने पड़ते हैं। पानी कम हो तो टमाटर, मिर्च जैसी सब्जियां ड्रिप से उगाएं।\n**सोलर पंप:** PM कुसुम योजना के तहत सोलर पंप पर 60% सब्सिडी है।\n**जलभराव:** खेत में पानी बार-बार भरता है तो चारो तरफ नाली (Trench) बनाएं और खेत को लेजर लेवेलर से समतल कराएं।",
    tags: ["paani bachat", "drip kharcha", "sprinkler subsidy", "solar irrigation", "barish paani store", "chhota talab", "kam paani sabzi", "khet pani bhar jata", "khet ki nali", "ड्रिप", "सोलर पंप"]
  },

  // FLOWERING, FRUITING & LEAF ISSUES
  {
    id: "qa5_5",
    title: "फूल गिरना, फल छोटे रहना और पत्ते जलना (Plant Growth Issues)",
    content: "**फूल गिरना:** ज़्यादा पानी, तेज़ गर्मी, या बोरॉन की कमी। प्लानोफिक्स का स्प्रे करें।\n**सब्जी टेढ़ी होना/फल छोटा रहना:** यह पोटाश (Potash) और कैल्शियम की कमी से होता है।\n**पत्ते जलना/सफेद होना:** दवाई (Pesticide) का स्प्रे ज़्यादा तेज़ होने से पत्ते जलते हैं। सफेद पत्ते जिंक या आयरन की कमी (Chlorosis) दिखाते हैं।\n**ग्रोथ रुकना:** जड़ों में फंगस (Root rot) या नेमाटोड (Nematode) हो सकता है।",
    tags: ["phool kam", "phool gir", "phal chhote", "sabzi tedhi", "jad kamzor", "patte jal", "patte safed", "patte rang halka", "growth ruk gayi", "फूल गिरना"]
  },

  // CROP SPECIFIC YIELD ISSUES (Cereals & Veggies)
  {
    id: "qa5_6",
    title: "दाने खाली रहना, बालियां छोटी और सब्जियों की समस्या (Crop Specifics)",
    content: "**गेहूं/धान/मक्का:** दाने खाली या बाली छोटी रहने का कारण दाना भरते समय सूखे की मार (गर्मी) या पोटाश की कमी है। 0:0:50 का स्प्रे करें।\n**गन्ना:** पतला होने का कारण यूरिया की कमी या तना छेदक कीड़ा है।\n**टमाटर/मिर्च/बैंगन:** बैंगन में छेद (Fruit borer) के लिए इमामेक्टिन स्प्रे करें। टमाटर न फटने/लाल करने के लिए पोटाश डालें।\n**लहसुन/प्याज छोटी:** सल्फर और पोटाश डालें।",
    tags: ["daane khali", "gehu baali chhoti", "dhan daana halka", "makka bhutta", "sarson daana", "ganna patla", "tamatar phal", "mirch phal gir", "baingan chhed", "bhindi sakht", "lauki peela", "karela chhota", "gobhi khul", "pyaz gaddi", "lahsun kaliyan", "aalu sadan", "बैंगन छेद"]
  },

  // ANIMAL HUSBANDRY & NUTRITION
  {
    id: "qa5_7",
    title: "पशु आहार, दूध बढ़ाना, और पशु बीमा (Dairy & Animal Health)",
    content: "**दूध बढ़ाना/Fatty:** गाय/भैंस को रोज़ 50g मिनरल मिक्चर (Mineral Mixture), खली (Mustard cake), और गुड़ दें। बछड़े को दिन में 2-3 बार थोड़ा-थोड़ा दूध पिलाएं।\n**बकरी/मुर्गी:** बकरी को बरसीम/सूखे पत्ते बहुत पसंद हैं। मुर्गी के लिए मक्का/सोयाबीन वाला लेयर फीड (Layer feed) बेस्ट है।\n**पशु बीमा:** पशु अस्पताल से डॉक्टर का सर्टिफिकेट बनवाकर बैंक से 2-3% प्रीमियम पर बीमा कराएं।",
    tags: ["gai doodh badhe", "bhains doodh fatty", "bachde doodh", "bakri chara", "murga feed", "mineral mixture", "gai khana chhod", "bhains bimar", "bakri wajan", "pashu insurance", "दूध"]
  },

  // MARKET, EXPORT & ORGANIC CERTIFICATE
  {
    id: "qa5_8",
    title: "फसल बेचना, ऑनलाइन मंडी, एक्सपोर्ट और ऑर्गेनिक सर्टिफ़िकेट (Market)",
    content: "**मंडी डाक्यूमेंट्स:** आधार कार्ड, बैंक पासबुक और खतौनी (ज़मीन का पर्चा)। e-NAM पोर्टल पर ऑनलाइन मंडी रेट देखें।\n**सीधा बेचना/एक्सपोर्ट:** FPO बनाएं, APEDA के ज़रिए एक्सपोर्ट कर सकते हैं। ताज़ा रखने के लिए कोल्ड स्टोरेज और अच्छी जालीदार पैकिंग का उपयोग करें।\n**ऑर्गेनिक सर्टिफिकेट:** NPOP के तहत 3 साल लगते हैं। ऑर्गेनिक चीज़ें महंगी इसलिए बिकती हैं क्योंकि इनमें केमिकल ज़हर नहीं होता और सेहत के लिए अच्छी होती हैं।",
    tags: ["mandi documents", "sahi rate", "online mandi", "company beche", "export", "organic certificate", "organic mehenga", "packing", "sabzi fresh", "transport", "एक्सपोर्ट", "मंडी"]
  },

  // AGRI-BUSINESS & STARTUPS
  {
    id: "qa5_9",
    title: "महीने का 1 लाख कमाना, मशरूम, मछली, और नए बिज़नेस (Agri-Business)",
    content: "**महीने का 1 लाख:** खेती के साथ-साथ मल्टी-फार्मिंग (Multi-farming) करें। 1 बीघे में पॉलीहाउस लगाकर शिमला मिर्च/टमाटर उगाएं।\n**बिजनेस:** मधुमक्खी पालन (Bee keeping), मशरूम (Mushroom), और मछली के साथ बत्तख पालन (Duck farming) बहुत मुनाफे वाले हैं। बत्तख मछली के तालाब में ऑक्सीजन बढ़ाती है।\n**खर्चा:** बकरी पालन 1-2 लाख और डेयरी 5-10 लाख में शुरू हो सकती है। मशरूम की ट्रेनिंग KVK में फ्री मिलती है।",
    tags: ["1 lakh", "chhote kisan business", "kheti saath business", "mushroom farming", "mushroom training", "machhli", "duck farming", "bee keeping", "goat farming kharcha", "dairy farm punji", "बिज़नेस", "मशरूम"]
  },

  // GOVT SCHEMES, LOANS & ACTION PLAN
  {
    id: "qa5_10",
    title: "लोन (KCC), सब्सिडी, और आज खेत में क्या करें (Loans & Planning)",
    content: "**KCC लोन:** KCC का ब्याज वैसे 7% है, लेकिन समय पर चुकाने पर सरकार 3% की छूट देती है (यानी सिर्फ 4% ब्याज)।\n**फसल बीमा क्लेम:** नुकसान होने पर 72 घंटे के अंदर 'Crop Insurance App' या टोल-फ्री नंबर पर रिपोर्ट करें।\n**कृषि अधिकारी:** ब्लॉक के Agriculture Office में मिलें।\n**आज खेत में क्या करें:** सबसे ज़्यादा प्रॉफिट के लिए 'Crop Rec' पर क्लिक करके अपनी मिट्टी के हिसाब से फसल चुनें!",
    tags: ["free training", "kisan yojana", "subsidy paisa", "kheti loan", "kcc interest", "fasal bima claim", "nuksan sarkari madad", "krishi officer contact", "aaj khet me kya", "profit kheti", "लोन", "बीमा"]
  }
];

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

const existingIds = new Set(knowledge.map(k => k.id));
const toAdd = qaData5.filter(q => !existingIds.has(q.id));

const updatedKnowledge = [...knowledge, ...toAdd];
fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(updatedKnowledge, null, 2));
console.log(`Successfully added ${toAdd.length} expert answers for Part 5! Total items: ${updatedKnowledge.length}`);
