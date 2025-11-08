// Run with: npm run seed
const axios = require('axios');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/db');
const Product = require('../models/Product');
const User = require('../models/User');

dotenv.config();

async function seed() {
  await connectDB();

  // create admin user if not exists
  const adminUsername = 'admin';
  const adminPassword = 'admin123';
  const existingAdmin = await User.findOne({ username: adminUsername });
  if (!existingAdmin) {
    const admin = new User({ username: adminUsername, password: adminPassword, role: 'admin' });
    await admin.save();
    console.log('Admin user created:', adminUsername, adminPassword);
  } else {
    console.log('Admin exists:', adminUsername);
  }

  // Seed products from fake store API if no products exist
  const count = await Product.countDocuments();
  if (count === 0) {
    try {
      const FAKE = process.env.FAKE_STORE_API || 'https://fakestoreapi.com/products';
      const res = await axios.get(FAKE);
      const products = res.data;
      const docs = products.map(p => ({
        title: p.title,
        description: p.description,
        price: p.price,
        image: p.image,
        source: 'fakestore'
      }));
      await Product.insertMany(docs);
      console.log('Seeded products from Fake Store API:', docs.length);
    } catch (err) {
      console.error('Failed to fetch from Fake Store API, creating sample products', err);
      const sample = [
        { title: 'Vibe T-Shirt', price: 499, description: 'Comfortable cotton tee', source: 'seed' },
        { title: 'Vibe Hoodie', price: 1299, description: 'Cozy hoodie for winter', source: 'seed' },
        { title: 'Vibe Cap', price: 299, description: 'Stylish cap', source: 'seed' }
      ];
      await Product.insertMany(sample);
      console.log('Seeded sample products:', sample.length);
    }
  } else {
    console.log('Products already seeded. Count:', count);
  }

  mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error('Seed failed', err);
  process.exit(1);
});

