/**
 * Script to create the first admin user
 * 
 * Usage:
 * 1. Set ALLOW_REGISTRATION=true in .env.local
 * 2. Run: npx tsx scripts/create-admin.ts
 * 3. Enter admin details when prompted
 */

import connectDB from '../lib/db';
import User from '../models/User';
import { hashPassword } from '../lib/auth';

async function createAdmin() {
  try {
    await connectDB();
    console.log('Connected to database');

    // You can modify these values or make them interactive
    const email = process.argv[2] || 'admin@example.com';
    const password = process.argv[3] || 'admin123';
    const name = process.argv[4] || 'Admin User';

    // Check if admin already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log(`User with email ${email} already exists!`);
      process.exit(1);
    }

    // Create admin user
    const hashedPassword = await hashPassword(password);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'admin',
    });

    console.log('\n✅ Admin user created successfully!');
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    console.log(`Role: ${user.role}`);
    console.log('\n⚠️  Remember to set ALLOW_REGISTRATION=false after creating your admin!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
}

createAdmin();

