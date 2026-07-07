const fs = require('fs');

const path = './src/data/fertilizers.json';
let existing = [];
if (fs.existsSync(path)) {
  existing = JSON.parse(fs.readFileSync(path, 'utf-8'));
}

const cropCategories = {
  cereals: ['Wheat', 'Rice (Paddy)', 'Maize', 'Sorghum (Jowar)', 'Pearl Millet (Bajra)', 'Barley', 'Oats', 'Ragi', 'Foxtail Millet', 'Kodo Millet'],
  pulses: ['Chickpea (Chana)', 'Pigeon Pea (Tur/Arhar)', 'Green Gram (Moong)', 'Black Gram (Urad)', 'Lentil (Masoor)', 'Peas', 'Cowpea (Lobia)', 'Moth Bean', 'Horse Gram'],
  oilseeds: ['Mustard', 'Soybean', 'Groundnut', 'Sunflower', 'Safflower', 'Sesame (Til)', 'Castor', 'Linseed'],
  vegetables: ['Tomato', 'Potato', 'Onion', 'Cabbage', 'Cauliflower', 'Brinjal (Eggplant)', 'Chilli', 'Okra (Bhindi)', 'Bottle Gourd', 'Bitter Gourd', 'Spinach', 'Carrot', 'Radish', 'Capsicum'],
  cashCrops: ['Sugarcane', 'Cotton', 'Jute', 'Tobacco', 'Turmeric', 'Ginger', 'Garlic', 'Coriander', 'Cumin (Jeera)'],
  fruits: ['Mango', 'Banana', 'Papaya', 'Guava', 'Pomegranate', 'Apple', 'Grapes']
};

const newFertilizerData = [];
let idCounter = Date.now();

// Template generators based on category
function generateCerealFertilizer(crop) {
  return [
    {
      id: `f_${idCounter++}`, crop, stage: "Basal (At Sowing)", soil: "All", fertilizer: "DAP & MOP", quantity: "50 kg DAP + 30 kg MOP / Acre", method: "Apply in furrows 5 cm below seeds.", safety: "Do not mix directly with seeds."
    },
    {
      id: `f_${idCounter++}`, crop, stage: "Tillering / Vegetative", soil: "All", fertilizer: "Urea", quantity: "45 kg / Acre", method: "Top dressing after weeding.", safety: "Apply when leaves are dry."
    },
    {
      id: `f_${idCounter++}`, crop, stage: "Pre-flowering / Booting", soil: "All", fertilizer: "Urea + Zinc", quantity: "45 kg Urea + 10 kg Zinc Sulphate / Acre", method: "Top dressing.", safety: "Irrigate immediately after application if soil is dry."
    }
  ];
}

function generatePulseFertilizer(crop) {
  return [
    {
      id: `f_${idCounter++}`, crop, stage: "Basal (At Sowing)", soil: "All", fertilizer: "DAP + SSP", quantity: "20 kg DAP + 50 kg SSP / Acre", method: "Basal application for better root nodulation.", safety: "Ensure seed treatment with Rhizobium before sowing."
    },
    {
      id: `f_${idCounter++}`, crop, stage: "Pre-flowering", soil: "All", fertilizer: "Urea (Light)", quantity: "15 kg / Acre", method: "Light top dressing if crop shows yellowing.", safety: "Do not over-apply nitrogen to pulses."
    }
  ];
}

function generateOilseedFertilizer(crop) {
  return [
    {
      id: `f_${idCounter++}`, crop, stage: "At Sowing", soil: "All", fertilizer: "SSP + Urea", quantity: "100 kg SSP + 30 kg Urea / Acre", method: "SSP is crucial for sulfur requirement in oilseeds.", safety: "Mix well in soil."
    },
    {
      id: `f_${idCounter++}`, crop, stage: "Flowering", soil: "All", fertilizer: "Urea", quantity: "30 kg / Acre", method: "Top dressing before irrigation.", safety: "Avoid applying during high winds."
    }
  ];
}

function generateVegetableFertilizer(crop) {
  return [
    {
      id: `f_${idCounter++}`, crop, stage: "Nursery / Transplanting", soil: "All", fertilizer: "FYM + DAP", quantity: "2 Tonnes FYM + 50 kg DAP / Acre", method: "Mix FYM during ploughing. Apply DAP before transplanting.", safety: "Use well-rotted cow dung only."
    },
    {
      id: `f_${idCounter++}`, crop, stage: "Vegetative Growth (25 days)", soil: "All", fertilizer: "Urea", quantity: "30 kg / Acre", method: "Band placement near roots.", safety: "Keep away from the stem to avoid burning."
    },
    {
      id: `f_${idCounter++}`, crop, stage: "Fruiting", soil: "All", fertilizer: "Potash (MOP) + Calcium", quantity: "25 kg MOP / Acre", method: "Soil application for better fruit size and shine.", safety: "Water immediately after application."
    }
  ];
}

function generateCashCropFertilizer(crop) {
  return [
    {
      id: `f_${idCounter++}`, crop, stage: "Basal", soil: "All", fertilizer: "NPK (12:32:16)", quantity: "100 kg / Acre", method: "Deep placement.", safety: "Ensure adequate soil moisture."
    },
    {
      id: `f_${idCounter++}`, crop, stage: "Grand Growth", soil: "All", fertilizer: "Urea", quantity: "50 kg / Acre (2-3 splits)", method: "Top dressing during earthing up.", safety: "Apply strictly to the root zone."
    },
    {
      id: `f_${idCounter++}`, crop, stage: "Maturity", soil: "All", fertilizer: "MOP (Potash)", quantity: "30 kg / Acre", method: "Soil application.", safety: "Helps in disease resistance and quality."
    }
  ];
}

function generateFruitFertilizer(crop) {
  return [
    {
      id: `f_${idCounter++}`, crop, stage: "Pre-Monsoon (June)", soil: "All", fertilizer: "FYM + Urea + DAP + MOP", quantity: "50 kg FYM + 1kg Urea + 1kg DAP / Tree", method: "Ring method (1 meter away from trunk).", safety: "Mix well in soil and cover."
    },
    {
      id: `f_${idCounter++}`, crop, stage: "Post-Monsoon (Oct)", soil: "All", fertilizer: "MOP + Micronutrients", quantity: "1 kg MOP + 100g Zinc/Boron / Tree", method: "Ring method.", safety: "Do not damage main roots while digging."
    }
  ];
}

// Generate all
cropCategories.cereals.forEach(c => newFertilizerData.push(...generateCerealFertilizer(c)));
cropCategories.pulses.forEach(c => newFertilizerData.push(...generatePulseFertilizer(c)));
cropCategories.oilseeds.forEach(c => newFertilizerData.push(...generateOilseedFertilizer(c)));
cropCategories.vegetables.forEach(c => newFertilizerData.push(...generateVegetableFertilizer(c)));
cropCategories.cashCrops.forEach(c => newFertilizerData.push(...generateCashCropFertilizer(c)));
cropCategories.fruits.forEach(c => newFertilizerData.push(...generateFruitFertilizer(c)));

// Filter out duplicates if already in existing
const existingCrops = new Set(existing.map(e => e.crop.toLowerCase()));
const filteredNewData = newFertilizerData.filter(d => !existingCrops.has(d.crop.toLowerCase()));

const combined = [...existing, ...filteredNewData];
fs.writeFileSync(path, JSON.stringify(combined, null, 2));

console.log(`Added fertilizer guides for ${filteredNewData.length} stages/crops! Total entries: ${combined.length}`);
