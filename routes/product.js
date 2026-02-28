const express = require('express');
const router = express.Router();
const pool = require("../db");

const PAGE_SIZE = 10;


// Product List with Pagination
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const offset = (page - 1) * PAGE_SIZE;

  // Total count
  const [countResult] = await pool.query(
    "SELECT COUNT(*) as total FROM products"
  );
  const totalProducts = countResult[0].total;
  const totalPages = Math.ceil(totalProducts / PAGE_SIZE);

  // Get products with category name
  const [rows] = await pool.query(`
    SELECT p.id, p.name, p.category_id,
           c.name AS category_name
    FROM products p
    JOIN categories c ON p.category_id = c.id
    LIMIT ? OFFSET ?
  `, [PAGE_SIZE, offset]);

  // 🔥 IMPORTANT — SEND CATEGORIES ALSO
  const [categories] = await pool.query("SELECT * FROM categories");

  res.render('products', {
    products: rows,
    categories,     // 👈 THIS FIXES YOUR ERROR
    currentPage: page,
    totalPages
  });
});


// Show Add Product Page
router.get('/add', async (req, res) => {
  const [categories] = await pool.query("SELECT * FROM categories");
  res.render('add-product', { categories });
});


// Add Product
router.post('/add', async (req, res) => {
  const { name, category_id } = req.body;

  await pool.query(
    "INSERT INTO products (name, category_id) VALUES (?, ?)",
    [name, category_id]
  );

  res.redirect('/products');
});


// Edit Product Page
router.get('/edit/:id', async (req, res) => {
  const [productRows] = await pool.query(
    "SELECT * FROM products WHERE id = ?",
    [req.params.id]
  );

  const [categories] = await pool.query("SELECT * FROM categories");

  res.render('edit-product', {
    product: productRows[0],
    categories
  });
});


// Update Product
router.post('/update/:id', async (req, res) => {
  const { name, category_id } = req.body;

  await pool.query(
    "UPDATE products SET name = ?, category_id = ? WHERE id = ?",
    [name, category_id, req.params.id]
  );

  res.redirect('/products');
});


// Delete Product
router.get('/delete/:id', async (req, res) => {
  await pool.query(
    "DELETE FROM products WHERE id = ?",
    [req.params.id]
  );

  res.redirect('/products');
});

module.exports = router;