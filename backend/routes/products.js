const router  = require('express').Router();
const Product = require('../models/Product');
const auth    = require('../middleware/auth');
const multer  = require('multer');
const path    = require('path');

// Multer — save uploaded images to /uploads
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// GET /api/products  — all available products
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = { available: true };
    if (category) filter.category = category;
    const products = await Product.find(filter).sort({ date: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/products/new  — latest 8
router.get('/new', async (req, res) => {
  try {
    const products = await Product.find({ available: true }).sort({ date: -1 }).limit(8);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/products/popular  — first 4 women
router.get('/popular', async (req, res) => {
  try {
    const products = await Product.find({ available: true, category: 'women' }).limit(4);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ id: Number(req.params.id) });
    if (!product) return res.status(404).json({ error: 'Produit introuvable' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/products  — admin: add product
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const count = await Product.countDocuments();
    const product = await Product.create({
      ...req.body,
      id: count + 1,
      image: req.file ? `/uploads/${req.file.filename}` : req.body.image,
      new_price: Number(req.body.new_price),
      old_price: Number(req.body.old_price),
    });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/products/:id  — admin
router.delete('/:id', auth, async (req, res) => {
  try {
    await Product.findOneAndUpdate({ id: Number(req.params.id) }, { available: false });
    res.json({ message: 'Produit supprimé' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
