const https = require('https');
const data = JSON.stringify({
  query: `
    query {
      productCategories(first: 100) {
        nodes {
          name
          slug
        }
      }
    }
  `
});

const req = https.request('https://cms.barishidi.com.vn/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
}, (res) => {
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => console.log(JSON.parse(body).data.productCategories.nodes));
});
req.write(data);
req.end();
