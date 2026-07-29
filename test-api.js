const { getProducts } = require('./src/lib/api.ts');
// since api.ts uses ES modules and React cache, it might fail to run natively in node without transpilation.
