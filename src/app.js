import { getProducts, createProduct } from '../api/products_api.js';

const products = await getProducts();
console.log(products);

const product = {
  title: 'Black t-shirt',
  price: 0.1,
  description: 'A cool black t-shirt',
  category: 'clothing',
  image: 'http://example.com/black-tshirt.jpg',
};

const createdProduct = await createProduct(product);
console.log(createdProduct);
