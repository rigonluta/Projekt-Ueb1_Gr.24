import { useNavigate } from 'react-router-dom';
import CarArt from './CarArt.jsx';
import CarCard from './CarCard.jsx';
import { useApi } from './api.js';
import { day } from './dates.js';
import './browse.css';

export default function Home() {
  const navigate = useNavigate();
  const { data: cars = [], error } = useApi('/cars');

  function search(event) {
    event.preventDefault();
    navigate(`/makinat?${new URLSearchParams(new FormData(event.target))}`);
  }

  return (
    <>
      <section className="hero">
        <div className="wrap hero-sign">
          <h1>Ti zgjedh rrugën, makina të pret gati</h1>
          <p>Rezervo pa llogari. Paguan kur e merr makinën.</p>
          <CarArt car={{ brand: 'Udha', model: 'SUV', category: 'SUV', color: '#ffc629' }} />
        </div>
        <div className="road" />
      </section>
      <div className="wrap page">
        <form className="card search" onSubmit={search}>
          <label>Marrja<input type="date" name="start" required min={day(0)} defaultValue={day(1)} /></label>
          <label>Kthimi<input type="date" name="end" required min={day(1)} defaultValue={day(4)} /></label>
          <button>Shfaq makinat</button>
        </form>
        <h2>Makina që merren më shpesh</h2>
        {error && <p className="error">{error}</p>}
        <div className="grid">{cars.filter((c) => c.available).slice(2, 5).map((car) => <CarCard key={car.id} car={car} />)}</div>
      </div>
    </>
  );
}
