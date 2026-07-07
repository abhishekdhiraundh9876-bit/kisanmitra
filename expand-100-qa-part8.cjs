const fs = require('fs');

const qaData8 = [
  // SOIL TYPES & TESTING
  {
    id: "qa8_1",
    title: "मिट्टी का प्रकार, केंचुए बढ़ाना और पथरीली/रेतीली ज़मीन की खेती (Soil & Fertility)",
    content: "**मिट्टी का प्रकार:** अपनी मिट्टी की जांच KVK (कृषि विज्ञान केंद्र) से करवाएं।\n**रेतीली (Balu) ज़मीन:** मूंगफली, बाजरा, तरबूज और ग्वार सबसे अच्छे होते हैं।\n**पथरीली ज़मीन:** इसमें फलदार पेड़ (जैसे आंवला, बेर, नींबू) और सीताफल (Custard Apple) लगाएं।\n**केंचुए (Earthworm) बढ़ाना:** खेत में यूरिया/DAP डालना कम करें और जीवामृत (Jeevamrit) या वर्मीकम्पोस्ट डालें, केंचुए अपने आप बढ़ जाएंगे।",
    tags: ["mitti kis type ki", "mitti quality check", "organic carbon badhaye", "mitti me kechue", "mitti upjaau", "pathrili zameen", "balu wali zameen", "chipchipi mitti", "pani rukta hai", "pani tikta hi nahi", "मिट्टी"]
  },

  // CROP TIMING, SEASONS & BEGINNERS
  {
    id: "qa8_2",
    title: "खेती का सही समय, नर्सरी और नए किसानों के लिए सलाह (Crop Timings & Beginners)",
    content: "**नया किसान (Beginner):** अगर पहली बार खेती कर रहे हैं तो कम रिस्क वाली फसल (चना, सरसों) या आसानी से बिकने वाली हरी सब्ज़ियाँ (पालक, धनिया) उगाएं।\n**सही समय:** 'जल्दी बोने' (अगेती) से अक्सर रेट अच्छा मिलता है। 'देर से बोने' (पछेती) पर मौसम की मार और बीमारियों का रिस्क बढ़ता है।\n**नर्सरी:** टमाटर/मिर्च की नर्सरी 25-30 दिन में ट्रांसप्लांट (खेत में लगाने) के लिए तैयार हो जाती है।",
    tags: ["abhi beej boya", "der se boya", "jaldi boya", "nursery din", "paudha transplant", "khet tayyar", "pehli baar kheti", "chhote kisan best", "1 bigha munafa", "2 acre kheti", "sirf sabzi", "sirf anaj", "crop rotation chart", "saal bhar calendar", "mahine ke hisab se", "नर्सरी"]
  },

  // FERTILIZER MANAGEMENT (यूरिया, DAP, जिंक)
  {
    id: "qa8_3",
    title: "खाद की मात्रा, यूरिया ज़्यादा होना और पोषक तत्व (Fertilizers & Nutrients)",
    content: "**यूरिया ज़्यादा हो गया:** फसल ज़रूरत से ज़्यादा हरी और कमज़ोर हो जाएगी, कीड़े ज़्यादा लगेंगे। पानी लगा दें।\n**DAP कम है:** तो NPK (12:32:16) का इस्तेमाल करें।\n**माइक्रोन्यूट्रिएंट:** फसल 30-40 दिन की होने पर ज़िंक, सल्फर और मैग्नीशियम का स्प्रे करें। ज़िंक को कभी DAP के साथ मिलाकर न डालें।",
    tags: ["khaad matra", "urea zyada", "dap kam", "potash kab", "micronutrient kab", "zinc kitna", "sulphur kab", "calcium kami", "magnesium spray", "organic khaad kitni", "यूरिया"]
  },

  // SPRAYING RULES & DRONE
  {
    id: "qa8_4",
    title: "दवा छिड़कने के नियम, हवा, बारिश और सुरक्षा (Spraying Rules & Safety)",
    content: "**हवा/धूप:** तेज़ हवा में स्प्रे न करें (दवा उड़ जाएगी)। तेज़ धूप में दवा पत्ते जला देगी, इसलिए हमेशा शाम 4 बजे के बाद स्प्रे करें।\n**मात्रा:** ज़्यादा दवा डालने से पौधे जल जाते हैं और कम डालने से कीड़े नहीं मरते। हमेशा 1.5 से 2 ml/लीटर पानी का हिसाब रखें।\n**सुरक्षा:** स्प्रे करते समय मास्क और दस्ताने (Gloves) ज़रूर पहनें।",
    tags: ["hawa chal rahi spray", "spray barish", "spray dhoop", "spray subah shaam", "drone spray machine", "spray kharcha", "tanki me dawa", "zyada dawa", "kam dawa", "spray safety", "दवा छिड़काव"]
  },

  // TARGETED PESTS & DISEASES (रोग और कीड़े)
  {
    id: "qa8_5",
    title: "फसलों की बीमारियाँ: रस चूसक, फंगस और वायरस (Targeted Diseases)",
    content: "**गेहूं/धान (Rust/Blast):** टेबुकोनाज़ोल या प्रोपीकोनाज़ोल का स्प्रे करें।\n**टमाटर (Leaf Curl) और भिंडी (Yellow Virus):** ये दोनों सफेद मक्खी (Whitefly) से फैलते हैं। इमिडाक्लोप्रिड या थियामेथोक्साम स्प्रे करें।\n**बैंगन (Shoot Borer) व गोभी के कीड़े:** कोराजन (Chlorantraniliprole) या इमामेक्टिन (Emamectin) का इस्तेमाल करें।\n**प्याज/लहसुन (फंगस/पर्पल ब्लोच):** मैंकोजेब (Mancozeb) डालें।",
    tags: ["gehu rust", "dhan blast", "tamatar leaf curl", "mirch thrips", "pyaz purple blotch", "lahsun fungus", "gobhi keede", "bhindi yellow virus", "baingan shoot borer", "aalu blight", "रोग"]
  },

  // ANIMAL HEALTH & FEEDING
  {
    id: "qa8_6",
    title: "पशु स्वास्थ्य: गाय-भैंस की बीमारी और चारा (Dairy Health & Feed)",
    content: "**बीमारी:** भैंस का पेट फूलने (Tympany) पर उसे 'टिम्पोल' दवा या सरसों का तेल पिलाएं। बछड़े को बुखार या दस्त हो तो पशु डॉक्टर को बुलाएं।\n**चारा:** पशु को रोज़ाना मिनरल मिक्सचर (Mineral Mixture) 50 ग्राम ज़रूर दें। हरा चारा फूल आने से ठीक पहले काटें (उस समय इसमें प्रोटीन सबसे ज़्यादा होता है)।",
    tags: ["gai khansi", "bhains pet phool", "bakri khana nahi", "murga sust", "ande kam", "bachde bukhar", "doctor kab", "mineral mixture kitna", "hara chara kab", "sukha chara store", "पशु"]
  },

  // GOVT SCHEMES & LOAN REJECTION
  {
    id: "qa8_7",
    title: "सरकारी योजना, e-KYC, KCC और लोन रिजेक्ट (Govt Schemes & KCC)",
    content: "**PM किसान e-KYC:** यह CSC सेंटर या PM-Kisan ऐप से मोबाइल से किया जा सकता है।\n**लोन/बीमा रिजेक्ट:** अगर KCC या बीमा रिजेक्ट हो गया है, तो बैंक मैनेजर या ब्लॉक के कृषि अधिकारी (Agriculture Officer) से मिलकर ज़मीन के नए कागज़ात (खतौनी) जमा करें।",
    tags: ["pm kisan ruk gaya", "e-kyc", "kcc status", "loan reject", "fasal bima reject", "subsidy paisa kab", "krishi office", "krishi officer", "sarkari training", "fpo", "सब्सिडी"]
  },

  // BRANDING, SOCIAL MEDIA & COLD STORAGE
  {
    id: "qa8_8",
    title: "फार्मिंग ब्रांडिंग, एक्सपोर्ट, व्हाट्सएप और ऑनलाइन बिक्री (Farming Brand & Sales)",
    content: "**ब्रांडिंग और सोशल मीडिया:** आज के समय में WhatsApp और Facebook/YouTube पर अपनी फसल के वीडियो डालकर आप सीधे शहर के ग्राहकों से जुड़ सकते हैं (Direct to Consumer)।\n**पैकिंग/एक्सपोर्ट:** ताज़ी सब्जियों को कोल्ड स्टोरेज (Cold Storage) में रखें और जालीदार क्रेट (Crates) में अच्छे से पैक करके एक्सपोर्ट करें या सीधे कंपनियों को बेचें।",
    tags: ["organic certificate", "export quality", "sabzi fresh", "packing kis tarah", "cold storage kharcha", "seedha company", "online customer", "whatsapp fasal", "social media", "farming brand", "ब्रांडिंग"]
  },

  // FUTURE FARMING & BUSINESS
  {
    id: "qa8_9",
    title: "मशरूम, डेयरी, पॉलीहाउस और भविष्य की खेती (Future Agri-Business)",
    content: "**भविष्य की खेती:** अगले 5 सालों में औषधीय पौधों (Medicinal plants), ऑर्गेनिक सब्जियों, और पॉलीहाउस/हाइड्रोपोनिक्स की सबसे ज़्यादा डिमांड होगी।\n**खर्चा:** डेयरी फार्म के लिए 5-10 लाख और बकरी पालन के लिए 1-2 लाख चाहिए। सरकार पॉलीहाउस पर 50% सब्सिडी देती है।",
    tags: ["mushroom profit", "fish kheti ek sath", "bee keeping shuru", "goat farming bakri", "dairy farm kharcha", "polyhouse subsidy", "hydroponic gaon", "agle 5 saal kheti", "पॉलीहाउस", "मशरूम"]
  },

  // AI'S EXPERT ADVICE
  {
    id: "qa8_10",
    title: "आज का सबसे ज़रूरी काम और मेरी व्यक्तिगत सलाह (AI's Expert Opinion)",
    content: "**अगर मैं आपकी जगह होता:** तो मैं एक ही फसल पर निर्भर रहने के बजाय 3 हिस्सों में खेती करता (Mixed Farming)। एक हिस्से में अनाज (गेहूं/धान), दूसरे में नकदी फसल (Cash crop - सब्ज़ियाँ), और तीसरे में फलदार पेड़। इससे रिस्क ज़ीरो हो जाता है और साल भर पैसा आता रहता है!\n**आज का सबसे ज़रूरी काम:** खेत में नमी चेक करें, और अगर कोई कीड़ा दिखे तो तुरंत स्प्रे की तैयारी करें।",
    tags: ["aaj zaruri kaam", "meri jagah hote to", "sabse zaruri salah", "विशेषज्ञ सलाह"]
  }
];

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

const existingIds = new Set(knowledge.map(k => k.id));
const toAdd = qaData8.filter(q => !existingIds.has(q.id));

const updatedKnowledge = [...knowledge, ...toAdd];
fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(updatedKnowledge, null, 2));
console.log(`Successfully added ${toAdd.length} expert answers for Part 8! Total items: ${updatedKnowledge.length}`);
