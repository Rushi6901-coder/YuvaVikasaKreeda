import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Landing = () => {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.glass-card').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <section className="hero">
        <div className="container animate-fade-in">
          <h1>Empowering the Next Generation<br />of <span style={{ color: 'var(--primary)' }}>Athletes</span></h1>
          <p>A comprehensive platform connecting players, coaches, and administrators to streamline sports development and performance tracking.</p>
          <div className="hero-btns">
            <Link to="/login" className="btn btn-primary">Get Started</Link>
            <a href="#features" className="btn btn-outline" style={{ marginLeft: '1rem' }}>Learn More</a>
          </div>

          <div className="hero-stats">
            <div className="stat-item glass-card">
              <h3>500+</h3>
              <p>Active Players</p>
            </div>
            <div className="stat-item glass-card">
              <h3>50+</h3>
              <p>Certified Coaches</p>
            </div>
            <div className="stat-item glass-card">
              <h3>20+</h3>
              <p>Sports Academies</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Us?</h2>
            <p style={{ color: 'var(--text-muted)' }}>Everything you need to manage sports development in one place.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card glass-card">
              <div className="feature-icon" style={{ color: 'var(--primary)' }}>
                <i className="fa-solid fa-users-gear"></i>
              </div>
              <h3>Admin Management</h3>
              <p style={{ color: 'var(--text-muted)' }}>Effortlessly manage users, approve coaches, and oversee the entire sports ecosystem.</p>
            </div>
            <div className="feature-card glass-card">
              <div className="feature-icon" style={{ color: 'var(--success)' }}>
                <i className="fa-solid fa-clipboard-user"></i>
              </div>
              <h3>Coach Tools</h3>
              <p style={{ color: 'var(--text-muted)' }}>Create training schedules, manage squads, and track player performance metrics.</p>
            </div>
            <div className="feature-card glass-card">
              <div className="feature-icon" style={{ color: 'var(--warning)' }}>
                <i className="fa-solid fa-person-running"></i>
              </div>
              <h3>Player Growth</h3>
              <p style={{ color: 'var(--text-muted)' }}>Access training plans, view personal stats, and track your journey to becoming a pro.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Landing;
