const fs = require('fs');

const govtSchemesData = [
  {
    id: "scheme_pm_kisan",
    title: "PM-KISAN (प्रधानमंत्री किसान सम्मान निधि योजना)",
    content: "**पात्रता (Eligibility):** भारत का कोई भी किसान जिसके नाम पर खेती की ज़मीन है।\n**फायदे:** सरकार हर साल 6,000 रुपये सीधे बैंक खाते में 3 किश्तों (2000 रुपये) में देती है।\n**ज़रूरी कागज़:** आधार कार्ड, बैंक पासबुक और ज़मीन की खतौनी (Land Records)।\n**कैसे अप्लाई करें:** 'pmkisan.gov.in' वेबसाइट पर जाएं या नज़दीकी CSC सेंटर (जन सुविधा केंद्र) से रजिस्ट्रेशन करवाएं।",
    tags: ["pm kisan", "kisan samman nidhi", "6000", "pm-kisan", "sarkari yojana", "subsidy", "kist"]
  },
  {
    id: "scheme_pmfby",
    title: "PMFBY (प्रधानमंत्री फसल बीमा योजना)",
    content: "**पात्रता (Eligibility):** सभी किसान जो अपनी फसल का बीमा करवाना चाहते हैं। (लोन लेने वाले किसानों के लिए प्रीमियम कटता है)।\n**फायदे:** बाढ़, सूखा, ओले या प्राकृतिक आपदा से फसल खराब होने पर मुआवज़ा (Claim) मिलता है।\n**ज़रूरी कागज़:** आधार कार्ड, खतौनी, बुवाई का प्रमाण पत्र (Sowing Certificate)।\n**कैसे अप्लाई करें:** बुवाई के 10-15 दिन के अंदर 'pmfby.gov.in' पोर्टल, बैंक शाखा, या 'Crop Insurance App' के ज़रिए बीमा करवाएं। नुकसान होने पर 72 घंटे में शिकायत दर्ज करें।",
    tags: ["pmfby", "fasal bima", "crop insurance", "bima yojana", "fasal nuksan", "muavza", "claim"]
  },
  {
    id: "scheme_kcc",
    title: "KCC (किसान क्रेडिट कार्ड योजना)",
    content: "**पात्रता (Eligibility):** सभी किसान, पशुपालक (Dairy) और मछली पालक।\n**फायदे:** खाद, बीज और दवा खरीदने के लिए बहुत कम ब्याज दर (4% सलाना, अगर समय पर चुकाएं) पर 3 लाख तक का लोन मिलता है।\n**ज़रूरी कागज़:** खतौनी, आधार कार्ड, पैन कार्ड और 2 फोटो।\n**कैसे अप्लाई करें:** अपनी बैंक शाखा में जाकर KCC का फॉर्म भरें।",
    tags: ["kcc", "kisan credit card", "agri loan", "kheti loan", "kcc limit", "sarkari loan"]
  },
  {
    id: "scheme_pm_kusum",
    title: "PM KUSUM (प्रधानमंत्री कुसुम योजना - सोलर पंप)",
    content: "**पात्रता (Eligibility):** ऐसे किसान जो डीज़ल पंप हटाकर सोलर पंप लगाना चाहते हैं।\n**फायदे:** सोलर पंप खरीदने पर सरकार से 60% तक की भारी सब्सिडी (छूट) मिलती है। बिजली बिल से छुटकारा मिलता है और बची हुई बिजली सरकार को बेच भी सकते हैं।\n**ज़रूरी कागज़:** आधार कार्ड, खतौनी और बैंक डिटेल।\n**कैसे अप्लाई करें:** अपने राज्य के कृषि विभाग या ऊर्जा विभाग की वेबसाइट (जैसे UP NEDA) पर ऑनलाइन रजिस्ट्रेशन करें।",
    tags: ["pm kusum", "solar pump", "solar panel", "sinchai subsidy", "bijli bachat"]
  },
  {
    id: "scheme_smam",
    title: "SMAM (कृषि यंत्र अनुदान योजना - Tractor & Machinery Subsidy)",
    content: "**पात्रता (Eligibility):** भारत के सभी किसान।\n**फायदे:** ट्रैक्टर, रोटावेटर, कल्टीवेटर या कोई भी बड़ी कृषि मशीन खरीदने पर 40% से 50% (और SC/ST/महिलाओं को 60% तक) की सब्सिडी मिलती है।\n**ज़रूरी कागज़:** आधार, पैन, बैंक डिटेल, ट्रैक्टर कोटेशन, और Farmer ID।\n**कैसे अप्लाई करें:** 'agrimachinery.nic.in' (DBT Portal) पर या राज्य के 'कृषि यंत्र सब्सिडी पोर्टल' पर टोकन जनरेट (Token Generate) करें।",
    tags: ["smam", "tractor subsidy", "rotavator subsidy", "machine subsidy", "krishi yantra", "token generate"]
  },
  {
    id: "scheme_pkvy",
    title: "PKVY (परंपरागत कृषि विकास योजना - Organic Farming)",
    content: "**पात्रता (Eligibility):** जैविक खेती (Organic Farming) करने वाले किसानों का समूह (FPO या ग्रुप)।\n**फायदे:** जैविक खेती करने, खाद बनाने और अपनी फसल की मार्केटिंग/ब्रांडिंग के लिए सरकार प्रति हेक्टेयर 50,000 रुपये (3 साल के लिए) देती है।\n**ज़रूरी कागज़:** किसानों के समूह का रजिस्ट्रेशन।\n**कैसे अप्लाई करें:** अपने जिले के कृषि अधिकारी (Agriculture Officer) या KVK (कृषि विज्ञान केंद्र) से संपर्क करें।",
    tags: ["pkvy", "organic farming subsidy", "jaivik kheti yojana", "50000 subsidy"]
  },
  {
    id: "scheme_enam",
    title: "e-NAM (राष्ट्रीय कृषि बाज़ार - Online Mandi)",
    content: "**पात्रता (Eligibility):** भारत का कोई भी किसान।\n**फायदे:** बिचौलियों (Commission Agents) के बिना, पूरे भारत की किसी भी मंडी में सबसे अच्छे रेट पर ऑनलाइन अपनी फसल बेच सकते हैं। पेमेंट सीधा आपके बैंक खाते में आता है।\n**ज़रूरी कागज़:** आधार कार्ड और बैंक खाते की जानकारी।\n**कैसे अप्लाई करें:** 'enam.gov.in' वेबसाइट या e-NAM मोबाइल ऐप पर फ्री में रजिस्ट्रेशन करें।",
    tags: ["e-nam", "enam", "online mandi", "fasal bechna", "online rate", "without commission"]
  },
  {
    id: "scheme_pmksy",
    title: "PMKSY (प्रधानमंत्री कृषि सिंचाई योजना - Drip/Sprinkler)",
    content: "**पात्रता (Eligibility):** सिंचाई करने वाले सभी किसान।\n**फायदे:** खेत में ड्रिप (Drip) या स्प्रिंकलर (Sprinkler/फव्वारा) सिस्टम लगाने के लिए 55% से 90% तक की बड़ी सब्सिडी मिलती है (पानी की भारी बचत होती है)।\n**ज़रूरी कागज़:** ज़मीन के कागज़ (खतौनी), आधार और बैंक पासबुक।\n**कैसे अप्लाई करें:** राज्य के 'उद्यान विभाग' (Horticulture Department) की वेबसाइट पर 'ड्रिप सिंचाई' के लिए आवेदन करें।",
    tags: ["pmksy", "krishi sinchayee yojana", "drip irrigation", "sprinkler subsidy", "fawwara subsidy", "pani bachat yojana"]
  },
  {
    id: "scheme_nlm",
    title: "NLM (राष्ट्रीय पशुधन मिशन - Dairy/Goat/Poultry Subsidy)",
    content: "**पात्रता (Eligibility):** पशुपालक, FPO, या छोटे उद्यमी (Entrepreneurs)।\n**फायदे:** बकरी पालन (Goat Farming), मुर्गी पालन (Poultry), या सूअर पालन का बिज़नेस शुरू करने के लिए सरकार 50 लाख रुपये तक की 50% सब्सिडी (Capital Subsidy) देती है।\n**ज़रूरी कागज़:** प्रोजेक्ट रिपोर्ट (Project Report), ज़मीन के कागज़, और बैंक का मंज़ूरी लेटर।\n**कैसे अप्लाई करें:** 'nlm.udyamimitra.in' पोर्टल पर ऑनलाइन अप्लाई करें या पशुपालन विभाग में जाएं।",
    tags: ["nlm", "national livestock mission", "goat farming subsidy", "dairy subsidy", "poultry subsidy", "bakri palan yojana"]
  },
  {
    id: "scheme_shc",
    title: "SHC (मृदा स्वास्थ्य कार्ड योजना - Soil Health Card)",
    content: "**पात्रता (Eligibility):** सभी किसान।\n**फायदे:** सरकार आपकी मिट्टी की मुफ्त में जांच करके एक कार्ड देती है जिसमें लिखा होता है कि आपकी ज़मीन में कौन सी खाद (यूरिया/DAP) कितनी डालनी है। इससे खाद का खर्चा बचता है।\n**कैसे अप्लाई करें:** अपने खेत के चार कोनों और बीच से थोड़ी-थोड़ी मिट्टी (15 cm गहरी) लें और नज़दीकी 'कृषि विज्ञान केंद्र' (KVK) या 'मिट्टी जांच प्रयोगशाला' में मुफ्त जांच करवाएं।",
    tags: ["shc", "soil health card", "mitti janch", "mitti checking", "khad matra"]
  }
];

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

const existingIds = new Set(knowledge.map(k => k.id));
const toAdd = govtSchemesData.filter(q => !existingIds.has(q.id));

const updatedKnowledge = [...knowledge, ...toAdd];
fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(updatedKnowledge, null, 2));
console.log(`Successfully added ${toAdd.length} Government Schemes! Total items: ${updatedKnowledge.length}`);
