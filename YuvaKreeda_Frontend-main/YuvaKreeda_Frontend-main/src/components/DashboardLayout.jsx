import { Link } from 'react-router-dom';

const DashboardLayout = ({ role, user, sidebarItems, children }) => {
  return (
    <>
      <nav className="navbar">
        <div className="container nav-content" style={{ maxWidth: '100%', padding: '0 2rem' }}>
          <Link to="/" className="logo">YuvaKreedaVikasa <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 400 }}>| {role}</span></Link>
          <div className="nav-links">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 600 }}>{user.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user.title}</div>
              </div>
              <div style={{ width: '40px', height: '40px', background: user.color || 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <i className={`fa-solid ${user.icon || 'fa-user'}`}></i>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        <aside className="sidebar">
          <ul className="sidebar-menu">
            {sidebarItems.map((item, index) => (
              <li key={index}>
                <a href="#" className={item.active ? 'active' : ''}>
                  <i className={`fa-solid ${item.icon}`}></i> {item.label}
                </a>
              </li>
            ))}
            <li style={{ marginTop: '2rem' }}>
              <Link to="/" style={{ color: 'var(--danger)' }}>
                <i className="fa-solid fa-right-from-bracket"></i> Logout
              </Link>
            </li>
          </ul>
        </aside>

        <main className="main-content animate-fade-in">
          {children}
        </main>
      </div>
    </>
  );
};

export default DashboardLayout;
