import axios from "axios";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { registerUser } from '../services/authService';

const Register = () => {
  const [role, setRole] = useState('PLAYER');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpMsg, setOtpMsg] = useState('');

  const navigate = useNavigate();

  // ---------------------------
  // VALIDATION
  // ---------------------------
  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

    if (!formData.name.trim()) newErrors.name = 'Full Name is required';

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) newErrors.email = 'Invalid email format';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (!passwordRegex.test(formData.password))
      newErrors.password = 'Password must be 8+ characters with letters & numbers';

    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';

    //  If OTP is not verified
    if (!otpVerified) newErrors.otp = 'Please verify your email with OTP';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------------------------
  // SEND OTP
  // ---------------------------
  const sendOtp = async () => {
    if (!formData.email) {
      setErrors({ ...errors, email: 'Email is required to send OTP' });
      return;
    }
    try {
      const res = await axios.post("http://localhost:8080/users/otp/send", {
        email: formData.email,
      });

      setOtpSent(true);
      setOtpMsg("OTP sent to your email!");
      toast.success("OTP sent to your email!");
    } catch (err) {
      console.error(err);
      setOtpMsg("Failed to send OTP.");
      toast.error("Failed to send OTP.");
    }
  };

  // ---------------------------
  // VERIFY OTP
  // ---------------------------
  const verifyOtp = async () => {
    try {
      const res = await axios.post("http://localhost:8080/users/otp/verify", {
        email: formData.email,
        otp: otp,
      });

      if (res.data.message === "OTP verified") {   // <--- access message field
        setOtpVerified(true);
        setOtpMsg("Email verified successfully!");
        toast.success("Email verified successfully!");
      } else {
        setOtpVerified(false);
        setOtpMsg(res.data.message || "Invalid OTP. Try again.");
        toast.error(res.data.message || "Invalid OTP. Try again.");
      }
    } catch (err) {
      console.error(err);
      setOtpVerified(false);
      setOtpMsg("OTP verification failed.");
      toast.error("OTP verification failed.");
    }
  };


  // ---------------------------
  // SUBMIT REGISTRATION
  // ---------------------------
  const handleRegister = async (e) => {
    e.preventDefault();

    if (validate()) {
      try {
        const payload = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: role
        };

        await registerUser(payload);
        toast.success("Registration successful!");
        setTimeout(() => navigate('/login'), 1500);

      } catch (err) {
        console.error("Registration failed", err);
        setApiError('Registration failed. Please try again.');
        toast.error('Registration failed. Please try again.');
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
      <div className="glass-card login-card animate-fade-in" style={{ width: '100%', maxWidth: '450px' }}>

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 className="logo" style={{ marginBottom: '0.5rem' }}>YuvaKreedaVikasa</h2>
          <p style={{ color: 'var(--text-muted)' }}>Create your account to get started.</p>
        </div>

        {/* Role Tabs */}
        <div className="role-tabs" style={{
          display: 'flex',
          marginBottom: '2rem',
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '0.5rem',
          borderRadius: '50px'
        }}>
          <div className={`role-tab ${role === 'COACH' ? 'active' : ''}`}
            onClick={() => setRole('COACH')}
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '0.5rem',
              borderRadius: '50px',
              cursor: 'pointer',
              color: role === 'COACH' ? 'white' : 'var(--text-muted)',
              background: role === 'COACH' ? 'var(--primary)' : 'transparent',
              fontWeight: role === 'COACH' ? '600' : 'normal',
              transition: 'all 0.3s'
            }}>Coach</div>

          <div className={`role-tab ${role === 'PLAYER' ? 'active' : ''}`}
            onClick={() => setRole('PLAYER')}
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '0.5rem',
              borderRadius: '50px',
              cursor: 'pointer',
              color: role === 'PLAYER' ? 'white' : 'var(--text-muted)',
              background: role === 'PLAYER' ? 'var(--primary)' : 'transparent',
              fontWeight: role === 'PLAYER' ? '600' : 'normal',
              transition: 'all 0.3s'
            }}>Player</div>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister}>

          {/* Name */}
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div style={{ position: 'relative' }}>
              <i className="fa-solid fa-user" style={{
                position: 'absolute', left: '1rem', top: '1rem',
                color: 'var(--text-muted)'
              }}></i>
              <input
                type="text"
                className="form-control"
                placeholder="John Doe"
                style={{ paddingLeft: '3rem', borderColor: errors.name ? 'var(--danger)' : '' }}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            {errors.name && <span style={{ color: 'var(--danger)' }}>{errors.name}</span>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <i className="fa-solid fa-envelope" style={{
                position: 'absolute', left: '1rem', top: '1rem',
                color: 'var(--text-muted)'
              }}></i>
              <input
                type="email"
                className="form-control"
                placeholder="name@example.com"
                style={{ paddingLeft: '3rem', borderColor: errors.email ? 'var(--danger)' : '' }}
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  setOtpVerified(false);
                  setOtpSent(false);
                }}
              />
            </div>
            {errors.email && <span style={{ color: 'var(--danger)' }}>{errors.email}</span>}
          </div>

          {/* OTP Section */}
          {formData.email && (
            <div className="form-group">
              {!otpSent ? (
                <button type="button"
                  onClick={sendOtp}
                  className="btn btn-outline"
                  style={{ width: "100%", marginTop: "5px" }}>
                  Send OTP
                </button>
              ) : (
                <>
                  <input
                    type="text"
                    placeholder="Enter OTP"
                    className="form-control"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    style={{ marginTop: "5px" }}
                  />

                  <button type="button"
                    onClick={verifyOtp}
                    className="btn btn-primary"
                    style={{ width: "100%", marginTop: "10px" }}>
                    Verify OTP
                  </button>

                  <button type="button"
                    onClick={sendOtp}
                    className="btn btn-outline"
                    style={{ width: "100%", marginTop: "10px" }}>
                    Resend OTP
                  </button>

                  {otpMsg && (
                    <p style={{ color: otpVerified ? 'green' : 'var(--danger)', marginTop: '0.5rem' }}>
                      {otpMsg}
                    </p>
                  )}
                </>
              )}
            </div>
          )}

          {/* Password */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              style={{ borderColor: errors.password ? 'var(--danger)' : '' }}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
            {errors.password && <span style={{ color: 'var(--danger)' }}>{errors.password}</span>}
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              style={{ borderColor: errors.confirmPassword ? 'var(--danger)' : '' }}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            />
            {errors.confirmPassword && <span style={{ color: 'var(--danger)' }}>{errors.confirmPassword}</span>}
          </div>

          {/* T&C */}
          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" required />
              <span>I agree to the <a href="#" style={{ color: 'var(--primary)' }}>Terms & Conditions</a></span>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!otpVerified}
            className="btn btn-primary"
            style={{ width: '100%', opacity: otpVerified ? 1 : 0.5 }}
          >
            Create Account
          </button>

        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)' }}>Login here</Link>
        </div>
        <ToastContainer />
      </div>
    </div>
  );
};

export default Register;
