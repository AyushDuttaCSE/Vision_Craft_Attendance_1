import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const usersToSeed = [
  {
    name: 'Test Student',
    email: 'student@college.edu',
    password: 'student123',
    role: 'student',
    department: 'Computer Science',
  },
  {
    name: 'Test Faculty',
    email: 'faculty@college.edu',
    password: 'faculty123',
    role: 'faculty',
    department: 'Computer Science',
  },
  {
    name: 'Test Admin',
    email: 'admin@college.edu',
    password: 'admin123',
    role: 'admin',
    department: 'Administration',
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing users
    await User.deleteMany({});
    console.log('Existing users cleared.');

    // --- NEW, MORE ROBUST METHOD ---
    // We will create and save each user individually to ensure the 'pre-save' hook fires.
    console.log('Creating new users...');
    for (const userData of usersToSeed) {
      const user = new User(userData);
      await user.save(); // The .save() method triggers the password hashing
      console.log(`- Created ${user.role}: ${user.email}`);
    }
    
    console.log('✅ Default users with hashed passwords have been created successfully!');

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
};

seedDB();