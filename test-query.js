const fetch = require('node-fetch');
async function test() {
  const query = `
    query GetMultipleCategoryProducts {
      cat_do_may_san: products(first: 3, where: { categoryIn: ["do-may-san"] }) {
        nodes {
          databaseId
          name
          slug
        }
      }
    }
  `;
  const res = await fetch("https://gluten-pope-cucumber.ngrok-free.dev/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query })
  });
  console.log(await res.json());
}
test();
