const pool = require("../config/db");

exports.createProduct = async (req, res) => {

 const { name, sku, price, stock_quantity } = req.body;

 const product = await pool.query(
  `INSERT INTO products(name,sku,price,stock_quantity)
   VALUES($1,$2,$3,$4) RETURNING *`,
  [name, sku, price, stock_quantity]
 );

 res.json(product.rows[0]);
};

exports.getProducts = async (req, res) => {

 const products = await pool.query("SELECT * FROM products");

 res.json(products.rows);
};

exports.getProduct = async (req, res) => {

 const product = await pool.query(
  "SELECT * FROM products WHERE id=$1",
  [req.params.id]
 );

 res.json(product.rows[0]);
};

exports.updateProduct = async (req, res) => {

 const { name, price, stock_quantity } = req.body;

 const product = await pool.query(
  `UPDATE products
   SET name=$1, price=$2, stock_quantity=$3
   WHERE id=$4
   RETURNING *`,
  [name, price, stock_quantity, req.params.id]
 );

 res.json(product.rows[0]);
};

exports.deleteProduct = async (req, res) => {

 await pool.query("DELETE FROM products WHERE id=$1", [
  req.params.id
 ]);

 res.json({ message: "Product deleted" });
};