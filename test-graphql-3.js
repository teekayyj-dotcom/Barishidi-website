const query = `
  query GetProducts {
    products(first: 2) {
      nodes {
        databaseId
        name
        slug
        ... on SimpleProduct {
          stockStatus
          price
        }
        ... on VariableProduct {
          stockStatus
          price
        }
      }
    }
  }
`;

fetch('http://barishidilocal.local/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query })
})
.then(res => res.json())
.then(data => console.log(JSON.stringify(data, null, 2)))
.catch(err => console.error(err));
