require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const experiencesRouter = require('./routes/experiences');
const bookingsRouter = require('./routes/bookings');
const promoRouter = require('./routes/promo');

const app = express();
const PORT = process.env.PORT || 4000;
const API_BASE = process.env.API_BASE || '/api';

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use(`${API_BASE}/experiences`, experiencesRouter);
app.use(`${API_BASE}/bookings`, bookingsRouter);
app.use(`${API_BASE}/promo`, promoRouter);

app.get('/', (req, res) => res.send('BookIt backend is running ✅'));

mongoose.set('strictQuery', false);
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
  })
  .catch(err => {
    console.error('Mongo connection error:', err);
    process.exit(1);
  });
