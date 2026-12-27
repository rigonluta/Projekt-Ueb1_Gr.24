import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from './api.js';
import { showDate } from './dates.js';

const STATUS = { confirmed: 'I konfirmuar', completed: 'I përfunduar', cancelled: 'I anuluar' };

export default function MyBooking() {
  const [params, setParams] = useSearchParams();
  const code = params.get('kodi');
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');

  // Ekzekuton kërkesën dhe e shfaq gabimin nëse ka.
  const run = (task) => { setError(''); return task().catch((e) => setError(e.message)); };
  const load = async () => setBooking(await api(`/bookings/${code}`));
  useEffect(() => { setBooking(null); if (code) run(load); }, [code]);

  function find(event) {
    event.preventDefault();
    setParams({ kodi: event.target.code.value.trim() });
  }
  function cancel(event) {
    event.preventDefault();
    const email = event.target.email.value;
    run(async () => { await api(`/bookings/${code}/cancel`, 'POST', { email }); await load(); });
  }

  return (
    <div className="wrap page">
      <h1>Rezervimi im</h1>
      <form className="card" onSubmit={find}>
        <label>Kodi i rezervimit<input name="code" required placeholder="UD-XXXXXXXX" /></label>
        <button>Gjej rezervimin</button>
      </form>
      {error && <p className="error">{error}</p>}
      {booking && (
        <div className="card">
          <h2>{booking.code}</h2>
          <p>{STATUS[booking.status]}. Ruaje këtë kod.</p>
          <p>{booking.car}, {booking.name}</p>
          <p>{showDate(booking.start)} deri më {showDate(booking.end)}</p>
          <p><strong>{booking.total} €</strong> paguhen kur e merr makinën</p>
          {booking.status === 'confirmed' && (
            <form className="card" onSubmit={cancel}>
              <label>Për anulim shkruaj emailin<input name="email" type="email" required /></label>
              <button>Anulo rezervimin</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
