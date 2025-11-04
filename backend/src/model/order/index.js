import connection from "../../db/sql.js";

export const placeOrder = (req, res) => {
  const { name, email, mobile, address, paymentMethod, productId } = req.body;

  if (!productId) {
    return res.status(400).json({ error: "Product ID is required" });
  }

  // 1️⃣ Insert order
  const insertQuery = `
    INSERT INTO orders (user_name, email, mobile, address, payment_method, product_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  connection.query(insertQuery, [name, email, mobile, address, paymentMethod, productId], (err, result) => {
    if (err) {
      console.error("❌ Error placing order:", err);
      return res.status(500).json({ error: "Database error while placing order" });
    }

    // 2️⃣ Decrease stock
    const updateQuery = `UPDATE items SET stock = stock - 1 WHERE id = ? AND stock > 0`;

    connection.query(updateQuery, [productId], (err2, result2) => {
      if (err2) {
        console.error("Error updating stock:", err2);
        return res.status(500).json({ error: "Database error while updating stock" });
      }

      if (result2.affectedRows === 0) {
        return res.status(400).json({ error: "Out of stock" });
      }

      res.json({ message: "Order placed successfully" });
    });
  });
};


export const seeOrders = (req, res) => {
  const query = `
    SELECT 
      o.id AS order_id,
      o.user_id,
      o.payment_method,
      o.order_date,
      u.username,
      i.id AS product_id,
      i.title,
      i.price,
      i.image
    FROM orders o
    INNER JOIN items i ON o.product_id = i.id
    INNER JOIN users u ON o.user_id = u.id
    ORDER BY o.order_date DESC
  `;

  connection.query(query, (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (result.length === 0) {
      return res.status(200).json({ message: "No orders found", orders: [] });
    }

    res.status(200).json({ orders: result });
  });
};
