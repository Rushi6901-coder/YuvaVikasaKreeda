import { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const DashboardPlayer = () => {
  const [user, setUser] = useState({
    name: 'Loading...',
    title: 'Player',
    icon: 'fa-user',
    color: 'var(--accent)'
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser({
        name: parsedUser.name,
        title: parsedUser.sportNames ? parsedUser.sportNames.join(', ') : 'Player',
        icon: 'fa-user',
        color: 'var(--accent)'
      });
    }
  }, []);

  const sidebarItems = [
    { label: 'My Stats', icon: 'fa-chart-simple', active: true },
    { label: 'Training Schedule', icon: 'fa-calendar-days' },
    { label: 'Achievements', icon: 'fa-trophy' },
    { label: 'Profile Settings', icon: 'fa-user-gear' }
  ];

  return (
    <DashboardLayout role="Player" user={user} sidebarItems={sidebarItems}>
      <div className="dashboard-header">
        <h2>My Performance</h2>
        <button className="btn btn-outline"><i className="fa-solid fa-download"></i> Download Report</button>
      </div>

      <div className="card-grid">
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Matches Played</h3>
            <i className="fa-solid fa-baseball-bat-ball" style={{ color: 'var(--primary)', fontSize: '1.5rem' }}></i>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>15</div>
          <div style={{ color: 'var(--success)', fontSize: '0.9rem' }}>Season 2025</div>
        </div>
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Training Hours</h3>
            <i className="fa-solid fa-stopwatch" style={{ color: 'var(--warning)', fontSize: '1.5rem' }}></i>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>120h</div>
          <div style={{ color: 'var(--success)', fontSize: '0.9rem' }}><i className="fa-solid fa-arrow-up"></i> +10h this month</div>
        </div>
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Performance Score</h3>
            <i className="fa-solid fa-star" style={{ color: 'var(--accent)', fontSize: '1.5rem' }}></i>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>8.5</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Excellent</div>
        </div>
      </div>

      <div className="glass-card" style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>Performance Analytics</h3>
        <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
          {/* Mock Bar Chart */}
          <div style={{ width: '40px', height: '60%', background: 'var(--primary)', borderRadius: '4px 4px 0 0', opacity: 0.6 }}></div>
          <div style={{ width: '40px', height: '80%', background: 'var(--primary)', borderRadius: '4px 4px 0 0', opacity: 0.8 }}></div>
          <div style={{ width: '40px', height: '45%', background: 'var(--primary)', borderRadius: '4px 4px 0 0', opacity: 0.6 }}></div>
          <div style={{ width: '40px', height: '90%', background: 'var(--primary)', borderRadius: '4px 4px 0 0' }}></div>
          <div style={{ width: '40px', height: '75%', background: 'var(--primary)', borderRadius: '4px 4px 0 0', opacity: 0.8 }}></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          <span>Match 1</span><span>Match 2</span><span>Match 3</span><span>Match 4</span><span>Match 5</span>
        </div>
      </div>

      <div className="glass-card">
        <h3 style={{ marginBottom: '1.5rem' }}>Upcoming Schedule</h3>
        <div style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)', padding: '0.5rem 1rem', borderRadius: '8px', marginRight: '1rem', fontWeight: 600 }}>
            TOMORROW
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ marginBottom: '0.2rem' }}>Inter-District Match</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>City Stadium • 09:00 AM</p>
          </div>
          <button className="btn btn-outline" style={{ fontSize: '0.8rem' }}>View Lineup</button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPlayer;
