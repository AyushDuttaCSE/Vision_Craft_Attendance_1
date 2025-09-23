import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

// NOTE: In a real app, you would protect this route for admins only
router.post('/register', async (req, res) => {
  // ... your register code remains the same
});

router.post('/login', async (req, res) => {
  console.log("--- Login attempt received ---");
  const { email, password } = req.body;

  // Check if we received the email and password from the form
  if (!email || !password) {
    console.log("Error: Email or password not received from frontend.");
    return res.status(400).json({ message: "Email and password are required." });
  }
  
  console.log(`Attempting to find user with email: ${email}`);

  try {
    // Step 1: Find the user in the database
    const user = await User.findOne({ email });

    if (!user) {
      console.log(`Result: User with email ${email} NOT FOUND in the database.`);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    console.log(`Result: User FOUND. User's name is ${user.name}.`);
    console.log(`Hashed password from DB: ${user.password}`);
    console.log("Now comparing the provided password with the stored hash...");

    // Step 2: Compare the provided password with the hashed password in the database
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      console.log("Result: Password comparison FAILED. The passwords do not match.");
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    console.log("✅ Result: Password comparison SUCCEEDED.");
    console.log("Creating JWT token and sending success response.");

    // Step 3: If passwords match, create and send the token
    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("SERVER ERROR during login:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;