import { Router } from 'express';
import { Product, ProductImage, User } from '../models/index.js';
import { authRequired, ownerOnly } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res) => {
  const products = await Product.findAll({
    where: { status: 'published' },
    include: [
      { model: ProductImage, as: 'images' },
      { model: User, as: 'owner', attributes: ['id', 'name', 'email'] }
    ],
    order: [['createdAt', 'DESC']]
  });

  return res.json(products);
});

router.get('/:id', async (req, res) => {
  const product = await Product.findByPk(req.params.id, {
    include: [{ model: ProductImage, as: 'images' }]
  });

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  return res.json(product);
});

router.get('/admin/all', authRequired, ownerOnly, async (req, res) => {
  const products = await Product.findAll({
    include: [{ model: ProductImage, as: 'images' }],
    order: [['createdAt', 'DESC']]
  });

  return res.json(products);
});

router.post('/', authRequired, ownerOnly, async (req, res) => {
  const { title, description, category, price, status } = req.body;

  if (!title || !description || !category || !price) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const product = await Product.create({
    title,
    description,
    category,
    price,
    status: status || 'draft',
    ownerId: req.user.id
  });

  return res.status(201).json(product);
});

router.put('/:id', authRequired, ownerOnly, async (req, res) => {
  const product = await Product.findByPk(req.params.id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  await product.update(req.body);
  return res.json(product);
});

router.delete('/:id', authRequired, ownerOnly, async (req, res) => {
  const product = await Product.findByPk(req.params.id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  await product.destroy();
  return res.status(204).send();
});

router.post('/:id/images', authRequired, ownerOnly, async (req, res) => {
  const { url, type } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'Image url is required' });
  }

  const product = await Product.findByPk(req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const image = await ProductImage.create({
    url,
    type: type || 'gallery',
    productId: product.id
  });

  return res.status(201).json(image);
});

export default router;
