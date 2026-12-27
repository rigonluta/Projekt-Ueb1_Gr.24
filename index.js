import express from 'express';
import path from 'node:path';
import cars from './cars.js';
import bookings from './bookings.js';
import admin from './admin.js';
import { login } from './auth.js';

const app = express();
app.use(express.json());
app.use('/api/cars', cars);
app.use('/api/bookings', bookings);
app.use('/api/admin', admin);
app.post('/api/login', login);

// Pas "npm run build" serveri e shfaq edhe faqen React.
app.use(express.static('dist'));
app.get('/{*path}', (req, res) => res.sendFile(path.resolve('dist/index.html')));

// Të gjitha gabimet kthehen njësoj: { error }
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Gabim në server.' : err.message });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Serveri punon te porta ${port}`));
