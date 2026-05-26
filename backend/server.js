require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const profileRoutes = require('./routes/profileRoutes');
const photoshootRoutes = require('./routes/photoshootRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const styleTagRoutes = require('./routes/styleTagRoutes');
const showcaseRoutes = require('./routes/showcaseRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/photocollab';

app.use(cors());
app.use(express.json({ limit: '8mb' }));

app.get('/', (req, res) => {
  res.json({ message: 'PhotoCollab API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/photoshoots', photoshootRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/style-tags', styleTagRoutes);
app.use('/api/showcases', showcaseRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`PhotoCollab API running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
  });
