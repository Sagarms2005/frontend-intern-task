const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// AUTH ROUTES
app.use('/api/auth', authRoutes);

// PROFILE ROUTE (THIS WAS MISSING / WRONG)
app.use('/api', profileRoutes);
const taskRoutes = require('./routes/taskRoutes');
app.use('/api', taskRoutes);


module.exports = app;
