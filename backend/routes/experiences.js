const express = require('express');
const router = express.Router();
const { param, validationResult } = require('express-validator');
const Experience = require('../models/Experience');

// Get all experiences (without slots)
router.get('/', async (req, res) => {
  try {
    const experiences = await Experience.find({}, '-slots').lean();
    res.json({ success: true, data: experiences });
  } catch (err) {
    console.error('Error fetching experiences:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get one experience (with slots)
router.get('/:id', [param('id').isMongoId()], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ success: false, errors: errors.array() });

  try {
    const experience = await Experience.findById(req.params.id).lean();
    if (!experience)
      return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, data: experience });
  } catch (err) {
    console.error('Error fetching experience:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
