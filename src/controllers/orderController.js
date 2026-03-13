const pool = require("../config/db");

exports.createOrder = async (req, res) => {

 const client = await pool.connect();

 try {

  const { items } = req.body;

  await client.query("BEGIN");

  let total = 0;

  for (let item of items) {

   const product = await client.query(
    "SELECT * FROM products WHERE id=$1 FOR UPDATE",
    [item.product_id]
   );

   if (product.rows[0].stock_quantity < item.quantity) {
    throw new Error("Insufficient stock");
   }

   total += product.rows[0].price * item.quantity;

   await client.query(
    `UPDATE products
     SET stock_quantity = stock_quantity - $1
     WHERE id=$2`,
    [item.quantity, item.product_id]
   );
  }

  const order = await client.query(
   "INSERT INTO orders(total_amount) VALUES($1) RETURNING *",
   [total]
  );

  for (let item of items) {

   await client.query(
    `INSERT INTO order_items(order_id,product_id,quantity,price)
     VALUES($1,$2,$3,$4)`,
    [order.rows[0].id, item.product_id, item.quantity, item.price]
   );
  }

  await client.query("COMMIT");

  res.json(order.rows[0]);

 } catch (err) {

  await client.query("ROLLBACK");
  res.status(400).json({ error: err.message });

 } finally {

  client.release();

 }
};



// GET ALL ORDERS
exports.getOrders = async (req, res) => {

 try {

  const orders = await pool.query("SELECT * FROM orders");

  res.json(orders.rows);

 } catch (error) {

  res.status(500).json({ error: error.message });

 }

};



exports.getOrder = async (req, res) => {

 try {

  const order = await pool.query(
   "SELECT * FROM orders WHERE id=$1",
   [req.params.id]
  );

  res.json(order.rows[0]);

 } catch (error) {

  res.status(500).json({ error: error.message });

 }

};