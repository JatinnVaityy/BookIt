const mongoose = require('mongoose');

const PromoSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true },
  type: { type: String, enum: ['percent', 'flat'], required: true },
  value: { type: Number, required: true },
  expiresAt: { type: Date },
  usageLimit: { type: Number, default: null },
  usedCount: { type: Number, default: 0 },
  minBookingAmount: { type: Number, default: 0 }
});

module.exports = mongoose.models.Promo || mongoose.model('Promo', PromoSchema);
