
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="navbar" style={{
      background: scrolled ? 'rgba(15, 23, 42, 0.95)' : 'rgba(15, 23, 42, 0.8)',
      boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.1)' : 'none'
    }}>
      <div className="container nav-content">
        <Link to="/" className="logo">YuvaKreedaVikasa</Link>
        <div className="nav-links">
          <a href="#features">Features</a>
          <Link to="/about">About</Link>
          <a href="#contact">Contact</a>
          <Link to="/login" className="btn btn-primary">Login / Register</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
