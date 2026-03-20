import { Router } from 'express';
import { Product, ProductImage, User } from '../models/index.js';
import { authRequired, ownerOnly } from '../middleware/auth.js';

const router = Router();

const allowedStatus = new Set(['draft', 'published']);

const normalizePrice = (value) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return Number(parsed.toFixed(2));
};

const normalizeStatus = (value, fallback = 'draft') => {
  if (typeof value !== 'string') return fallback;
  return allowedStatus.has(value) ? value : fallback;
};

router.get('/', async (_req, res) => {
  try {
    const products = await Product.findAll({
      where: { status: 'published' },
      include: [
        { model: ProductImage, as: 'images' },
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    return res.json(products);
  } catch (error) {
    console.error('List products error:', error);
    return res.status(500).json({ error: 'Failed to list products' });
  }
});

router.get('/admin/all', authRequired, ownerOnly, async (_req, res) => {
  try {
    const products = await Product.findAll({
      where: { ownerId: _req.user.id },
      include: [
        { model: ProductImage, as: 'images' },
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    return res.json(products);
  } catch (error) {
    console.error('List admin products error:', error);
    return res.status(500).json({ error: 'Failed to list products' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [
        { model: ProductImage, as: 'images' },
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] }
      ]
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.status !== 'published') {
      return res.status(404).json({ error: 'Product not found' });
    }

    return res.json(product);
  } catch (error) {
    console.error('Get product error:', error);
    return res.status(500).json({ error: 'Failed to get product' });
  }
});

router.post('/', authRequired, ownerOnly, async (req, res) => {
  try {
    const { title, description, category, price, status } = req.body;

    if (!title || !description || !category || price === undefined || price === null) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const normalizedPrice = normalizePrice(price);
    if (normalizedPrice === null) {
      return res.status(400).json({ error: 'Invalid price' });
    }

    const product = await Product.create({
      title: String(title).trim(),
      description: String(description).trim(),
      category: String(category).trim(),
      price: normalizedPrice,
      status: normalizeStatus(status, 'draft'),
      ownerId: req.user.id
    });

    return res.status(201).json(product);
  } catch (error) {
    console.error('Create product error:', error);
    return res.status(500).json({ error: 'Failed to create product' });
  }
});

router.put('/:id', authRequired, ownerOnly, async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.ownerId !== req.user.id) {
      return res.status(403).json({ error: 'You can only edit your own products' });
    }

    const updates = {};

    if (typeof req.body.title === 'string' && req.body.title.trim()) {
      updates.title = req.body.title.trim();
    }

    if (typeof req.body.description === 'string' && req.body.description.trim()) {
      updates.description = req.body.description.trim();
    }

    if (typeof req.body.category === 'string' && req.body.category.trim()) {
      updates.category = req.body.category.trim();
    }

    if (req.body.price !== undefined) {
      const normalizedPrice = normalizePrice(req.body.price);
      if (normalizedPrice === null) {
        return res.status(400).json({ error: 'Invalid price' });
      }
      updates.price = normalizedPrice;
    }

    if (req.body.status !== undefined) {
      if (!allowedStatus.has(req.body.status)) {
        return res.status(400).json({ error: 'Invalid status. Use draft or published' });
      }
      updates.status = req.body.status;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    await product.update(updates);
    return res.json(product);
  } catch (error) {
    console.error('Update product error:', error);
    return res.status(500).json({ error: 'Failed to update product' });
  }
});

router.delete('/:id', authRequired, ownerOnly, async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.ownerId !== req.user.id) {
      return res.status(403).json({ error: 'You can only delete your own products' });
    }

    await product.destroy();
    return res.status(204).send();
  } catch (error) {
    console.error('Delete product error:', error);
    return res.status(500).json({ error: 'Failed to delete product' });
  }
});

router.post('/:id/images', authRequired, ownerOnly, async (req, res) => {
  try {
    const { url, type } = req.body;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'Image url is required' });
    }

    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.ownerId !== req.user.id) {
      return res.status(403).json({ error: 'You can only update your own products' });
    }

    const image = await ProductImage.create({
      url: url.trim(),
      type: typeof type === 'string' && type.trim() ? type.trim() : 'gallery',
      productId: product.id
    });

    return res.status(201).json(image);
  } catch (error) {
    console.error('Create product image error:', error);
    return res.status(500).json({ error: 'Failed to add product image' });
  }
});

export default router;
