const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Promo = require('../models/Promo');

router.post('/validate', [
  body('code').isString().trim().notEmpty(),
  body('subtotal').optional().isNumeric().toFloat()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ success: false, errors: errors.array() });

  const { code, subtotal = 0 } = req.body;

  try {
    const promo = await Promo.findOne({ code: code.toUpperCase() });
    if (!promo)
      return res.json({ success: false, valid: false, message: 'Invalid promo code' });

    if (promo.expiresAt && promo.expiresAt < new Date())
      return res.json({ success: false, valid: false, message: 'Promo expired' });

    if (promo.usageLimit && promo.usedCount >= promo.usageLimit)
      return res.json({ success: false, valid: false, message: 'Promo usage limit reached' });

    if (subtotal < (promo.minBookingAmount || 0))
      return res.json({ success: false, valid: false, message: `Minimum booking amount ${promo.minBookingAmount}` });

    let discount = promo.type === 'percent'
      ? (promo.value / 100) * subtotal
      : promo.value;

    discount = Math.min(discount, subtotal);

    res.json({
      success: true,
      valid: true,
      promo: {
        code: promo.code,
        type: promo.type,
        value: promo.value,
        discountAmount: Math.round(discount * 100) / 100
      }
    });
  } catch (err) {
    console.error('Promo validation error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
