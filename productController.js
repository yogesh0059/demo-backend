// In-memory product "database"
let products = [
  { id: 1, name: "Sample Product", price: 99 }
];

function getProducts(req, res) {
  res.json(products);
}

function addProduct(req, res) {
  const { name, price } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    price
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
}

module.exports = { getProducts, addProduct };
