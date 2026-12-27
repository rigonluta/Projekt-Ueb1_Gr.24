import { useState } from 'react';
import { api, useApi } from './api.js';

const NEW = { brand: '', model: '', year: 2026, category: 'Kompakte', transmission: 'Manual', fuel: 'Benzinë', seats: 5, pricePerDay: 30, color: '#2f6fd0', image: '' };
const LABELS = { brand: 'Marka', model: 'Modeli', year: 'Viti', category: 'Kategoria', transmission: 'Transmisioni', fuel: 'Karburanti', seats: 'Ulëse', pricePerDay: 'Çmimi në ditë (€)', color: 'Ngjyra', image: 'Foto (adresa, opsionale)' };
const OPTIONS = { category: ['Ekonomike', 'Kompakte', 'Sedan', 'SUV', 'Van'], transmission: ['Manual', 'Automatik'], fuel: ['Benzinë', 'Naftë', 'Hibrid', 'Elektrik'] };

export default function AdminCars() {
  const { data: cars = [], reload } = useApi('/cars');
  const [form, setForm] = useState(null); // makina që po shtohet ose ndryshohet
  const [error, setError] = useState('');

  async function send(path, method, body) {
    setError('');
    try {
      await api(path, method, body);
      setForm(null);
      reload();
    } catch (e) {
      setError(e.message);
    }
  }
  function save(event) {
    event.preventDefault();
    send(form.id ? `/cars/${form.id}` : '/cars', form.id ? 'PUT' : 'POST', form);
  }
  const remove = (car) => confirm(`Ta fshij ${car.brand} ${car.model}?`) && send(`/cars/${car.id}`, 'DELETE');

  function input(key) {
    const props = { value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) };
    if (OPTIONS[key]) return <select {...props}>{OPTIONS[key].map((o) => <option key={o}>{o}</option>)}</select>;
    return <input {...props} type={key === 'color' ? 'color' : typeof NEW[key] === 'number' ? 'number' : 'text'} required={key !== 'image'} />;
  }

  return (
    <>
      <h1>Makinat</h1>
      {error && <p className="error">{error}</p>}
      {form ? (
        <form className="card car-form" onSubmit={save}>
          {Object.keys(LABELS).map((key) => <label key={key}>{LABELS[key]}{input(key)}</label>)}
          <button>Ruaj makinën</button>
          <button type="button" onClick={() => setForm(null)}>Anulo</button>
        </form>
      ) : <button onClick={() => setForm(NEW)}>Shto makinë</button>}
      {cars.map((car) => (
        <div className="card row" key={car.id}>
          <h3>{car.brand} {car.model}, {car.pricePerDay} €</h3>
          <div className="row">
            <button onClick={() => send(`/cars/${car.id}`, 'PUT', { ...car, available: !car.available })}>{car.available ? 'Çaktivizo' : 'Aktivizo'}</button>
            <button onClick={() => setForm(car)}>Ndrysho</button>
            <button onClick={() => remove(car)}>Fshi</button>
          </div>
        </div>
      ))}
    </>
  );
}
