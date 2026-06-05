import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { loginUser } from '../services/authService';

const Login = () => {
  const [role, setRole] = useState('admin'); // Keep admin as default or change to PLAYER if preferred
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const response = await loginUser({ email: formData.email, password: formData.password });
        // Store user info
        localStorage.setItem('user', JSON.stringify(response));
        console.log("Login success", response);

        // Show success toast
        toast.success(`Welcome back, ${response.name}!`, {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });

        // Navigate based on role from response
        const userRole = response.role; // Role from backend (e.g., "PLAYER", "ADMIN")

        setTimeout(() => {
          if (userRole === 'ADMIN') navigate('/dashboard/admin');
          else if (userRole === 'COACH') navigate('/dashboard/coach');
          else if (userRole === 'PLAYER') navigate('/dashboard/player');
          else navigate('/'); // Fallback
        }, 500);
      } catch (err) {
        console.error("Login failed", err);
        setApiError('Login failed. Please check your credentials.');
        toast.error('Login failed. Please check your credentials.', {
          position: "top-right",
          autoClose: 3000,
        });
      }
    }
  };

  return (
    <div className="login-container" style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at center, rgba(67, 97, 238, 0.1), transparent 70%)'
    }}>
      <div className="glass-card login-card animate-fade-in" style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 className="logo" style={{ marginBottom: '0.5rem' }}>YuvaKreedaVikasa</h2>
          <p style={{ color: 'var(--text-muted)' }}>Welcome back! Please login to continue.</p>
        </div>

        <div className="role-tabs" style={{
          display: 'flex',
          marginBottom: '2rem',
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '0.5rem',
          borderRadius: '50px'
        }}>
          {/* ... tabs ... */}
          <div className={`role-tab ${role === 'admin' ? 'active' : ''}`}
            onClick={() => setRole('admin')}
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '0.5rem',
              borderRadius: '50px',
              cursor: 'pointer',
              color: role === 'admin' ? 'white' : 'var(--text-muted)',
              background: role === 'admin' ? 'var(--primary)' : 'transparent',
              fontWeight: role === 'admin' ? '600' : 'normal',
              transition: 'all 0.3s'
            }}>Admin</div>
          <div className={`role-tab ${role === 'coach' ? 'active' : ''}`}
            onClick={() => setRole('coach')}
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '0.5rem',
              borderRadius: '50px',
              cursor: 'pointer',
              color: role === 'coach' ? 'white' : 'var(--text-muted)',
              background: role === 'coach' ? 'var(--primary)' : 'transparent',
              fontWeight: role === 'coach' ? '600' : 'normal',
              transition: 'all 0.3s'
            }}>Coach</div>
          <div className={`role-tab ${role === 'player' ? 'active' : ''}`}
            onClick={() => setRole('player')}
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '0.5rem',
              borderRadius: '50px',
              cursor: 'pointer',
              color: role === 'player' ? 'white' : 'var(--text-muted)',
              background: role === 'player' ? 'var(--primary)' : 'transparent',
              fontWeight: role === 'player' ? '600' : 'normal',
              transition: 'all 0.3s'
            }}>Player</div>
        </div>

        {apiError && <div style={{ color: 'var(--danger)', textAlign: 'center', marginBottom: '1rem' }}>{apiError}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <i className="fa-solid fa-envelope" style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-muted)' }}></i>
              <input
                type="email"
                className="form-control"
                placeholder="name@example.com"
                style={{ paddingLeft: '3rem', borderColor: errors.email ? 'var(--danger)' : '' }}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            {errors.email && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.2rem', display: 'block' }}>{errors.email}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <i className="fa-solid fa-lock" style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-muted)' }}></i>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                style={{ paddingLeft: '3rem', borderColor: errors.password ? 'var(--danger)' : '' }}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
            {errors.password && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.2rem', display: 'block' }}>{errors.password}</span>}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            <label style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" style={{ color: 'var(--primary)' }}>Forgot Password?</a>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign In</button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--primary)' }}>Register here</Link>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;
