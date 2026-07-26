const fetch = require('node-fetch');
async function test() {
  const query = `
    query {
      products(first: 5) {
        nodes {
          name
          ... on ProductWithAttributes {
            attributes {
              nodes {
                name
                ... on GlobalProductAttribute {
                  terms {
                    nodes {
                      name
                      slug
                      description
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `;
  const res = await fetch('http://barishidilocal.local/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query })
  });
  const data = await res.json();
  console.log(JSON.stringify(data.data.products.nodes, null, 2));
}
test();
