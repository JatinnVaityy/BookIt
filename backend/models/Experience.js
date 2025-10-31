const mongoose = require('mongoose');

const SlotSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  time: { type: String, required: true },
  totalSeats: { type: Number, required: true, min: 0 },
  availableSeats: { type: Number, required: true, min: 0 }
}, { _id: true });

const ExperienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  shortDescription: { type: String },
  longDescription: { type: String },
  pricePerPerson: { type: Number, required: true },
  images: [{ type: String }],
  location: { type: String },
  duration: { type: String },
  slots: [SlotSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Experience || mongoose.model('Experience', ExperienceSchema);
