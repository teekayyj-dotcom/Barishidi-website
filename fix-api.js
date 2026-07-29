const fs = require('fs');
const file = 'src/lib/api.ts';
let content = fs.readFileSync(file, 'utf8');

// 1. Remove standalone stockStatus
content = content.replace(/\s+stockStatus\n/g, '\n');

// 2. Add stockStatus to SimpleProduct and VariableProduct in queries
content = content.replace(/\.\.\. on SimpleProduct \{\s+price/g, '... on SimpleProduct {\n          stockStatus\n          price');
content = content.replace(/\.\.\. on VariableProduct \{\s+price/g, '... on VariableProduct {\n          stockStatus\n          price');

fs.writeFileSync(file, content);
console.log("Fixed api.ts");
