const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Experience = require('../models/Experience');
const Booking = require('../models/Booking');
const Promo = require('../models/Promo');

router.post('/', [
  body('experienceId').isMongoId(),
  body('slotId').isMongoId(),
  body('name').isString().trim().notEmpty(),
  body('email').isEmail(),
  body('qty').isInt({ min: 1 }),
  body('promoCode').optional().isString()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ success: false, errors: errors.array() });

  const { experienceId, slotId, name, email, phone, qty, promoCode } = req.body;
  const qtyNum = parseInt(qty, 10);

  try {
    // Update availableSeats atomically
    const updated = await Experience.findOneAndUpdate(
      {
        _id: experienceId,
        'slots._id': slotId,
        'slots.availableSeats': { $gte: qtyNum }
      },
      { $inc: { 'slots.$.availableSeats': -qtyNum } },
      { new: true }
    );

    if (!updated)
      return res.status(409).json({ success: false, message: 'Slot sold out or insufficient seats' });

    const experience = await Experience.findById(experienceId).lean();
    const slot = experience.slots.find(s => s._id.toString() === slotId);
    if (!slot)
      return res.status(404).json({ success: false, message: 'Slot not found' });

    const subtotal = experience.pricePerPerson * qtyNum;
    let discountAmount = 0;
    let promoApplied = null;

    if (promoCode) {
      const promo = await Promo.findOne({ code: promoCode.toUpperCase() });
      if (promo && (!promo.expiresAt || promo.expiresAt > new Date())
        && (!promo.usageLimit || promo.usedCount < promo.usageLimit)
        && subtotal >= (promo.minBookingAmount || 0)) {
        discountAmount = promo.type === 'percent'
          ? (promo.value / 100) * subtotal
          : promo.value;
        discountAmount = Math.min(discountAmount, subtotal);
        promoApplied = { code: promo.code, discountAmount };
        promo.usedCount = (promo.usedCount || 0) + 1;
        await promo.save();
      }
    }

    const totalAmount = Math.round((subtotal - discountAmount) * 100) / 100;

    const booking = await Booking.create({
      experience: experienceId,
      slotId,
      name,
      email,
      phone,
      qty: qtyNum,
      pricePerPerson: experience.pricePerPerson,
      promo: promoApplied,
      totalAmount,
      status: 'CONFIRMED'
    });

    res.json({ success: true, data: booking });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ success: false, message: 'Server error: ' + err.message });
  }
});

module.exports = router;
