// index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const userModel = require('./models/userModel');
const app = express();

// const __dirname = __dirname;

// Middlewares
app.use(cors());
app.use(express.json());


// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const userRoutes = require('./routes/userRoutes');
app.use('/users', userRoutes);

const orderRoutes = require('./routes/orderRoutes');
app.use('/orders', orderRoutes);

// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes
app.get('/', (req, res) => {
  res.send('Welcome to DineEase Backend!');
});

// user route example…
// app.post('/createusers', /* … */);
// app.post('/createusers', (req, res) => {
//   // You can access user data from req.body
//   console.log(req.body);
//   res.send('User created!');
// });

app.post('/createusers', async (req, res) => {
  try {
    const { firstName, lastName, phoneNumber } = req.body;

    // Validate phone number (must be 10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      return res.status(400).json({ message: 'Phone number must be 10 digits' });
    }

    // Check if user already exists
    let user = await userModel.findOne({ phoneNumber });

    if (user) {
      // User already exists -> increase visit count
      user.visitCount += 1;
      await user.save();
      return res.status(200).json({ 
        message: 'Returning user - visit count updated', 
        user 
      });
    }

    // Else, create new user
    user = new userModel({ firstName, lastName, phoneNumber });
    await user.save();

    res.status(201).json({ message: 'New user created successfully', user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Unable to create or update user', error: err });
  }
});




// ✅ Mount your menu routes here:
const menuRoutes = require('./routes/menuRoutes');
app.use('/menu', menuRoutes);   // 👈 now /menu POST/GET/PUT/DELETE handled inside menuRoutes.js




app.use('/images', express.static('public/images'));
// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
