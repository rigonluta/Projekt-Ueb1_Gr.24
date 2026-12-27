import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { fail, read, update } from './storage.js';
import { requireAdmin } from './auth.js';

const router = Router();

function checkCar(body = {}) {
  const { brand, model, category, transmission, fuel, color, image = '', available = true } = body;
  const [year, seats, pricePerDay] = [Number(body.year), Number(body.seats), Number(body.pricePerDay)];
  if (!brand || !model || !category || !transmission || !fuel) throw fail(400, 'Plotëso të gjitha fushat.');
  if (!(year > 1990) || !(seats > 0) || !(pricePerDay > 0)) throw fail(400, 'Viti, ulëset dhe çmimi duhet të jenë numra të saktë.');
  return { brand, model, year, category, transmission, fuel, seats, pricePerDay, color, image, available };
}

function findCar(cars, id) {
  const car = cars.find((c) => c.id === id);
  if (!car) throw fail(404, 'Makina nuk u gjet.');
  return car;
}

router.get('/', async (req, res) => res.json(await read('cars')));
router.get('/:id', async (req, res) => res.json(findCar(await read('cars'), req.params.id)));

// Nga këtu poshtë: vetëm administratori.
router.use(requireAdmin);

router.post('/', async (req, res) => {
  const car = { id: randomUUID().slice(0, 8), ...checkCar(req.body) };
  await update('cars', (cars) => cars.push(car));
  res.status(201).json(car);
});

router.put('/:id', async (req, res) => {
  const changes = checkCar(req.body);
  res.json(await update('cars', (cars) => Object.assign(findCar(cars, req.params.id), changes)));
});

router.delete('/:id', async (req, res) => {
  const bookings = await read('bookings');
  if (bookings.some((b) => b.carId === req.params.id && b.status === 'confirmed')) {
    throw fail(409, 'Makina ka rezervime aktive.');
  }
  await update('cars', (cars) => cars.splice(cars.indexOf(findCar(cars, req.params.id)), 1));
  res.json({ ok: true });
});

export default router;