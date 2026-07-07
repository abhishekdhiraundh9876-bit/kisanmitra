const fs = require('fs');

const qaData3 = [
  // WEATHER & SPRAYING DECISIONS
  {
    id: "qa3_1",
    title: "मौसम, बारिश और दवा छिड़कने का सही समय (Weather & Spraying)",
    content: "चूँकि मैं एक ऑफ़लाइन ऐप हूँ, मैं लाइव मौसम नहीं देख सकता। लेकिन नियम यह है: **दवा छिड़काव:** अगर अगले 24 घंटे में बारिश की संभावना है तो दवा न छिड़कें। दवा हमेशा सुबह ओस सूखने के बाद (9-10 बजे) या शाम को (4 बजे के बाद) छिड़कें। तेज़ धूप में दवा छिड़कने से पत्ते जल सकते हैं।",
    tags: ["is baar ka mausam", "agle 7 din me barish", "aaj dawa chhidakna", "aaj sinchai", "tez dhoop me spray", "मौसम", "बारिश"]
  },
  {
    id: "qa3_2",
    title: "खेत में पानी भरना और फसल बचाना (Waterlogging)",
    content: "अगर खेत में पानी भर गया है: तुरंत नाली बनाकर पानी निकालें। पानी निकलने के बाद जड़ों में फंगस लगने का डर होता है, इसलिए 1.5 किलो कॉपर ऑक्सीक्लोराइड (Copper Oxychloride) प्रति एकड़ के हिसाब से स्प्रे या ड्रेन्चिंग करें।",
    tags: ["khet me pani bhar gaya", "pani bharne ke baad fasal", "जलभराव"]
  },

  // NUTRIENT DEFICIENCIES (पोषक तत्वों की कमी)
  {
    id: "qa3_3",
    title: "नाइट्रोजन, फास्फोरस और पोटाश की कमी कैसे पहचानें? (NPK Deficiency)",
    content: "**नाइट्रोजन (N):** पुराने (निचले) पत्ते पीले पड़ने लगते हैं। (इलाज: यूरिया)\n**फास्फोरस (P):** पत्तों का रंग गहरा हरा या जामुनी (Purple) हो जाता है और जड़ें नहीं बढ़तीं। (इलाज: DAP/SSP)\n**पोटाश (K):** पत्तों के किनारे (Edges) झुलसे या जले हुए लगते हैं। (इलाज: MOP)",
    tags: ["nitrogen ki kami", "phosphorus ki kami", "potash ki kami", "paudha peela", "patte sukad rahe", "नाइट्रोजन", "पोटाश"]
  },
  {
    id: "qa3_4",
    title: "सल्फर, कैल्शियम, मैग्नीशियम और बोरॉन की कमी (Micro-Nutrients)",
    content: "**सल्फर:** नए पत्ते पीले होते हैं (सरसों/तिलहन में ज़रूरी)।\n**कैल्शियम/बोरॉन:** फल फटने लगते हैं (जैसे टमाटर) और नए पत्ते मुड़ते हैं।\n**मैग्नीशियम:** पत्तों की नसें हरी रहती हैं लेकिन बीच का हिस्सा पीला हो जाता है।\n**इलाज:** माइक्रोन्यूट्रिएंट (Micronutrient) मिक्सचर का फोलियर स्प्रे (Foliar spray - पत्तों पर छिड़काव) करें।",
    tags: ["sulphur ki kami", "calcium ki kami", "magnesium ki kami", "boron kab", "micronutrient spray", "foliar spray", "जिंक"]
  },

  // FERTILIZER & PESTICIDE MIXING
  {
    id: "qa3_5",
    title: "खाद और दवा मिलाना, नीम ऑयल, बायो-फर्टिलाइजर (Mixing & Organic)",
    content: "**दवा और खाद:** कभी भी फफूंदनाशक (Fungicide) और कीटनाशक (Insecticide) को बिना जाने न मिलाएं। यूरिया का 2% स्प्रे कर सकते हैं (1 लीटर में 20 ग्राम)।\n**ताज़ा गोबर:** खेत में ताज़ा गोबर कभी न डालें (दीमक लगती है), हमेशा 6 महीने पुरानी सड़ी खाद डालें।\n**नीम ऑयल:** 5ml प्रति लीटर पानी में थोड़ा शैम्पू मिलाकर स्प्रे करें।",
    tags: ["dawa aur khaad ek sath", "urea spray", "neem oil spray", "organic pesticide", "bio fertilizer", "taza gobar", "ताज़ा गोबर"]
  },

  // SOIL & IRRIGATION EXPERT
  {
    id: "qa3_6",
    title: "मिट्टी का सख्त होना, पानी न रुकना और सिंचाई सिस्टम (Soil & Irrigation)",
    content: "**सख्त मिट्टी:** गहरी जुताई करें और हरी खाद (ढैंचा/मूंग) या वर्मीकम्पोस्ट डालें।\n**पानी न रुकना (रेतीली मिट्टी):** ड्रिप (Drip) या स्प्रिंकलर (Sprinkler) लगाएँ। ड्रिप में पानी सीधे जड़ में जाता है और 70% पानी बचता है।\n**पंप:** 3-5 HP का सोलर पंप एक किसान के लिए बेस्ट है, इसपर सरकार 60% सब्सिडी देती है।",
    tags: ["mitti sakht", "mitti naram", "pani rukta nahi", "drip irrigation", "sprinkler", "solar pump", "diesel pump", "tube well", "borewell gehrai", "मिट्टी", "सिंचाई"]
  },

  // YIELD & SIZE BOOSTERS
  {
    id: "qa3_7",
    title: "फसल की पैदावार, गन्ने की मोटाई, आलू-प्याज का साइज़ बढ़ाना (Yield Boost)",
    content: "साइज और चमक बढ़ाने का सीक्रेट **पोटाश (Potash) और बोरॉन (Boron)** है।\n**गन्ना:** मिट्टी चढ़ाते समय पोटाश डालें।\n**आलू/प्याज/लहसुन:** कंद (Tuber) बनते समय NPK 0:0:50 (सल्फेट ऑफ पोटाश) का स्प्रे करें।\n**टमाटर लाल करना:** पोटाश और कैल्शियम नाइट्रेट डालें।\n**सरसों में तेल:** सल्फर 90% (WDG) 3 किलो प्रति एकड़ डालें।",
    tags: ["paidawar kaise badhaye", "ganna mota", "aalu ka size", "tamatar lal jaldi", "mirch paidawar", "pyaz ka size", "lahsun quality", "makka zyada dana", "sarson tel", "पैदावार", "आलू का साइज"]
  },

  // DISASTER RECOVERY (ओला, आंधी, फसल गिरना)
  {
    id: "qa3_8",
    title: "फसल का गिरना, ओला पड़ना या सूखना (Disaster Recovery)",
    content: "**ओला पड़ना:** ओले से फसल कट-फट जाती है, तुरंत फंगीसाइड (जैसे कॉपर ऑक्सीक्लोराइड) का स्प्रे करें ताकि फंगस न लगे।\n**फसल गिरना:** तेज़ हवा से फसल गिर गई है, तो पानी निकाल दें।\n**जल्दी पकाना:** पोटाश का स्प्रे फसल को जल्दी पकाने में मदद करता है।",
    tags: ["fasal jaldi pakane", "fasal gir gayi", "tez hawa", "ola padne", "sukha pad gaya", "ओला", "सूखा"]
  },

  // SPECIFIC DISEASE EXPERT (गेहूं, धान, सब्जियां)
  {
    id: "qa3_9",
    title: "गेहूं, धान, सरसों और चने के रोग (Cereals & Pulses Diseases)",
    content: "**गेहूं का काला रोग (Rust/कंडवा):** प्रोपीकोनाजोल (Propiconazole) का स्प्रे करें।\n**धान का ब्लास्ट रोग (Blast):** ट्राइसाइक्लोजोल (Tricyclazole) का स्प्रे।\n**सरसों में माहू (Aphid):** इमिडाक्लोप्रिड या नीम तेल।\n**चना में फली भेदक (Pod Borer):** कोराजन (Chlorantraniliprole)।\n**अरहर का उकठा (Wilt):** ट्राइकोडर्मा डालें।",
    tags: ["gehu me kala rog", "dhan me blast", "sarson me mahu", "chana me pod borer", "arhar me wilt", "moong me mosaic", "masoor me fungus", "til patte jhad", "ब्लास्ट", "माहू"]
  },
  {
    id: "qa3_10",
    title: "सब्जियों और फलों के रोग (Veggie & Fruit Diseases)",
    content: "**टमाटर/भिंडी/मिर्च वायरस (Leaf Curl/Yellow Vein):** यह सफेद मक्खी फैलाती है, रोग वाले पौधे उखाड़ें और इमिडाक्लोप्रिड स्प्रे करें।\n**आलू में लेट ब्लाइट (Late Blight):** मैंकोजेब 75% WP।\n**करेला/आम/अमरुद में फ्रूट फ्लाई (Fruit Fly):** खेत में फेरोमोन ट्रैप (Pheromone Trap) लगाएं।\n**लौकी में पाउडरी मिल्ड्यू (सफेद धब्बे):** सल्फर का स्प्रे करें।",
    tags: ["tamatar me leaf curl", "mirch me virus", "aalu me late blight", "gobhi me diamond back", "bhindi yellow virus", "karela fruit fly", "lauki powdery mildew", "mungfali tikka", "kela patte phat", "papita ring spot", "aam fruit fly", "amrud fruit borer", "nimbu phal gir", "वायरस"]
  },

  // ANIMAL HEALTH EMERGENCY
  {
    id: "qa3_11",
    title: "पशु स्वास्थ्य: गाय को बुखार, उठ न पाना, दस्त (Animal Health)",
    content: "**गाय उठ नहीं पा रही (Milk Fever):** यह ब्याने के बाद कैल्शियम की भारी कमी से होता है। तुरंत पशु डॉक्टर बुलाकर कैल्शियम की बोतल लगवाएं।\n**गाय को बुखार/मुंहपका:** FMD का लक्षण हो सकता है, डॉक्टर से एंटीबायोटिक लगवाएं।\n**बकरी का पेट फूलना (Tympany):** ज़्यादा हरा चारा खाने से गैस बनती है, उसे सरसों का तेल या टिम्पोल (Tympol) दवा पिलाएं।\n**मुर्गी बीमार/खा नहीं रही:** रानीखेत (Ranikhet) हो सकता है, डॉक्टर को दिखाएं।",
    tags: ["gai ko bukhar", "gai khadi nahi ho pa rahi", "bhains kam doodh", "bakri ka pet phool gaya", "murga khana nahi kha", "murgi bimar", "bachde ko dast", "गाय बुखार", "बकरी पेट"]
  },
  {
    id: "qa3_12",
    title: "पशुओं का चारा और साइलेज (Silage & Fodder)",
    content: "**साइलेज (Silage):** यह हरे चारे (खासकर मक्का) को हवा बंद गड्ढे या पॉलीबैग में 45 दिन तक सड़ाकर (Ferment करके) बनाया जाता है। यह सर्दियों या सूखे में हरे चारे का काम करता है और दूध बढ़ाता है।",
    tags: ["pashu chara", "silage kaise banate", "sukha chara", "hara chara", "साइलेज", "चारा"]
  },

  // ECONOMICS, BUSINESS & LOANS
  {
    id: "qa3_13",
    title: "केसीसी (KCC), मुनाफे वाली खेती और ऑनलाइन बिक्री (Economics & Profit)",
    content: "**KCC लिमिट:** लिमिट बढ़वाने के लिए समय पर लोन चुकाएं और बैंक में अपनी ज़मीन का नया रिकॉर्ड (खतौनी) दें।\n**ज़्यादा मुनाफा (Profitable farming):** पारंपरिक गेहूं-धान की जगह कैश क्रॉप्स (सब्जियां, फूल, मसाले) उगाएं। ऑर्गेनिक सब्जियों का रेट मंडी में सामान्य से 20-30% ज़्यादा मिलता है।\n**बिना मंडी बेचना:** आप FPO (किसान उत्पादक संगठन) से जुड़ सकते हैं या e-NAM (ई-नाम) पोर्टल के ज़रिए अपनी फसल ऑनलाइन सीधे कंपनियों को बेच सकते हैं।\n**खेती की सबसे बड़ी गलती:** बिना मिट्टी जांच कराए अंदाज़े से यूरिया-DAP डालना खेती की सबसे बड़ी गलती है।",
    tags: ["kisan credit card limit", "fasal loan kab", "zyada munafa", "sabzi ki kheti", "organic sabzi rate", "seedha customer", "online fasal", "mandi jane se pehle", "kheti me sabse badi galti", "profitable kheti", "मुनाफा", "लोन"]
  }
];

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

const existingIds = new Set(knowledge.map(k => k.id));
const toAdd = qaData3.filter(q => !existingIds.has(q.id));

const updatedKnowledge = [...knowledge, ...toAdd];
fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(updatedKnowledge, null, 2));
console.log(`Successfully added ${toAdd.length} expert answers for Part 3! Total items: ${updatedKnowledge.length}`);
