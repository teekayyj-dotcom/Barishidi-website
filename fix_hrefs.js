const fs = require('fs');
const file = 'src/lib/api.ts';
let content = fs.readFileSync(file, 'utf8');

// Replace product databaseId mapping with slug
content = content.replace(/href:\s*`\/product\/\$\{node\.databaseId\s*\|\|\s*node\.slug\}`/g, 'href: `/product/${node.slug}`');

// Update GET_ALL_PRODUCT_IDS to fetch slug
content = content.replace(
  /query GetAllProductIds \{\s*products\(first: 100\) \{\s*nodes \{\s*databaseId\s*\}\s*\}\s*\}/,
  'query GetAllProductIds {\n    products(first: 100) {\n      nodes {\n        slug\n      }\n    }\n  }'
);

// Update getAllProductIds to return slug
content = content.replace(
  /return data\.products\.nodes\.map\(\(node: any\) => node\.databaseId\?\.toString\(\)\)\.filter\(Boolean\);/,
  'return data.products.nodes.map((node: any) => node.slug).filter(Boolean);'
);

// Update GET_PRODUCT_BY_ID to use SLUG
content = content.replace(
  /product\(id: \$id, idType: DATABASE_ID\)/,
  'product(id: $id, idType: SLUG)'
);

fs.writeFileSync(file, content);
console.log('Fixed api.ts');
