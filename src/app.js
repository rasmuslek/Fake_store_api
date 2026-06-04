import {getProducts} from '../api/products_api.js';

const products = await getProducts();
console.log(products);      