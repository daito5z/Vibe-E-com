const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(morgan('dev'));

// connect DB
connectDB();

// Attach user if x-username header or body/query provides it
const { attachUser } = require('./middleware/authMiddleware');
app.use(attachUser);

// Routes
app.use('/api/users', require('./routes/users'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/checkout', require('./routes/checkout'));
app.use('/api/receipts', require('./routes/receipts'));

// Health
app.get('/', (req, res) => res.json({ ok: true, message: 'Mock E-com backend' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));

