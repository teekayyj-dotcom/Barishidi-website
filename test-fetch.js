const url = 'https://gluten-pope-cucumber.ngrok-free.dev/graphql';
fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query: '{ lookbooks { nodes { slug } } }' })
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
