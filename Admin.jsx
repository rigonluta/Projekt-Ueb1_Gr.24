import { useState } from 'react';
import { api } from './api.js';
import AdminBookings from './AdminBookings.jsx';
import AdminCars from './AdminCars.jsx';
import './admin.css';

export default function Admin() {
  const [token, setToken] = useState(sessionStorage.getItem('token'));
  const [tab, setTab] = useState('bookings');
  const [error, setError] = useState('');

  async function login(event) {
    event.preventDefault();
    try {
      const { token } = await api('/login', 'POST', { password: event.target.password.value });
      sessionStorage.setItem('token', token);
      setToken(token);
    } catch (e) {
      setError(e.message);
    }
  }
  function logout() {
    sessionStorage.removeItem('token');
    setToken(null);
    setError('');
  }

  if (!token) {
    return (
      <form className="wrap page card" onSubmit={login}>
        <h1>Hyrja e stafit</h1>
        <label>Fjalëkalimi<input type="password" name="password" required /></label>
        {error && <p className="error">{error}</p>}
        <button>Hyr</button>
      </form>
    );
  }
  return (
    <div className="wrap page">
      <div className="row">
        <button onClick={() => setTab('bookings')} disabled={tab === 'bookings'}>Rezervimet</button>
        <button onClick={() => setTab('cars')} disabled={tab === 'cars'}>Makinat</button>
        <button onClick={logout}>Dil</button>
      </div>
      {tab === 'bookings' ? <AdminBookings /> : <AdminCars />}
    </div>
  );
}
