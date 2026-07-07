const fs = require('fs');

const qaData4 = [
  // SEASONS & CROP SELECTION
  {
    id: "qa4_1",
    title: "मौसम के अनुसार फसलें: गर्मी, सर्दी, बरसात और कम पानी (Seasons & Water)",
    content: "**गर्मी (Zaid):** मूंग, उड़द, तरबूज, खरबूजा, भिंडी।\n**सर्दी (Rabi):** गेहूं, चना, सरसों, मटर, आलू।\n**बरसात (Kharif):** धान, मक्का, सोयाबीन, बाजरा, कपास।\n**कम पानी वाली:** बाजरा, ग्वार, चना, सरसों।\n**ज़्यादा पानी वाली:** धान, गन्ना, केला।\n**जल्दी तैयार होने वाली:** मूली (35 दिन), पालक (30 दिन), धनिया, मूंग (60 दिन)।",
    tags: ["is mahine kaunsi fasal", "agle mahine kaunsi sabzi", "garmi me kheti", "sardi me fasal", "barsaat me boya", "kam paani kheti", "zyada paani fasal", "jaldi tayyar fasal", "kam kharch fasal", "zyada munafa", "मौसम"]
  },

  // NURSERY MANAGEMENT
  {
    id: "qa4_2",
    title: "नर्सरी की तैयारी, पौधे सूखना/फंगस और ट्रांसप्लांट (Nursery Management)",
    content: "नर्सरी हमेशा ज़मीन से 15-20 cm उठी हुई (Raised bed) बनाएं।\n**सूखना/फंगस (Damping off):** अगर छोटे पौधे गल/सूख रहे हैं, तो तुरंत कॉपर ऑक्सीक्लोराइड या बाविस्टिन से ड्रेन्चिंग करें (पानी कम दें)।\n**ट्रांसप्लांट:** हमेशा शाम के समय करें ताकि पौधा रात भर में सेट हो जाए। पौधे से पौधे की दूरी फसल पर निर्भर करती है (जैसे टमाटर 60x45 cm)।",
    tags: ["nursery kab tayyar", "nursery me paudha sukh raha", "fungus lag gaya", "nursery paani", "nursery khaad", "paudha transplant", "murjha gaya", "paudha lagane distance", "नर्सरी"]
  },

  // TILLAGE & SOWING
  {
    id: "qa4_3",
    title: "जुताई, सीड ड्रिल, रोटावेटर और लेजर लेवेलर (Tillage & Sowing)",
    content: "**बुवाई:** हमेशा लाइन से बोएं (Seed drill से), छिटकवा विधि (Chhidkaav) में बीज और खाद बर्बाद होते हैं।\n**पहली जुताई:** मिट्टी पलटने वाले हल (MB Plough) से करें।\n**रोटावेटर:** केवल एक बार चलाएं (मिट्टी भुरभुरी करने के लिए), बार-बार चलाने से मिट्टी सख्त (Hardpan) हो जाती है।\n**लेजर लेवेलर:** खेत को बिल्कुल समतल (Level) करता है, जिससे 30% पानी बचता है और पैदावार बढ़ती है।",
    tags: ["line se boya", "chhidkaav", "seed drill", "rotavator kitni baar", "cultivator kab", "hal chalane", "pehli jutai", "dusri jutai", "khet samatal", "laser land leveller", "जुताई"]
  },

  // MACHINERY (Tractors, Drones)
  {
    id: "qa4_4",
    title: "ट्रैक्टर, स्प्रे मशीन, ड्रोन और हार्वेस्टिंग (Machinery)",
    content: "**छोटा किसान (1-3 एकड़):** मिनी ट्रैक्टर (15-25 HP) या पावर टिलर सबसे बेस्ट और सस्ता है।\n**स्प्रे मशीन:** बैटरी वाली स्प्रे मशीन बहुत अच्छी है। ड्रोन से स्प्रे में पानी कम लगता है (सिर्फ 10 लीटर/एकड़) और दवा हर पत्ते पर पहुँचती है, इसे CHC सेंटर से किराये पर ले सकते हैं।\n**स्ट्रॉ रीपर (Straw Reaper):** यह गेहूं के डंठल से भूसा बनाने की मशीन है।",
    tags: ["tractor kitne HP", "chhote kisan tractor", "purana tractor", "mini tractor", "power tiller", "spray machine", "battery spray", "drone spray", "drone booking", "harvesting machine", "straw reaper", "ट्रैक्टर", "ड्रोन"]
  },

  // MULCHING & WATER CONSERVATION
  {
    id: "qa4_5",
    title: "मल्चिंग, पानी बचाना और खेत का तालाब (Mulching & Farm Pond)",
    content: "**मल्चिंग:** खेत में प्लास्टिक मल्च या ऑर्गेनिक मल्च (पराली/घास) बिछाने से नमी बनी रहती है और घास नहीं उगती।\n**फार्म पोंड (Farm Pond):** खेत के सबसे निचले हिस्से में तालाब बनाएं, इसमें बारिश का पानी (Rainwater harvesting) रुकेगा जिससे ग्राउंडवाटर लेवल बढ़ेगा और सूखे में सिंचाई के काम आएगा। इसपर सरकार 70% तक सब्सिडी देती है।",
    tags: ["mulching fayda", "plastic mulch", "weed mat", "organic mulch", "pani bachane", "barish ka paani store", "farm pond", "rainwater harvesting", "drainage", "pani ki kami", "मल्चिंग"]
  },

  // WEED MANAGEMENT (Herbicide)
  {
    id: "qa4_6",
    title: "घास (खरपतवार) की दवा और ऑर्गेनिक नियंत्रण (Weed Management)",
    content: "**Pre-emergence:** (जैसे पेंडीमेथालिन) बुवाई के 2-3 दिन के अंदर डालते हैं, यह घास को उगने ही नहीं देता।\n**Post-emergence:** (जैसे 2,4-D) घास उगने के 25-30 दिन बाद डालते हैं।\nदवा छिड़कने के 3-4 दिन तक खेत में पानी न लगाएं।\n**ऑर्गेनिक तरीके:** पावर वीडर (Power weeder) चलाएं या मल्चिंग का इस्तेमाल करें।",
    tags: ["gehu me ghaas", "dhan me ghaas", "makka me weed control", "sabzi me ghaas", "herbicide kab", "pre-emergence", "post-emergence", "weedicide pesticide", "ghaas baar baar", "organic weed control", "खरपतवार"]
  },

  // SEED QUALITY
  {
    id: "qa4_7",
    title: "बीज की गहराई, जर्मिनेशन और क्वालिटी (Seed Germination)",
    content: "**गहराई:** बीज को उसके आकार के 2-3 गुना गहराई में बोना चाहिए (ज्यादा गहरा बोने से उगता नहीं)।\n**बीज न उगना (Sad gaya):** खेत में ज़्यादा नमी (फंगस) या कीड़े के कारण बीज सड़ सकता है, हमेशा बीज ट्रीटमेंट करें।\n**सर्टिफाइड बीज:** ब्लॉक ऑफिस (कृषि विभाग) से सब्सिडी पर मिलता है। किसान अपना बीज (गेहूं/धान) भी अगली बार के लिए रख सकते हैं, लेकिन हाइब्रिड बीज (Hybrid) हर साल नया खरीदना पड़ता है।",
    tags: ["beej gehrai", "beej ug nahi raha", "beej sad gaya", "germination badhaye", "accha beej pehchane", "certified beej", "sarkari beej", "apna beej", "बीज"]
  },

  // STORAGE & MARKET
  {
    id: "qa4_8",
    title: "फसल भंडारण, मंडी, e-NAM और FPO (Storage & Market)",
    content: "**नमी (Moisture):** भंडारण से पहले अनाज में नमी 10-12% से कम होनी चाहिए (वरना घुन/फंगस लगेगा)।\n**मंडी:** बेचने से पहले AGMARKNET वेबसाइट या e-NAM ऐप पर रेट चेक करें।\n**FPO (Farmer Producer Company):** 100-300 किसान मिलकर अपनी कंपनी बना सकते हैं, इससे वो अपना माल सीधा कंपनियों (कॉन्ट्रैक्ट फार्मिंग) को बिना बिचौलियों के अच्छे दाम पर बेच सकते हैं।",
    tags: ["katai subah ya shaam", "geeli fasal sukhaye", "dana saaf", "store kitne din", "godown anaaj", "storage me keede", "dana nami", "bechne ka time", "mandi rate", "ghar se fasal", "contract farming", "fpo", "farmer producer", "मंडी", "FPO"]
  },

  // GOVT SCHEMES & TRAINING
  {
    id: "qa4_9",
    title: "सरकारी योजनाएं, KCC, सब्सिडी और ट्रेनिंग (Govt Schemes & KVK)",
    content: "**रजिस्ट्रेशन:** PM किसान, सब्सिडी या KCC के लिए नज़दीकी CSC (कॉमन सर्विस सेंटर) पर जाएं।\n**KVK (कृषि विज्ञान केंद्र):** हर ज़िले में एक KVK होता है जहाँ फ्री में मिट्टी जांच, बीज, और ऑर्गेनिक खेती की ट्रेनिंग मिलती है।\n**ऐप्स:** किसान सुविधा (Kisan Suvidha), मेघदूत (Mausam), और ई-नाम (e-NAM) किसानों के लिए बेस्ट फ्री ऐप्स हैं।",
    tags: ["sarkari yojana", "kisan registration", "aadhaar pm kisan status", "kcc online", "subsidy form", "soil health card", "krishi vigyan kendra", "mobile mausam", "free app", "kheti training", "organic training", "KVK"]
  },

  // ADVANCED FARMING (Polyhouse, Hydroponics)
  {
    id: "qa4_10",
    title: "पॉलीहाउस, नेट हाउस, हाइड्रोपोनिक्स और स्मार्ट फार्मिंग (Advanced Farming)",
    content: "**पॉलीहाउस/ग्रीनहाउस:** इसमें बेमौसम (Off-season) सब्जियां (जैसे सर्दियों में खीरा/टमाटर) उगाई जाती हैं, जो बहुत महंगी बिकती हैं।\n**शेड नेट (Shade net):** गर्मियों में तेज़ धूप से बचाने के लिए होता है।\n**हाइड्रोपोनिक्स (Hydroponics):** बिना मिट्टी के केवल पानी (न्यूट्रिएंट्स) में खेती करना। छोटे किसानों के लिए पॉलीहाउस या मशरूम फार्मिंग सबसे ज़्यादा मुनाफे वाला बिज़नेस है।",
    tags: ["polyhouse", "greenhouse", "shade net", "hydroponic", "terrace farming", "faydemand business", "पॉलीहाउस"]
  }
];

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

const existingIds = new Set(knowledge.map(k => k.id));
const toAdd = qaData4.filter(q => !existingIds.has(q.id));

const updatedKnowledge = [...knowledge, ...toAdd];
fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(updatedKnowledge, null, 2));
console.log(`Successfully added ${toAdd.length} expert answers for Part 4! Total items: ${updatedKnowledge.length}`);
