// Nise me: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatePrice, overlaps } from './bookings.js';

const booked = { start: '2027-01-10', end: '2027-01-15' };

test('datat që përplasen', () => {
  assert.equal(overlaps('2027-01-12', '2027-01-20', booked), true);
  assert.equal(overlaps('2027-01-15', '2027-01-18', booked), false); // merret ditën kur kthehet
});

test('çmimi me dhe pa zbritje', () => {
  assert.deepEqual(calculatePrice(30, '2027-01-10', '2027-01-13'), { days: 3, total: 90 });
  assert.deepEqual(calculatePrice(30, '2027-01-10', '2027-01-17'), { days: 7, total: 189 });
});
