import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import '@fontsource-variable/overpass';
import './base.css';
import Home from './Home.jsx';
import Cars from './Cars.jsx';
import CarDetails from './CarDetails.jsx';
import Booking from './Booking.jsx';
import MyBooking from './MyBooking.jsx';
import Admin from './Admin.jsx';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <header className="navbar wrap">
        <Link to="/" className="logo"><img src="/favicon.svg" alt="" width="30" /> Udha</Link>
        <NavLink to="/makinat">Makinat</NavLink>
        <NavLink to="/rezervimi-im">Rezervimi im</NavLink>
        <button className="theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Çelët' : 'Errët'}
        </button>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/makinat" element={<Cars />} />
          <Route path="/makinat/:id" element={<CarDetails />} />
          <Route path="/rezervo/:id" element={<Booking />} />
          <Route path="/rezervimi-im" element={<MyBooking />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<h1 className="wrap page">Faqja nuk u gjet</h1>} />
        </Routes>
      </main>
      <footer>
        <div className="wrap">Udha, projekt studentor. <Link to="/admin">Për stafin</Link></div>
      </footer>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
