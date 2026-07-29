const fs = require('fs');
const file = 'src/lib/api.ts';
let content = fs.readFileSync(file, 'utf8');

// 1. Add stockStatus to query next to databaseId
if (!content.includes('stockStatus')) {
  // We only want to replace inside GraphQL queries where `databaseId` is used as a field.
  // There are some places like `id: node.databaseId?.toString()`.
  content = content.replace(/(\s+)databaseId(?=\s+name\s+slug|\s+name\s+image|\s+slug|\s+name\s+price)/g, '$1databaseId$1stockStatus');
}

// 2. Add LocalProductAttribute
if (!content.includes('LocalProductAttribute')) {
  const replacement = `... on GlobalProductAttribute {
                terms {
                  nodes {
                    name
                    slug
                    description
                  }
                }
              }
              ... on LocalProductAttribute {
                options
              }`;
  content = content.replace(/\.\.\.\s*on\s*GlobalProductAttribute\s*\{\s*terms\s*\{\s*nodes\s*\{\s*name\s*slug\s*description\s*\}\s*\}\s*\}/g, replacement);
}

// 3. Update extractAttributeTerms
const oldExtractRegex = /function extractAttributeTerms[\s\S]*?return "";\n\}/;
const newExtract = `function extractAttributeTerms(node: any, slugs: string[]): string {
  if (!node.attributes?.nodes) return "";
  const attr = node.attributes.nodes.find((a: any) => slugs.includes(a.name) || slugs.includes(a.name.toLowerCase()));
  if (attr?.terms?.nodes?.length > 0) {
    return attr.terms.nodes.map((t: any) => t.name).join(", ");
  }
  if (attr?.options?.length > 0) {
    return attr.options.join(", ");
  }
  return "";
}`;
content = content.replace(oldExtractRegex, newExtract);

// 4. Update the mapping to pass stockStatus
content = content.replace(/colors,\s*\};/g, 'colors,\n      stockStatus: node.stockStatus,\n    };');

fs.writeFileSync(file, content);
console.log("Updated api.ts");
