import { useState } from 'react';
import { api, useApi } from './api.js';
import { day, showDate } from './dates.js';

export default function AdminBookings() {
  const { data: bookings = [], error, reload } = useApi('/admin/bookings');
  const [failure, setFailure] = useState('');
  const count = (field) => bookings.filter((b) => b.status === 'confirmed' && b[field] === day(0)).length;

  async function changeStatus(code, status) {
    setFailure('');
    await api(`/admin/bookings/${code}`, 'PUT', { status }).catch((e) => setFailure(e.message));
    reload();
  }

  return (
    <>
      <h1>Rezervimet</h1>
      <p>Sot: {count('start')} marrje dhe {count('end')} kthime.</p>
      {(error || failure) && <p className="error">{error || failure}</p>}
      {!error && !bookings.length && <p>Ende nuk ka rezervime.</p>}
      {bookings.map((b) => (
        <div className="card row" key={b.code}>
          <div>
            <h3>{b.car}, {b.total} €</h3>
            <p>{showDate(b.start)} deri më {showDate(b.end)}</p>
            <p className="muted">{b.code}, {b.name}, {b.phone}</p>
          </div>
          <select aria-label={`Statusi i ${b.code}`} value={b.status} onChange={(e) => changeStatus(b.code, e.target.value)}>
            <option value="confirmed">I konfirmuar</option>
            <option value="completed">I përfunduar</option>
            <option value="cancelled">I anuluar</option>
          </select>
        </div>
      ))}
    </>
  );
}
