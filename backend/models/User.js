import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Step 1: Define the schema for the User model.
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'faculty', 'admin'], required: true },
  department: { type: String, required: true },
});

// Step 2: Add the password-hashing logic.
// This "pre-save" hook will automatically run BEFORE a user document is saved.
userSchema.pre('save', async function (next) {
  // Only hash the password if it's new or has been changed.
  if (!this.isModified('password')) {
    return next();
  }
  // Hash the password using bcrypt.
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Step 3: Create the User model from the schema.
const User = mongoose.model('User', userSchema);

export default User;