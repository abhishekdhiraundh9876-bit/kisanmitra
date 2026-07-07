const fs = require('fs');

const qaData7 = [
  // CROP SELECTION & DAILY BUSINESS
  {
    id: "qa7_1",
    title: "कौन सी फसल बोएं? रोज़ बिकने वाली और डिमांड वाली फसलें (Crop Selection & Demand)",
    content: "**एरिया और मिट्टी:** अपनी मिट्टी की जांच कराएं और 'Crop Rec' पर क्लिक करके बेस्ट फसल चुनें।\n**रोज़ टूटने/बिकने वाली:** भिंडी, लौकी, खीरा और हरी मिर्च आप रोज़ तोड़कर मंडी में बेच सकते हैं।\n**ज़्यादा डिमांड/जल्दी बिक्री:** धनिया, पालक, मूली और पुदीना की फसल सिर्फ 30-40 दिन में तैयार होती है और हाथों-हाथ बिक जाती है।",
    tags: ["mere area me kaunsi fasal", "is mitti me kya", "sabse zyada demand", "jaldi bik jati", "sabzi roz tod", "kam lagat zyada munafa"]
  },
  
  // FARM MANAGEMENT & DISASTERS
  {
    id: "qa7_2",
    title: "खेत की देखभाल, जानवर से बचाव और स्प्रे के नियम (Farm Management)",
    content: "**जानवर से बचाव:** खेत के चारो तरफ झटका मशीन (Solar Fencing) या बायो-फेंसिंग (करौंदा/बांस) लगाएं।\n**खाद और पानी:** पहले यूरिया/खाद छिड़कें, उसके तुरंत बाद सिंचाई (पानी) दें ताकि खाद मिट्टी में घुल जाए।\n**स्प्रे और बारिश:** स्प्रे के कम से कम 4-5 घंटे तक बारिश नहीं होनी चाहिए। अगर बारिश हो जाए तो दोबारा हल्का स्प्रे करना पड़ेगा (दुकानदार से स्टीकर/Sticker लेकर दवा में मिलाएं)।",
    tags: ["nuksan kam", "fasal kharab hone se bachaye", "jaanwar se bachaye", "dekhbhal roz", "roz kaam", "growth check", "pehle khaad dale ya paani", "spray ke baad barish", "khaad dalne ke baad barish", "dhoop bahut tez", "thand me fasal", "garmi me paudhe jal"]
  },

  // GERMINATION & SEED FAILURE
  {
    id: "qa7_3",
    title: "बीज न उगना, नर्सरी फेल होना और जड़ न पकड़ना (Germination Issues)",
    content: "**बीज न उगना:** बीज उगने में 5 से 15 दिन लगते हैं। अगर नमी ज़्यादा (जलभराव) या मिट्टी बहुत सूखी हो, तो बीज सड़ जाता है। अगर 15 दिन बाद भी न उगे तो दोबारा बोना (Re-sowing) पड़ेगा।\n**नर्सरी फेल:** ज़्यादा पानी या डैम्पिंग ऑफ फंगस से नर्सरी मरती है। पौधा लगाने के बाद मरे तो इसका मतलब जड़ में हवा लग गई या नमी कम थी (शाम को लगाएँ)।",
    tags: ["beej ugne me din", "paudha nikal hi nahi raha", "beej dobara boya", "nursery fail", "paudha mar gaya", "jad pakad nahi rahi", "rang halka pad", "patte murjha", "lambai nahi badh rahi"]
  },

  // PESTS & DISEASES IN DETAIL
  {
    id: "qa7_4",
    title: "विभिन्न कीड़े: सफेद सुंडी, लाल कीड़ा, तना और फल छेदक (Pests Control)",
    content: "**सफेद कीड़े (White Grub):** यह जड़ खाता है। क्लोरपायरीफॉस मिट्टी में मिलाएं।\n**लाल कीड़ा (Red Pumpkin Beetle):** लौकी/कद्दू में लगता है, इमिडाक्लोप्रिड स्प्रे करें।\n**तना छेदक (Stem Borer) व फल छेदक (Fruit Borer):** कोराजन (Chlorantraniliprole) या इमामेक्टिन बेंजोएट (Emamectin) का स्प्रे सबसे बेहतरीन है।",
    tags: ["jad me keede", "safed keede", "lal keede", "patte khane wale", "tana chedne wala", "fruit borer", "stem borer"]
  },
  {
    id: "qa7_5",
    title: "विभिन्न रोग: फंगस, विल्ट, लीफ स्पॉट और वायरस (Diseases Control)",
    content: "**विल्ट/जड़ सड़न (Wilt/Root Rot):** ट्राइकोडर्मा डालें या कॉपर ऑक्सीक्लोराइड से ड्रेन्चिंग करें।\n**लीफ स्पॉट (Leaf Spot):** पत्तों पर धब्बे होने पर मैंकोजेब (Mancozeb) स्प्रे करें।\n**मोज़ेक वायरस (Mosaic Virus):** वायरस का कोई इलाज नहीं है। यह सफेद मक्खी से फैलता है। वायरस वाले पौधे तुरंत उखाड़कर गाड़ दें और इमिडाक्लोप्रिड स्प्रे करें ताकि दूसरों में न फैले।",
    tags: ["root rot", "wilt disease", "leaf spot", "mosaic disease", "virus wali fasal", "fungus baar baar"]
  },

  // PESTICIDE SPRAYING RULES
  {
    id: "qa7_6",
    title: "दवा मिलाने के नियम, मात्रा और ऑर्गेनिक स्प्रे (Pesticide Rules)",
    content: "**दवा मिलाना:** बिना जाने दो अलग-अलग दवाएं (फंगीसाइड और इंसेक्टिसाइड) एक साथ न मिलाएं। घोल फटने (दूध जैसा फटना) का डर रहता है।\n**पानी की मात्रा:** 1 एकड़ में 150-200 लीटर पानी का इस्तेमाल ज़रूर करें (तभी दवा हर पत्ते पर पहुँचेगी)।\n**ऑर्गेनिक:** 5 लीटर गोमूत्र, 2 किलो नीम के पत्ते और 100 ग्राम लहसुन को उबालकर छान लें, यह सबसे बेहतरीन घर का कीटनाशक है।",
    tags: ["spray ka asar", "dawa kitni baar", "do alag alag dawa", "spray paani", "kaunsi company", "sasti acchi dawa", "organic dawa", "neem spray"]
  },

  // DAIRY & POULTRY
  {
    id: "qa7_7",
    title: "गाय-भैंस का चारा, पानी, मुर्गियों की वैक्सीन (Dairy & Poultry Care)",
    content: "**चारा/पानी:** एक दुधारू गाय/भैंस को रोज़ 25-30 किलो हरा चारा, 4-5 किलो सूखा चारा और 40-50 लीटर साफ पानी चाहिए।\n**बकरी/मुर्गी:** बकरी को निमोनिया/पीपीआर जल्दी होता है। मुर्गियों को पैदा होते ही मारेक (Marek) और 7वें दिन रानीखेत (Lasota) की वैक्सीन लगती है।\n**बुखार:** पशु को बुखार हो तो उसे नहलाएं नहीं, पेरासिटामोल दें और डॉक्टर बुलाएं। गाय 9 महीने 9 दिन में बछड़ा देती है।",
    tags: ["gai chara", "bhains paani", "bakri bimari", "murgi vaccine", "pashu bukhar", "gai bachda", "doodh badhane", "hara chara ugaye", "silage din", "pashu wajan"]
  },

  // GOVT SCHEMES & DIGITAL AGRI
  {
    id: "qa7_8",
    title: "PM किसान, सब्सिडी फॉर्म और ऑनलाइन सलाह (Govt Schemes & Apps)",
    content: "**PM किसान और सब्सिडी:** PM किसान की किस्त हर 4 महीने में आती है। ट्रैक्टर/पंप की सब्सिडी के फॉर्म राज्य के कृषि पोर्टल (जैसे UP Agriculture) पर निकलते हैं (CSC सेंटर से भरवाएं)।\n**ऑनलाइन मदद:** इस किसान मित्र AI ऐप से आप कभी भी मुफ्त सलाह ले सकते हैं। मंडी रेट के लिए 'Agmarknet' और मौसम के लिए 'Meghdoot' ऐप डाउनलोड करें।",
    tags: ["pm kisan agli kist", "kcc online", "loan kitna", "fasal bima kab", "subsidy form kab", "tractor subsidy kaise", "solar pump apply", "krishi department", "sarkari nursery", "krishi vigyan kendra training", "mobile photo salah", "ai kheti salah", "mausam mobile", "barish jankari", "mandi rate roz", "best mobile app", "youtube seekhna", "online training"]
  },

  // AGRI-BUSINESS & MODERN FARMING
  {
    id: "qa7_9",
    title: "मशरूम, ड्रैगन फ्रूट, स्ट्रॉबेरी और फार्मिंग बिज़नेस (Modern Agri-Business)",
    content: "**स्ट्रॉबेरी/ड्रैगन फ्रूट:** हाँ! ड्रैगन फ्रूट और स्ट्रॉबेरी अब गाँव में भी आसानी से उगाए जा रहे हैं और ये बहुत महंगे बिकते हैं।\n**पॉलीहाउस:** इसमें शिमला मिर्च (लाल/पीली), खीरा, और चेरी टमाटर उगाएं (प्रॉफिट बहुत है)।\n**घर में बिज़नेस:** आप घर के एक कमरे में भी मशरूम फार्मिंग (Oyster/Button) शुरू कर सकते हैं। मधुमक्खी पालन (Bee keeping) से साल में प्रति बक्सा 3-5 हज़ार की कमाई होती है।",
    tags: ["chhote kisan business", "dairy shuru", "goat farming", "bee keeping kamai", "fish farming paani", "mushroom farming ghar", "polyhouse sabzi", "hydroponic kharcha", "shade net profit", "aloe vera demand", "moringa munafa", "dragon fruit", "strawberry gaon", "saal bhar income", "business kaise banaye"]
  },

  // EXPORT, BRANDING & ADVICE
  {
    id: "qa7_10",
    title: "होटल में बेचना, ब्रांडिंग, एक्सपोर्ट और आज की सलाह (Export & Branding)",
    content: "**सीधा बेचना:** अपनी सब्जियों को साफ पानी से धोकर क्रेट (Crates) में पैक करें और शहर के होटलों से सीधा कॉन्ट्रैक्ट (Contract) करें। अपना ब्रांड बनाने के लिए FSSAI लाइसेंस लें।\n**एक्सपोर्ट:** APEDA रजिस्ट्रेशन ज़रूरी है।\n**आज की सलाह:** खेती में रिकॉर्ड रखना (डायरी बनाना) सीखें। अगले सीज़न के लिए अभी से अपने खेत की मिट्टी की जांच (Soil Test) ज़रूर करवाएं!",
    tags: ["seedha hotel restaurant", "packing acchi", "brand bana kar", "organic certificate", "export kya chahiye", "aaj meri fasal salah", "agle season taiyari"]
  }
];

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

const existingIds = new Set(knowledge.map(k => k.id));
const toAdd = qaData7.filter(q => !existingIds.has(q.id));

const updatedKnowledge = [...knowledge, ...toAdd];
fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(updatedKnowledge, null, 2));
console.log(`Successfully added ${toAdd.length} expert answers for Part 7! Total items: ${updatedKnowledge.length}`);
