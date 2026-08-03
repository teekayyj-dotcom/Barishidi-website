const url = 'https://gluten-pope-cucumber.ngrok-free.dev/graphql';
fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query: '{ productCategories { nodes { slug parent { node { slug } } } } }' })
})
.then(r => r.json())
.then(data => {
  const nodes = data.data.productCategories.nodes;
  console.log('Total categories:', nodes.length);
  console.log('Top-level categories:', nodes.filter(n => !n.parent).length);
})
.catch(console.error);
