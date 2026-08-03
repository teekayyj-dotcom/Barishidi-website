const fetch = require('node-fetch');
async function test() {
  // 1. Fetch categories
  const catRes = await fetch("https://gluten-pope-cucumber.ngrok-free.dev/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: "{ categories { nodes { slug } } }" })
  });
  const catJson = await catRes.json();
  const slugs = catJson.data.categories.nodes.map(n => n.slug);
  
  // 2. Fetch multiple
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
  console.log(JSON.stringify(json).slice(0, 500));
}
test();
