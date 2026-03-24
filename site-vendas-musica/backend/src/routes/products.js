import { Router } from 'express';
import { Product, ProductImage, User } from '../models/index.js';
import { authRequired, ownerOnly } from '../middleware/auth.js';
import { isValidUuid, normalizeImageUrl, normalizePrice, normalizeText } from '../utils/validation.js';

const router = Router();

const allowedStatus = new Set(['draft', 'published']);
const PLAN_LIMITS = {
  start: 8,
  platinium: 30,
  premium: Number.POSITIVE_INFINITY
};

const normalizeStatus = (value, fallback = 'draft') => {
  if (typeof value !== 'string') return fallback;
  return allowedStatus.has(value) ? value : fallback;
};

const IMAGE_TYPES = new Set(['cover', 'thumbnail', 'gallery']);

const getPlanLimit = (user) => {
  const planKey = String(user?.subscriptionPlan || '').toLowerCase();
  return PLAN_LIMITS[planKey];
};

const ensureCanPublish = async (userId, currentProductId = null) => {
  const user = await User.findByPk(userId);

  if (!user) {
    return { ok: false, status: 404, error: 'User not found' };
  }

  if (String(user.subscriptionStatus || '').toLowerCase() !== 'active') {
    return {
      ok: false,
      status: 403,
      error: 'Assinatura ativa obrigatoria para publicar. Escolha um plano para anunciar.'
    };
  }

  const planLimit = getPlanLimit(user);
  if (typeof planLimit !== 'number') {
    return {
      ok: false,
      status: 403,
      error: 'Plano invalido para publicacao. Atualize sua assinatura.'
    };
  }

  if (!Number.isFinite(planLimit)) {
    return { ok: true };
  }

  const publishedCount = await Product.count({
    where: { ownerId: userId, status: 'published' }
  });

  const currentProduct = currentProductId ? await Product.findByPk(currentProductId) : null;
  const alreadyPublished = currentProduct?.status === 'published';

  if (!alreadyPublished && publishedCount >= planLimit) {
    return {
      ok: false,
      status: 403,
      error: `Seu plano permite ate ${planLimit} produtos publicados. Faça upgrade para publicar mais.`
    };
  }

  return { ok: true };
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
    if (!isValidUuid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid product id' });
    }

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
    const normalizedTitle = normalizeText(title, { minLength: 2, maxLength: 150 });
    const normalizedDescription = normalizeText(description, { minLength: 10, maxLength: 5000 });
    const normalizedCategory = normalizeText(category, { minLength: 2, maxLength: 80 });

    if (!normalizedTitle || !normalizedDescription || !normalizedCategory || price === undefined || price === null) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const parsedPrice = normalizePrice(price);
    if (parsedPrice === null) {
      return res.status(400).json({ error: 'Invalid price' });
    }

    const normalizedStatus = normalizeStatus(status, 'draft');

    if (normalizedStatus === 'published') {
      const permission = await ensureCanPublish(req.user.id);
      if (!permission.ok) {
        return res.status(permission.status).json({ error: permission.error });
      }
    }

    const product = await Product.create({
      title: normalizedTitle,
      description: normalizedDescription,
      category: normalizedCategory,
      price: parsedPrice,
      status: normalizedStatus,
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
    if (!isValidUuid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid product id' });
    }

    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.ownerId !== req.user.id) {
      return res.status(403).json({ error: 'You can only edit your own products' });
    }

    const updates = {};

    if (typeof req.body.title === 'string') {
      const normalizedTitle = normalizeText(req.body.title, { minLength: 2, maxLength: 150 });
      if (!normalizedTitle) {
        return res.status(400).json({ error: 'Invalid title' });
      }
      updates.title = normalizedTitle;
    }

    if (typeof req.body.description === 'string') {
      const normalizedDescription = normalizeText(req.body.description, { minLength: 10, maxLength: 5000 });
      if (!normalizedDescription) {
        return res.status(400).json({ error: 'Invalid description' });
      }
      updates.description = normalizedDescription;
    }

    if (typeof req.body.category === 'string') {
      const normalizedCategory = normalizeText(req.body.category, { minLength: 2, maxLength: 80 });
      if (!normalizedCategory) {
        return res.status(400).json({ error: 'Invalid category' });
      }
      updates.category = normalizedCategory;
    }

    if (req.body.price !== undefined) {
      const parsedPrice = normalizePrice(req.body.price);
      if (parsedPrice === null) {
        return res.status(400).json({ error: 'Invalid price' });
      }
      updates.price = parsedPrice;
    }

    if (req.body.status !== undefined) {
      if (!allowedStatus.has(req.body.status)) {
        return res.status(400).json({ error: 'Invalid status. Use draft or published' });
      }

      if (req.body.status === 'published') {
        const permission = await ensureCanPublish(req.user.id, product.id);
        if (!permission.ok) {
          return res.status(permission.status).json({ error: permission.error });
        }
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
    if (!isValidUuid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid product id' });
    }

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
    const normalizedUrl = normalizeImageUrl(url);

    if (!isValidUuid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid product id' });
    }

    if (!normalizedUrl) {
      return res.status(400).json({ error: 'A valid image url is required' });
    }

    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.ownerId !== req.user.id) {
      return res.status(403).json({ error: 'You can only update your own products' });
    }

    const normalizedType = String(type || 'gallery').trim().toLowerCase();
    if (!IMAGE_TYPES.has(normalizedType)) {
      return res.status(400).json({ error: 'Invalid image type. Use cover, thumbnail or gallery' });
    }

    const image = await ProductImage.create({
      url: normalizedUrl,
      type: normalizedType,
      productId: product.id
    });

    return res.status(201).json(image);
  } catch (error) {
    console.error('Create product image error:', error);
    return res.status(500).json({ error: 'Failed to add product image' });
  }
});

export default router;
