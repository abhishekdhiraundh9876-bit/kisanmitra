const fs = require('fs');

const qaData9 = [
  // MARKET & RATES (MANDI)
  {
    id: "qa9_1",
    title: "मंडी भाव, MSP, रजिस्ट्रेशन और फसल बेचना (Market Rates & Sales)",
    content: "**लाइव रेट:** चूँकि मैं ऑफ़लाइन हूँ, आज का मंडी भाव नहीं बता सकता, लेकिन आप 'Agmarknet' या 'e-NAM' ऐप पर रोज़ का रेट देख सकते हैं।\n**स्टोर करें या बेचें:** अगर टमाटर/आलू का रेट गिरा हुआ है, तो उसे कोल्ड स्टोर में रखें (टमाटर का केचप/पेस्ट बना लें)। सरसों और प्याज का रेट अक्सर त्योहारी सीज़न में बढ़ता है।\n**ठगी से बचें:** मंडी में तौल में धोखा हो तो मंडी सचिव (Mandi Secretary) से शिकायत करें। e-NAM पर ऑनलाइन बेचने से कमीशन बचता है और पेमेंट सीधा खाते में आता है।",
    tags: ["aaj gehu ka mandi rate", "aaj dhan kis rate", "makka ka bhav", "sarson kab bechna", "tamatar ka rate", "pyaz ka rate", "aalu abhi bech du", "sabse accha rate", "msp kitna", "sarkari kharid", "bechne ke liye registration", "e-nam par fasal", "online mandi", "trader ko fasal", "seedha company", "payment kitne din", "tol me dhokha", "mandi me commission", "sabzi packing", "transport sasta", "मंडी"]
  },

  // DAIRY, POULTRY & FODDER (पशुपालन और चारा)
  {
    id: "qa9_2",
    title: "दूध बढ़ाना, पशुओं की बीमारियाँ और चारा (Dairy & Animal Feed)",
    content: "**दूध बढ़ाना (देशी तरीका):** गाय/भैंस को गुड़, सरसों का तेल (थोड़ा) और मेथी दाना खिलाएं।\n**बीमारी:** बकरी का पेट खराब (दस्त) हो तो 'नेब्लोन' (Neblon) पाउडर दें। मुर्गी को 7वें दिन रानीखेत का टीका ज़रूर लगवाएं।\n**चारा:** घर पर बरसीम या नेपियर घास उगाएं (45-50 दिन में तैयार)। चारे का खर्च कम करने के लिए 'साइलेज' (Silage) बनाएं, यह 1 साल तक खराब नहीं होता! छोटे स्तर पर डेयरी 2-3 गायों से शुरू करें।",
    tags: ["gai doodh kam", "bhains doodh badhane desi", "bakri ka bachcha", "murga roz bimar", "murgi ande dena band", "pashu tika", "gai bukhar dawa", "bhains khana nahi", "bakri pet kharab", "doctor kab bulana", "chara ghar par", "hara chara din", "silage kharab", "sukha chara store", "chara kharcha", "pashu weight", "dairy kitni gai", "goat farming profit", "poultry kharcha", "fish farming", "चारा"]
  },

  // FINANCE, KCC & GOVT SCHEMES (योजनाएं और बीमा)
  {
    id: "qa9_3",
    title: "PM किसान, KCC, सब्सिडी और फसल बीमा (Govt Finance & Subsidies)",
    content: "**KCC का पैसा:** यह पैसा केवल खाद, बीज, और दवा (खेती के काम) के लिए है। इसका बैलेंस बैंक की ऐप से या पासबुक एंट्री से चेक करें।\n**सब्सिडी डॉक्युमेंट्स:** आधार कार्ड, बैंक पासबुक, फोटो, और खतौनी (ज़मीन का पर्चा)।\n**फसल नुकसान:** बारिश या ओले से नुकसान होने पर 72 घंटे के अंदर 'Crop Insurance' ऐप पर रिपोर्ट करें या बैंक को बताएं, तभी क्लेम मिलेगा।",
    tags: ["pm kisan agli kist", "pm kisan naam", "kcc balance", "kcc paisa", "loan emi", "fasal bima paisa", "nuksan report", "sarkari madad", "subsidy kagaz", "farmer id", "KCC"]
  },

  // ORGANIC & NATURAL FARMING (जैविक और प्राकृतिक खेती)
  {
    id: "qa9_4",
    title: "जीवामृत, बीजामृत, नीमास्त्र और जैविक खेती (Organic Concoctions)",
    content: "**जीवामृत:** 48 से 72 घंटे में तैयार हो जाता है (सिंचाई के पानी के साथ दें)। 'घन जीवामृत' सूखी खाद है, इसे बुवाई के समय डालते हैं।\n**बीजामृत:** बीज को बोने से पहले फंगस से बचाने के लिए इस्तेमाल होता है।\n**नीमास्त्र/अग्निअस्त्र/ब्रह्मास्त्र:** ये घर पर नीम, लहसुन, हरी मिर्च और गोमूत्र उबालकर बनाए गए शक्तिशाली कीटनाशक (Pesticides) हैं जो हर तरह की सूंडी और कीड़े मारते हैं।",
    tags: ["organic kheti pehla kadam", "natural farming chahiye", "zero budget", "jeevamrit din", "beejamrit", "neemastra", "agniastra", "brahmastra spray", "ghan jeevamrit", "organic certification process", "जीवामृत", "जैविक"]
  },

  // ADVANCED, SMART & TECH FARMING
  {
    id: "qa9_5",
    title: "पॉलीहाउस, एरोपोनिक्स, स्मार्ट फार्मिंग और AI का उपयोग (Smart Tech Farming)",
    content: "**पॉलीहाउस/शेड नेट:** इसमें रंगीन शिमला मिर्च और खीरा उगाएं, खर्चा 15-20 लाख आता है (सरकार आधी सब्सिडी देती है)।\n**स्मार्ट फार्मिंग (एरोपोनिक्स/सेंसर):** एरोपोनिक्स में जड़ें हवा में लटकती हैं और पानी का स्प्रे होता है (जैसे आलू का बीज बनाने में)। सेंसर (Sensors) मिट्टी की नमी नापकर अपने आप ड्रिप से पानी चालू कर देते हैं। हाँ, बड़े खेतों में ड्रोन से बीज भी बोया जा सकता है! AI (जैसे मैं) आपको बिना किसी डॉक्टर के तुरंत सही सलाह दे सकता है।",
    tags: ["polyhouse kharcha", "shade net house", "hydroponic ghar", "aeroponic farming", "vertical farming", "smart farming", "ai kheti madad", "drone beej", "sensor sinchai", "mobile khet monitor", "एरोपोनिक्स", "स्मार्ट फार्मिंग"]
  },

  // FARM ECONOMICS, RECORD KEEPING & NICHE BIZ
  {
    id: "qa9_6",
    title: "खेती का हिसाब, मुनाफा, एलोवेरा और स्ट्रॉबेरी (Farm Economics & Niche Biz)",
    content: "**हिसाब रखना:** मोबाइल में 'Kisan Khata' जैसी ऐप इस्तेमाल करें। खेती में सबसे ज़्यादा खर्चा यूरिया/DAP और मज़दूरी (लेबर) पर होता है।\n**स्ट्रॉबेरी (बिहार में?):** बिल्कुल! अब नए बीजों (Winter Dawn) से यूपी-बिहार में भी स्ट्रॉबेरी हो रही है।\n**एलोवेरा/तुलसी (Medicinal):** पतंजलि, डाबर जैसी कंपनियां कॉन्ट्रैक्ट फार्मिंग के ज़रिए इन्हें खरीदती हैं। ड्रैगन फ्रूट में एक बार 4-5 लाख का खर्चा आता है, फिर 25 साल तक मुनाफा देता है।",
    tags: ["kheti hisab mobile", "roz kharcha", "profit loss", "sabse zyada kharcha", "kam paise kheti", "naye kisan seekhna", "chhoti zameen lakhon", "kheti business", "mushroom shuru", "bee keeping munafa", "medicinal plants demand", "tulsi kheti", "aloe vera buyer", "moringa demand", "dragon fruit kharcha", "strawberry bihar", "haldi processing", "adrak store", "lahsun rate", "pyaz lambe samay", "मुनाफा", "हिसाब"]
  },

  // EXPERT ADVICE & ACTION PLANS
  {
    id: "qa9_7",
    title: "आज का प्लान, रिस्क फ्री खेती और मेरी व्यक्तिगत सलाह (AI's Expert Action Plan)",
    content: "**रोज़ इनकम:** डेरी (दूध), मुर्गी पालन, या सब्ज़ियाँ (धनिया/पालक) से रोज़ इनकम आती है।\n**कम बजट/कम रिस्क:** चना, सरसों या बाजरा उगाएं।\n**आज का एक्शन प्लान:** आज खेत में सबसे पहले नमी और कीड़े (पत्तों के पीछे) चेक करें। अगर मौसम साफ है, तो फंगीसाइड का एक हल्का प्रिवेंटिव (बचाव) स्प्रे कर दें। खेती को जुआ न समझें, हिसाब-किताब (Record Keeping) से इसे बिज़नेस बनाएं!",
    tags: ["aaj fasal me", "is hafte plan", "agle mahine taiyari", "zyada demand sabzi", "risk sabse kam", "roz income", "saal bhar paisa", "kam budget ugau", "sabse accha plan", "aaj kya salah doge", "प्लान", "सलाह"]
  }
];

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

const existingIds = new Set(knowledge.map(k => k.id));
const toAdd = qaData9.filter(q => !existingIds.has(q.id));

const updatedKnowledge = [...knowledge, ...toAdd];
fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(updatedKnowledge, null, 2));
console.log(`Successfully added ${toAdd.length} expert answers for Part 9! Total items: ${updatedKnowledge.length}`);
