const fs = require('fs');
const path = './src/data/crop-calendar.json';

let calendar = {};
if (fs.existsSync(path)) {
  calendar = JSON.parse(fs.readFileSync(path, 'utf-8'));
}

const newCrops = {
  "cotton": [
    { "month": "May", "activity": "Field Prep", "desc": "Deep ploughing and apply FYM.", "type": "care" },
    { "month": "June", "activity": "Sowing", "desc": "Sow Bt cotton seeds with onset of monsoon.", "type": "sowing" },
    { "month": "July", "activity": "Weeding", "desc": "Interculture operations and weed control.", "type": "care" },
    { "month": "August", "activity": "Flowering", "desc": "Apply fertilizers and first irrigation if dry.", "type": "water" },
    { "month": "September", "activity": "Boll Formation", "desc": "Monitor for pink bollworm and whitefly.", "type": "care" },
    { "month": "October", "activity": "1st Picking", "desc": "Start picking fully opened bolls.", "type": "harvest" },
    { "month": "November", "activity": "2nd Picking", "desc": "Continue picking remaining bolls.", "type": "harvest" }
  ],
  "potato": [
    { "month": "October", "activity": "Sowing", "desc": "Plant seed potatoes in ridges.", "type": "sowing" },
    { "month": "November", "activity": "Earthing Up", "desc": "Cover exposed tubers with soil, apply NPK.", "type": "care" },
    { "month": "December", "activity": "Irrigation", "desc": "Light and frequent irrigation.", "type": "water" },
    { "month": "January", "activity": "Late Blight Mgmt", "desc": "Spray fungicide to prevent late blight.", "type": "care" },
    { "month": "February", "activity": "Dehaulming", "desc": "Cut vines 10-15 days before harvest.", "type": "care" },
    { "month": "March", "activity": "Harvest", "desc": "Dig out mature potatoes carefully.", "type": "harvest" }
  ],
  "mustard": [
    { "month": "October", "activity": "Sowing", "desc": "Sow seeds in well-prepared soil.", "type": "sowing" },
    { "month": "November", "activity": "Thinning & Weeding", "desc": "Maintain plant population, first irrigation.", "type": "water" },
    { "month": "December", "activity": "Flowering", "desc": "Apply sulfur, monitor for aphids.", "type": "care" },
    { "month": "January", "activity": "Pod Formation", "desc": "Protect from frost, second irrigation.", "type": "water" },
    { "month": "February", "activity": "Maturity", "desc": "Pods turn yellow.", "type": "care" },
    { "month": "March", "activity": "Harvest", "desc": "Harvest when 75% pods turn golden.", "type": "harvest" }
  ],
  "soybean": [
    { "month": "June", "activity": "Sowing", "desc": "Seed treatment with Rhizobium and sowing.", "type": "sowing" },
    { "month": "July", "activity": "Weeding", "desc": "Keep weed-free for first 45 days.", "type": "care" },
    { "month": "August", "activity": "Flowering", "desc": "Crucial stage for moisture.", "type": "water" },
    { "month": "September", "activity": "Pod Filling", "desc": "Watch for stem fly and girdle beetle.", "type": "care" },
    { "month": "October", "activity": "Harvest", "desc": "Harvest when leaves drop and pods dry.", "type": "harvest" }
  ],
  "tomato": [
    { "month": "August", "activity": "Nursery", "desc": "Sow seeds in raised nursery beds.", "type": "sowing" },
    { "month": "September", "activity": "Transplanting", "desc": "Transplant 25-30 day old seedlings.", "type": "sowing" },
    { "month": "October", "activity": "Staking & Weeding", "desc": "Support plants, apply fertilizers.", "type": "care" },
    { "month": "November", "activity": "Flowering", "desc": "Regular irrigation to prevent blossom drop.", "type": "water" },
    { "month": "December", "activity": "Fruiting", "desc": "Spray for fruit borer if needed.", "type": "care" },
    { "month": "January", "activity": "Harvest", "desc": "Pick ripe red tomatoes regularly.", "type": "harvest" }
  ],
  "onion": [
    { "month": "October", "activity": "Nursery", "desc": "Sow seeds in nursery.", "type": "sowing" },
    { "month": "December", "activity": "Transplant", "desc": "Transplant to main field.", "type": "sowing" },
    { "month": "January", "activity": "Irrigation", "desc": "Light irrigation every 10-12 days.", "type": "water" },
    { "month": "February", "activity": "Bulb Formation", "desc": "Apply potash, stop nitrogen.", "type": "care" },
    { "month": "April", "activity": "Harvest", "desc": "Harvest when neck falls over.", "type": "harvest" }
  ],
  "chickpea (chana)": [
    { "month": "October", "activity": "Sowing", "desc": "Sow in conserved moisture.", "type": "sowing" },
    { "month": "November", "activity": "Nipping", "desc": "Pluck apical buds to encourage branching.", "type": "care" },
    { "month": "December", "activity": "Flowering", "desc": "First irrigation if dry.", "type": "water" },
    { "month": "January", "activity": "Pod Formation", "desc": "Monitor for pod borer (Sundi).", "type": "care" },
    { "month": "March", "activity": "Harvest", "desc": "Harvest when leaves turn yellow.", "type": "harvest" }
  ],
  "groundnut": [
    { "month": "June", "activity": "Sowing", "desc": "Sow with monsoon rains.", "type": "sowing" },
    { "month": "July", "activity": "Weeding", "desc": "First interculture operation.", "type": "care" },
    { "month": "August", "activity": "Pegging", "desc": "Apply gypsum, do not disturb soil.", "type": "care" },
    { "month": "September", "activity": "Pod Dev", "desc": "Critical moisture requirement.", "type": "water" },
    { "month": "October", "activity": "Harvest", "desc": "Harvest when inner shell turns dark.", "type": "harvest" }
  ],
  "bajra": [
    { "month": "July", "activity": "Sowing", "desc": "Sow seeds after first rain.", "type": "sowing" },
    { "month": "August", "activity": "Thinning", "desc": "Maintain plant population.", "type": "care" },
    { "month": "September", "activity": "Grain Filling", "desc": "Protect from birds.", "type": "care" },
    { "month": "October", "activity": "Harvest", "desc": "Harvest mature earheads.", "type": "harvest" }
  ],
  "jowar": [
    { "month": "July", "activity": "Sowing", "desc": "Sow seeds.", "type": "sowing" },
    { "month": "August", "activity": "Weeding", "desc": "Keep weed free.", "type": "care" },
    { "month": "September", "activity": "Flowering", "desc": "Monitor for shoot fly.", "type": "care" },
    { "month": "October", "activity": "Harvest", "desc": "Harvest grains.", "type": "harvest" }
  ],
  "pigeon pea (tur)": [
    { "month": "June", "activity": "Sowing", "desc": "Sow seeds.", "type": "sowing" },
    { "month": "August", "activity": "Weeding", "desc": "Interculture.", "type": "care" },
    { "month": "October", "activity": "Flowering", "desc": "Irrigate if required.", "type": "water" },
    { "month": "December", "activity": "Pod Formation", "desc": "Protect from pod borer.", "type": "care" },
    { "month": "January", "activity": "Harvest", "desc": "Harvest dry pods.", "type": "harvest" }
  ],
  "green gram (moong)": [
    { "month": "March", "activity": "Sowing", "desc": "Spring sowing.", "type": "sowing" },
    { "month": "April", "activity": "Irrigation", "desc": "Frequent irrigation in summer.", "type": "water" },
    { "month": "May", "activity": "Harvest", "desc": "First picking of mature pods.", "type": "harvest" }
  ],
  "black gram (urad)": [
    { "month": "July", "activity": "Sowing", "desc": "Monsoon sowing.", "type": "sowing" },
    { "month": "August", "activity": "Weeding", "desc": "Keep weed free.", "type": "care" },
    { "month": "September", "activity": "Harvest", "desc": "Harvest pods.", "type": "harvest" }
  ],
  "sunflower": [
    { "month": "February", "activity": "Sowing", "desc": "Spring sowing.", "type": "sowing" },
    { "month": "March", "activity": "Irrigation", "desc": "Regular watering.", "type": "water" },
    { "month": "April", "activity": "Flowering", "desc": "Need bees for pollination.", "type": "care" },
    { "month": "May", "activity": "Harvest", "desc": "Harvest when back of head turns lemon yellow.", "type": "harvest" }
  ],
  "cabbage": [
    { "month": "September", "activity": "Nursery", "desc": "Sow seeds.", "type": "sowing" },
    { "month": "October", "activity": "Transplant", "desc": "Plant in main field.", "type": "sowing" },
    { "month": "November", "activity": "Irrigation", "desc": "Keep soil moist.", "type": "water" },
    { "month": "December", "activity": "Head Formation", "desc": "Apply fertilizers.", "type": "care" },
    { "month": "January", "activity": "Harvest", "desc": "Harvest firm solid heads.", "type": "harvest" }
  ],
  "cauliflower": [
    { "month": "August", "activity": "Nursery", "desc": "Sow seeds.", "type": "sowing" },
    { "month": "September", "activity": "Transplant", "desc": "Plant in main field.", "type": "sowing" },
    { "month": "October", "activity": "Irrigation", "desc": "Regular watering.", "type": "water" },
    { "month": "November", "activity": "Blanching", "desc": "Cover curd with inner leaves.", "type": "care" },
    { "month": "December", "activity": "Harvest", "desc": "Harvest compact white curds.", "type": "harvest" }
  ],
  "chilli": [
    { "month": "June", "activity": "Nursery", "desc": "Sow seeds.", "type": "sowing" },
    { "month": "July", "activity": "Transplant", "desc": "Plant seedlings.", "type": "sowing" },
    { "month": "August", "activity": "Weeding", "desc": "Interculture.", "type": "care" },
    { "month": "September", "activity": "Flowering", "desc": "Monitor for thrips.", "type": "care" },
    { "month": "October", "activity": "Harvest", "desc": "Harvest green chilies.", "type": "harvest" }
  ],
  "garlic": [
    { "month": "October", "activity": "Sowing", "desc": "Plant cloves.", "type": "sowing" },
    { "month": "November", "activity": "Irrigation", "desc": "Light irrigation.", "type": "water" },
    { "month": "January", "activity": "Bulb Dev", "desc": "Apply nutrients.", "type": "care" },
    { "month": "April", "activity": "Harvest", "desc": "Harvest when tops turn yellow.", "type": "harvest" }
  ],
  "turmeric": [
    { "month": "May", "activity": "Planting", "desc": "Plant rhizomes.", "type": "sowing" },
    { "month": "July", "activity": "Mulching", "desc": "Apply mulch.", "type": "care" },
    { "month": "September", "activity": "Irrigation", "desc": "Keep moist.", "type": "water" },
    { "month": "January", "activity": "Maturity", "desc": "Leaves dry up.", "type": "care" },
    { "month": "February", "activity": "Harvest", "desc": "Dig out rhizomes.", "type": "harvest" }
  ],
  "ginger": [
    { "month": "May", "activity": "Planting", "desc": "Plant seed rhizomes.", "type": "sowing" },
    { "month": "June", "activity": "Mulching", "desc": "Conserve moisture.", "type": "care" },
    { "month": "August", "activity": "Earthing Up", "desc": "Cover exposed rhizomes.", "type": "care" },
    { "month": "December", "activity": "Harvest", "desc": "Harvest for dry ginger.", "type": "harvest" }
  ]
};

Object.keys(newCrops).forEach(crop => {
  calendar[crop] = newCrops[crop];
});

fs.writeFileSync(path, JSON.stringify(calendar, null, 2));
console.log(`Added ${Object.keys(newCrops).length} new crops to the calendar!`);
