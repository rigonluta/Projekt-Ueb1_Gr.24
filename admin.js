import { Router } from 'express';
import { fail, read, update } from './storage.js';
import { requireAdmin } from './auth.js';
import { find, isFree } from './bookings.js';

const router = Router();
router.use(requireAdmin);

router.get('/bookings', async (req, res) => res.json(await read('bookings')));

router.put('/bookings/:code', async (req, res) => {
  const { status } = req.body || {};
  if (!['confirmed', 'completed', 'cancelled'].includes(status)) throw fail(400, 'Status i panjohur.');
  await update('bookings', (bookings) => {
    const booking = find(bookings, req.params.code);
    const others = bookings.filter((b) => b !== booking);
    if (status === 'confirmed' && !isFree(others, booking.carId, booking.start, booking.end)) throw fail(409, 'Makina është zënë ndërkohë.');
    booking.status = status;
  });
  res.json({ ok: true });
});

export default router;
