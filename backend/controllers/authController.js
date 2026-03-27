const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Admin Login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Please provide username and password' });
    }

    // Find or create admin user
    let user = await User.findOne({ username });
    
    if (!user) {
      // Create default admin on first login attempt
      const newUser = new User({
        username: process.env.ADMIN_USERNAME || 'Sys.Admin',
        password: process.env.ADMIN_PASSWORD || 'ABT986',
        role: 'admin'
      });
      await newUser.save();
      user = newUser;
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({ 
      success: true,
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Verify Token
exports.verify = (req, res) => {
  try {
    res.json({ 
      success: true,
      user: req.user 
    });
  } catch (error) {
    res.status(401).json({ message: 'Unauthorized' });
  }
};
