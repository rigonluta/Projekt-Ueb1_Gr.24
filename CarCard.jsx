import { Link } from 'react-router-dom';
import CarArt from './CarArt.jsx';

export default function CarCard({ car, search = '' }) {
  return (
    <Link className="card car-card" to={`/makinat/${car.id}${search}`}>
      <CarArt car={car} />
      <h3>{car.brand} {car.model}</h3>
      <p className="muted">{car.category}, {car.transmission.toLowerCase()}, {car.seats} ulëse</p>
      <p><strong>{car.pricePerDay} €</strong> në ditë</p>
    </Link>
  );
}
