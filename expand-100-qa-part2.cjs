const fs = require('fs');

const qaData2 = [
  // CROP SPECIFIC: Wheat, Rice, Maize, Mustard, Pulses
  {
    id: "qa2_1",
    title: "गेहूं में दूसरा पानी कब दें? (Gehu me dusra pani)",
    content: "गेहूं में दूसरा पानी बुवाई के 40-45 दिन बाद (कल्ले फूटने के समय - Tillering stage) देना चाहिए। इस समय हल्की सिंचाई करें और यूरिया का दूसरा छिड़काव करें।",
    tags: ["gehu me dusra pani", "wheat irrigation", "गेहूं पानी"]
  },
  {
    id: "qa2_2",
    title: "धान में फूल आ गया है, क्या करें? (Dhan me phool)",
    content: "धान में जब बालियां/फूल आ जाएं, तो खेत में नमी (2-3 इंच पानी) बनाए रखना बहुत ज़रूरी है। इस समय कोई भी खरपतवार नाशक (Weedicide) या तेज़ दवा न छिड़कें, वरना फूल झड़ सकते हैं।",
    tags: ["dhan me phool", "rice flowering", "धान फूल"]
  },
  {
    id: "qa2_3",
    title: "मक्का में दाना नहीं भर रहा / सरसों के फूल गिर रहे हैं",
    content: "**मक्का:** दाना न भरने का कारण जिंक या पोटाश की कमी, या परागण (Pollination) के समय सूखा होना है। पोटाश का स्प्रे करें।\n**सरसों:** फूल गिरने का कारण माहू (Aphid) कीड़ा या पाला (Frost) हो सकता है। इमिडाक्लोप्रिड का स्प्रे करें।",
    tags: ["makka me dana kyu nahi bhar raha", "sarson me phool gir rahe hain", "मक्का", "सरसों"]
  },
  {
    id: "qa2_4",
    title: "चना में कीड़ा, अरहर की ग्रोथ, मूंग/मसूर की जानकारी (Pulses)",
    content: "**चना:** सुंडी (कीड़ा) के लिए इमामेक्टिन बेंजोएट का स्प्रे करें।\n**अरहर:** ग्रोथ रुकने पर यूरिया 2% + जिंक का स्प्रे करें।\n**मूंग:** मार्च (जायद) या जुलाई (खरीफ) में बोई जाती है।\n**मसूर:** फसल जब 80% पीली पड़ जाए तब काट लें।",
    tags: ["chana me keeda lag gaya hai", "arhar ki growth ruk gayi hai", "moong kab boya jata hai", "masoor kab kaati jati hai", "चना", "अरहर", "मूंग", "मसूर"]
  },
  {
    id: "qa2_5",
    title: "तिल, मूंगफली और गन्ना की जानकारी",
    content: "**तिल (Sesame):** जून-जुलाई में बोएं, जलभराव से बचाएं।\n**मूंगफली:** जब पत्ते पीले पड़ने लगें और फली के अंदर का दाना गुलाबी हो जाए (लगभग 100-120 दिन), तब निकाल लें।\n**गन्ना:** खाद बुवाई के समय और फिर मिट्टी चढ़ाते समय (बारिश से पहले) देनी चाहिए।",
    tags: ["til ki kheti", "mungfali kab nikalni chahiye", "ganna me khaad", "तिल", "मूंगफली", "गन्ना"]
  },

  // FRUITS (Phal)
  {
    id: "qa2_6",
    title: "केला, पपीता, आम, लीची, कटहल, नींबू, अमरुद (Fruits Care)",
    content: "**केला:** इसे बहुत पानी चाहिए, गर्मियों में हर 4-5 दिन में पानी दें।\n**पपीता:** फूल/फल न आने का कारण नर-मादा पौधे का अनुपात या बोरॉन की कमी हो सकती है।\n**आम:** मंजरी (बौर) गिरने से रोकने के लिए फूल खिलने से पहले प्लानोफिक्स (Planofix) का स्प्रे करें।\n**लीची:** कीड़े (Borer) के लिए नीम तेल या डाइमेथोएट (Dimethoate) का स्प्रे करें।\n**कटहल:** फल कम आ रहे हैं तो जड़ के पास मिट्टी गुड़ाई करके सड़ी गोबर की खाद और पोटाश डालें।\n**नींबू:** पत्ते पीले होना जिंक या आयरन की कमी है, माइक्रोन्यूट्रिएंट स्प्रे करें।\n**अमरुद:** दाग (Fruit fly/फंगस) से बचने के लिए फलों पर पॉलिथीन बैगिंग करें या कॉपर फंगीसाइड स्प्रे करें।",
    tags: ["kele me pani", "papita me phal", "aam me manjari", "litchi me keeda", "kathal me phal", "nimbu ke patte peele", "amrud me daag", "आम", "पपीता", "नींबू", "अमरुद"]
  },

  // VEGETABLES (Sabzi)
  {
    id: "qa2_7",
    title: "धनिया, पालक, मेथी (Leafy Veggies)",
    content: "**धनिया:** बीज को हल्का रगड़कर (दो हिस्से करके) अक्टूबर-नवंबर में बोएं।\n**पालक:** बुवाई के 30-35 दिन में कटाई के लिए तैयार हो जाता है।\n**मेथी:** इसे भुरभुरी मिट्टी में अक्टूबर-नवंबर में बोएं, पानी कम दें।",
    tags: ["dhaniya kab boya jata hai", "palak kitne din me", "methi ki kheti", "धनिया", "पालक", "मेथी"]
  },
  {
    id: "qa2_8",
    title: "लौकी, कद्दू, करेला, भिंडी, मिर्च, टमाटर की समस्याएं",
    content: "**लौकी (Lauki):** फल नहीं बन रहा (Flower drop) मतलब मादा फूल कम हैं। इथरेल (Ethrel) का स्प्रे करें।\n**कद्दू (Kaddu):** सफेद रोग (Powdery Mildew) के लिए सल्फर (Sulfur) स्प्रे करें।\n**करेला (Karela):** कड़वापन पानी की कमी या ज़्यादा गर्मी से बढ़ता है।\n**भिंडी (Bhindi):** चिपचिपा रोग (Whitefly/YVMV) के लिए इमिडाक्लोप्रिड स्प्रे करें।\n**मिर्च (Mirch):** फूल गिरने पर प्लानोफिक्स स्प्रे करें।\n**टमाटर (Tamatar):** फटने का कारण बोरॉन (Boron) की कमी या सिंचाई में उतार-चढ़ाव है।",
    tags: ["lauki me phool", "kaddu me safed rog", "karela bahut kadwa", "bhindi me chipchipa rog", "mirch ke phool gir rahe", "tamatar phat kyu raha", "सब्जियां"]
  },
  {
    id: "qa2_9",
    title: "गोभी, गाजर, मूली, हल्दी, अदरक, प्याज, लहसुन की समस्याएं",
    content: "**फूलगोभी:** फूल न बनने (Buttoning) का कारण पुरानी नर्सरी या नाइट्रोजन की कमी है।\n**बंदगोभी:** फटने/खुलने का कारण पानी की अनियमितता है।\n**गाजर/मूली:** टेढ़ी होने या फटने का कारण सख्त मिट्टी या ज़्यादा खाद है। गहरी जुताई करें।\n**हल्दी/अदरक:** हल्दी के पत्ते सूखने पर (8-9 महीने में) खोद लें। अदरक सड़ने का कारण जलभराव (Rhizome rot) है, ट्राइकोडर्मा डालें।\n**प्याज/लहसुन:** गलने का कारण फंगस या नमी है। लहसुन छोटा रहने का कारण पोटाश/सल्फर की कमी है।",
    tags: ["phool gobhi", "band gobhi khul", "gajar tedhi", "mooli phat", "haldi kab khodni", "adrak sad kyu", "pyaz gal kyu", "lahsun chhota"]
  },

  // WILD ANIMALS & PESTS
  {
    id: "qa2_10",
    title: "चूहे, नीलगाय, बंदर, जंगली सुअर और चिड़िया से फसल बचाव",
    content: "**चूहे:** जिंक फॉस्फाइड (Zinc Phosphide) की गोलियां बिल में रखें।\n**नीलगाय/सुअर:** खेत के किनारे कंटीले तार (Barbed wire) या झटका मशीन (Solar Fencing) लगाएं। देसी जुगाड़: फिनाइल/गोमूत्र/नीम तेल का तेज़ गंध वाला स्प्रे करें।\n**बंदर/चिड़िया:** चमकीले रिबन (Reflective tapes), काक भगोड़ा (Scarecrow) या ध्वनि यंत्र (Sound cannons) का इस्तेमाल करें।",
    tags: ["chuhe", "neelgai", "bandar", "jangli suar", "chidiya", "नीलगाय", "बंदर", "चूहे", "सुअर"]
  },
  {
    id: "qa2_11",
    title: "दीमक, सफेद मक्खी, माहू, सुंडी और पत्ता लपेट (Insects)",
    content: "**दीमक (Termites):** क्लोरपायरीफॉस (Chlorpyrifos) मिट्टी में मिलाएं।\n**सफेद मक्खी (Whitefly) / माहू (Aphid):** इमिडाक्लोप्रिड या थियामेथोक्साम स्प्रे करें।\n**सुंडी (Caterpillar) / पत्ता लपेट (Leaf Folder):** कोराजन (Chlorantraniliprole) या कार्टैप (Cartap Hydrochloride) का इस्तेमाल करें।",
    tags: ["dimak lag gayi", "safed makhi", "mahu keeda", "sundi lag gayi", "patta lapet", "कीड़े"]
  },
  {
    id: "qa2_12",
    title: "झुलसा, फफूंद, काले दाग, जड़ सड़न, पौधा टूटना (Diseases)",
    content: "**झुलसा / काले दाग (Blight/Spots):** मैंकोजेब (Mancozeb) या कॉपर ऑक्सीक्लोराइड का स्प्रे करें।\n**जड़ सड़न (Root Rot) / फफूंद:** ट्राइकोडर्मा (Trichoderma) को गोबर की खाद में मिलाकर खेत में डालें या बाविस्टिन से ड्रेन्चिंग करें। पौधा टूटना हवा या तना छेदक के कारण होता है।",
    tags: ["jhulsa rog", "faphund lag gayi", "kale daag", "jad sad rahi", "paudha toot raha", "रोग", "फफूंद"]
  },

  // HARVESTING, MACHINERY & STUBBLE
  {
    id: "qa2_13",
    title: "कटाई का समय और मशीनें (Harvesting)",
    content: "गेहूं और धान तब काटें जब दाने में नमी 20% से कम हो जाए और बालियां सुनहरी हो जाएं।\nकटाई मशीन (Combine harvester) और थ्रेशर (Thresher) किराये पर अपने नज़दीकी CHC (Custom Hiring Center) से बुक कर सकते हैं।",
    tags: ["gehu ki katai", "dhan ki katai", "katai machine", "combine harvester", "thresher"]
  },
  {
    id: "qa2_14",
    title: "दाना गीला होना, फसल सुखाना और पराली (Moisture & Stubble)",
    content: "**गीला दाना:** तिरपाल पर पतली परत में धूप में सुखाएं।\n**पराली (Stubble):** पराली जलाना मिट्टी के लिए बहुत नुकसानदायक है (मित्र कीट मर जाते हैं)। पराली को रोटावेटर/हैप्पी सीडर से मिट्टी में मिला दें (यह खाद बन जाएगी) या बायोगैस/गत्ता फैक्ट्री में बेच दें। भूसे का उपयोग पशुओं के चारे के लिए करें।",
    tags: ["dana geela", "fasal ko jaldi sukhaye", "bhusa", "parali jalana", "parali ka use", "पराली"]
  },

  // WEEDING & IRRIGATION TECHNIQUES
  {
    id: "qa2_15",
    title: "घास (खरपतवार), निराई-गुड़ाई और सिंचाई (Weeding & Irrigation)",
    content: "**घास:** चौड़ी पत्ती के लिए 2,4-D और संकरी पत्ती के लिए पेंडीमेथालिन (Pendimethalin) (बुवाई के 3 दिन के अंदर) डालें।\n**निराई-गुड़ाई (Hoeing):** फसल में 2 बार (20 और 40 दिन पर) गुड़ाई करें, इससे जड़ों को हवा मिलती है।\n**सिंचाई (Irrigation):** टपक सिंचाई (Drip) और फव्वारा (Sprinkler) पानी बचाने के लिए बेहतरीन हैं। तालाब/पोखर का पानी सिंचाई और मछली पालन दोनों के लिए बहुत अच्छा है।",
    tags: ["ghaas", "ghaas ki dawa", "nindai", "gudai", "khet ki med", "sinchai", "tapak sinchai", "sprinkler", "talab", "pokhar", "सिंचाई", "घास"]
  },

  // ALLIED AGRICULTURE (मछली, मधुमक्खी, पशुपालन)
  {
    id: "qa2_16",
    title: "मछली पालन, मधुमक्खी, मुर्गी और बकरी पालन (Allied Agri)",
    content: "खेती के साथ ये बिज़नेस बहुत मुनाफ़े वाले हैं:\n**मछली पालन:** खेत में आधा बीघा का तालाब बनाकर रोहू-कत्ला पालें।\n**मधुमक्खी पालन:** सरसों और सूरजमुखी के खेतों में बक्से लगाकर शुरू करें।\n**मुर्गी/बकरी पालन:** कम खर्च (50 हज़ार - 1 लाख) में शुरू किया जा सकता है, सरकार इसपर सब्सिडी भी देती है।",
    tags: ["machhli palan", "madhumakhi palan", "murgi palan", "bakri palan", "मछली", "मुर्गी", "बकरी", "मधुमक्खी"]
  },
  {
    id: "qa2_17",
    title: "डेयरी फार्मिंग, देसी गाय vs जर्सी, और हरा चारा (Dairy & Fodder)",
    content: "**डेयरी:** जर्सी या HF गाय दूध ज़्यादा देती हैं, लेकिन देसी गाय (गिर, साहीवाल) का दूध ज़्यादा महंगा बिकता है और वे कम बीमार पड़ती हैं।\nभैंस में 'मुर्रा' (Murrah) नस्ल सबसे अच्छी है।\n**हरा चारा:** बरसीम (सर्दियों में), ज्वार/नेपियर घास (गर्मियों में) बोएं। फूल आने से ठीक पहले चारा काटना सबसे पौष्टिक होता है।",
    tags: ["dairy shuru", "desi gai", "jersey", "bhains ki nasl", "bachde ko mota", "hari chara", "chara kab kaatna", "डेयरी", "चारा"]
  },

  // ADVICE & PROFITABLE FARMING
  {
    id: "qa2_18",
    title: "कृषि अधिकारी, मोबाइल ऐप और YouTube से सलाह (Advisory)",
    content: "फ्री सलाह के लिए 'Kisan Call Center' (1800-180-1551) पर कॉल करें या ज़िले के कृषि अधिकारी से मिलें। आप किसान सुविधा (Kisan Suvidha) ऐप और YouTube से भी बहुत कुछ सीख सकते हैं, लेकिन अपनी मिट्टी के हिसाब से ही तरीके अपनाएं।",
    tags: ["krishi adhikari", "free me kheti ki salah", "mobile se kheti", "kisan app", "youtube", "सलाह"]
  },
  {
    id: "qa2_19",
    title: "ज़्यादा मुनाफे वाली और कम पानी/कम खर्च वाली खेती (Profitable Farming)",
    content: "**कम पानी/खर्च:** सरसों, चना, बाजरा और ग्वार।\n**जल्दी पैसा (Cash crops):** धनिया, मूली, पालक, और गेंदा फूल।\n**साल भर की फसल:** गन्ना, केला, पपीता।\n**सबसे ज़्यादा मुनाफा:** पॉलीहाउस फार्मिंग, मशरूम, या औषधीय पौधे (एलोवेरा, अश्वगंधा) उगाएं।",
    tags: ["munafa", "kam pani fasal", "kam kharch kheti", "jaldi paisa", "ek bigha", "do bigha zameen", "saal bhar fasal", "मुनाफा", "कम पानी"]
  },
  {
    id: "qa2_20",
    title: "मिक्सड फार्मिंग, इंटरक्रॉपिंग और फसल चक्र (Mixed & Intercropping)",
    content: "**इंटरक्रॉपिंग:** एक साथ 2 फसलें उगाना (जैसे गन्ने के साथ चना/प्याज), इससे जगह का सही इस्तेमाल होता है।\n**फसल चक्र (Crop Rotation):** हर साल फसल बदलकर बोएं (जैसे गेहूं के बाद दालें)। दालें मिट्टी में नाइट्रोजन बढ़ाती हैं और ज़मीन की ताकत वापस लाती हैं।",
    tags: ["mixed farming", "intercropping", "fasal badal", "फसल चक्र"]
  },
  {
    id: "qa2_21",
    title: "इस महीने/हफ्ते खेत में क्या करें? (Current Season Action Plan)",
    content: "चूँकि मौसम और महीना बदलता रहता है, सबसे अच्छा तरीका है: 1. सबसे पहले खेत की नमी और खरपतवार चेक करें। 2. अगर मौसम खराब होने की चेतावनी है, तो सिंचाई या कटाई रोक दें। 3. फसल को नुकसान से बचाने के लिए 'Crop Rec' या नज़दीकी कृषि विज्ञान केंद्र की ताज़ा सलाह लें।",
    tags: ["agle mahine", "is hafte", "aaj khet", "nuksan se bachaye", "is season", "इस महीने"]
  }
];

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

const existingIds = new Set(knowledge.map(k => k.id));
const toAdd = qaData2.filter(q => !existingIds.has(q.id));

const updatedKnowledge = [...knowledge, ...toAdd];
fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(updatedKnowledge, null, 2));
console.log(`Successfully added ${toAdd.length} expert answers for Part 2! Total items: ${updatedKnowledge.length}`);
