const express = require('express');
const router = express.Router();
const pool = require("../db");

// Get all categories
router.get('/', async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM categories");
  res.render('categories', { categories: rows });
});

// Add category
router.post('/add', async (req, res) => {
  const { name } = req.body;
  await pool.query("INSERT INTO categories (name) VALUES (?)", [name]);
  res.redirect('/categories');
});

// Edit page
router.get('/edit/:id', async (req, res) => {
  const [rows] = await pool.query(
    "SELECT * FROM categories WHERE id = ?",
    [req.params.id]
  );
  res.render('edit-category', { category: rows[0] });
});

// Update category
router.post('/update/:id', async (req, res) => {
  const { name } = req.body;
  await pool.query(
    "UPDATE categories SET name = ? WHERE id = ?",
    [name, req.params.id]
  );
  res.redirect('/categories');
});

// Delete category
router.get('/delete/:id', async (req, res) => {
  await pool.query("DELETE FROM categories WHERE id = ?", [req.params.id]);
  res.redirect('/categories');
});

module.exports = router;