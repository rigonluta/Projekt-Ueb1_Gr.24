import { Link, useLocation, useParams } from 'react-router-dom';
import CarArt from './CarArt.jsx';
import { useApi } from './api.js';
import './browse.css';

export default function CarDetails() {
  const { id } = useParams();
  const { search } = useLocation();
  const { data: car, error } = useApi(`/cars/${id}`);
  if (!car) return <p className="wrap page">{error || 'Duke u hapur…'}</p>;

  return (
    <div className="wrap page two">
      <div className="card"><CarArt car={car} /></div>
      <div className="card">
        <h1>{car.brand} {car.model}</h1>
        <p><strong>{car.pricePerDay} €</strong> në ditë, 10% zbritje nga 7 ditë</p>
        <p>Viti {car.year}, {car.category}</p>
        <p>{car.transmission}, {car.fuel.toLowerCase()}, {car.seats} ulëse</p>
        {car.available ? <Link className="btn" to={`/rezervo/${id}${search}`}>Rezervo këtë makinë</Link> : <p>Përkohësisht jashtë përdorimit.</p>}
      </div>
    </div>
  );
}
