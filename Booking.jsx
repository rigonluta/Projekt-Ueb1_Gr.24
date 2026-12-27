import { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { api, useApi } from './api.js';
import { day } from './dates.js';

export default function Booking() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    start: params.get('start') || day(1), end: params.get('end') || day(4), name: '', email: '', phone: '',
  });
  const [error, setError] = useState('');
  const { data: car } = useApi(`/cars/${id}`);
  const price = useApi(`/bookings/price?carId=${id}&start=${form.start}&end=${form.end}`);

  // I njëjti funksion për të gjitha fushat.
  const field = (name, label, type) => (
    <label>{label}
      <input type={type} required value={form[name]} min={type === 'date' ? day(0) : undefined}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
    </label>
  );

  async function submit(event) {
    event.preventDefault();
    try {
      const { code } = await api('/bookings', 'POST', { ...form, carId: id });
      navigate(`/rezervimi-im?kodi=${code}`);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form className="wrap page card" onSubmit={submit}>
      <h1>Rezervo {car?.brand} {car?.model}</h1>
      {field('start', 'Marrja', 'date')}
      {field('end', 'Kthimi', 'date')}
      {field('name', 'Emri dhe mbiemri', 'text')}
      {field('email', 'Email', 'email')}
      {field('phone', 'Telefoni', 'tel')}
      {price.data && <p>{price.data.days} ditë, gjithsej <strong>{price.data.total} €</strong></p>}
      {(error || price.error) && <p className="error">{error || price.error}</p>}
      <button disabled={!price.data}>Konfirmo rezervimin</button>
    </form>
  );
}
