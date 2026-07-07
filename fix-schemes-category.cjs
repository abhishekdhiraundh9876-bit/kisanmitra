const fs = require('fs');

let knowledge = [];
if (fs.existsSync('./src/data/knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('./src/data/knowledge.json', 'utf-8'));
}

let updated = 0;
knowledge = knowledge.map(item => {
  if (item.id.startsWith('scheme_')) {
    item.category = "Government Schemes";
    item.date = "2026-07-06";
    updated++;
  }
  return item;
});

fs.writeFileSync('./src/data/knowledge.json', JSON.stringify(knowledge, null, 2));
console.log(`Successfully updated ${updated} items with 'Government Schemes' category!`);
