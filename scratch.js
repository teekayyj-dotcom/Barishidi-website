const url = 'http://barishidilocal.local/graphql';
const query = `
query {
  products(first: 1) {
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

fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query })
})
.then(r => r.json())
.then(data => console.dir(data.data.products.nodes, {depth: null}))
.catch(console.error);
