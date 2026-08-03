const fetch = require('node-fetch');
async function test() {
  const catRes = await fetch("https://gluten-pope-cucumber.ngrok-free.dev/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: "{ productCategories(first: 100) { nodes { slug } } }" })
  });
  const catJson = await catRes.json();
  const slugs = catJson.data.productCategories.nodes.map(n => n.slug);
  
  const aliases = slugs.map((slug) => {
    const aliasName = `cat_${slug.replace(/-/g, '_')}`;
    return `
      ${aliasName}: products(first: 3, where: { categoryIn: ["${slug}"] }) {
        nodes { name slug }
      }
    `;
  }).join('\n');
  const query = `query GetMultipleCategoryProducts { ${aliases} }`;
  
  const res = await fetch("https://gluten-pope-cucumber.ngrok-free.dev/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query })
  });
  const json = await res.json();
  const result = {};
  if (json.errors) {
    console.log("GraphQL Errors:", json.errors);
    return;
  }
  Object.keys(json.data || {}).forEach(k => {
    result[k] = json.data[k]?.nodes?.length || 0;
  });
  console.log("Categories and product counts:", result);
}
test();
