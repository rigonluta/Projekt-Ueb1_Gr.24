import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CarCard from './CarCard.jsx';
import { useApi } from './api.js';
import { showDate } from './dates.js';
import './browse.css';

export default function Cars() {
  const [params] = useSearchParams();
  const [start, end] = [params.get('start'), params.get('end')];
  // Me data: vetëm makinat e lira. Pa data: të gjitha.
  const { data: cars, error } = useApi(start && end ? `/bookings/available?start=${start}&end=${end}` : '/cars');
  const [filters, setFilters] = useState({ category: '', transmission: '', sort: 'up' });
  const change = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const visible = (cars || [])
    .filter((c) => c.available)
    .filter((c) => !filters.category || c.category === filters.category)
    .filter((c) => !filters.transmission || c.transmission === filters.transmission)
    .sort((a, b) => (filters.sort === 'up' ? a.pricePerDay - b.pricePerDay : b.pricePerDay - a.pricePerDay));

  return (
    <div className="wrap page">
      <h1>{start && end ? `Të lira nga ${showDate(start)} deri më ${showDate(end)}` : 'Të gjitha makinat'}</h1>
      <div className="card search">
        <label>Kategoria
          <select name="category" onChange={change}>
            <option value="">Të gjitha</option>
            {['Ekonomike', 'Kompakte', 'Sedan', 'SUV', 'Van'].map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Transmisioni
          <select name="transmission" onChange={change}><option value="">Të gjitha</option><option>Manual</option><option>Automatik</option></select>
        </label>
        <label>Renditja
          <select name="sort" onChange={change}><option value="up">Më të lirat</option><option value="down">Më të shtrenjtat</option></select>
        </label>
      </div>
      {error && <p className="error">{error}</p>}
      {cars && !visible.length && <p>Asnjë makinë nuk përputhet. Ndrysho filtrat ose datat.</p>}
      <div className="grid">{visible.map((car) => <CarCard key={car.id} car={car} search={`?${params}`} />)}</div>
    </div>
  );
}
