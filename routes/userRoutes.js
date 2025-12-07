const express = require('express');
const router = express.Router();
const User = require('../models/userModel');


const isValidPhone = (phone) => /^\d{10}$/.test(phone);

// POST /users ➜ create or update user
router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, phoneNumber } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !phoneNumber) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Validate phone number length
    if (!isValidPhone(phoneNumber)) {
      return res.status(400).json({ error: 'Phone number must be 10 digits' });
    }

    // Check if user exists
    let user = await User.findOne({ phoneNumber });

    if (user) {
      // Increment visit count for returning user
      user.visitCount += 1;
      await user.save();
      return res.json(user);
    } else {
      // Create new user
      user = new User({ firstName, lastName, phoneNumber, visitCount: 1 });
      await user.save();
      return res.json(user);
    }
  } catch (err) {
    console.error('Error saving user:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
