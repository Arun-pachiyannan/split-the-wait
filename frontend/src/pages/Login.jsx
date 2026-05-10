import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/login', form);
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh', padding: '24px' }}>
      {/* Logo */}
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <div style={{ fontSize: 52, marginBottom: 8 }}>🏍️</div>
        <h1 style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 26, color: '#1A1A1A' }}>Split The Wait</h1>
        <p style={{ color: '#666', marginTop: 6, fontSize: 15 }}>Share cost. Save time. Connect villages.</p>
      </div>

      {/* Form */}
      <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 8px 30px rgba(0,0,0,0.10)' }}>
        <h2 style={{ fontFamily: 'Poppins', fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Welcome Back</h2>

        {error && (
          <div style={{ background: '#FFEBEE', color: '#c62828', padding: '12px 16px', borderRadius: 10, marginBottom: 16, fontSize: 14 }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>📱 Mobile Number</label>
            <input
              type="tel" placeholder="10-digit mobile number"
              value={form.phone} maxLength={10}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              required
            />
          </div>
          <div className="input-group">
            <label>🔒 Password</label>
            <input
              type="password" placeholder="Your password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: 8 }}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, color: '#666', fontSize: 14 }}>
          New here? <Link to="/register" style={{ color: '#2E7D32', fontWeight: 700 }}>Create Account</Link>
        </p>
      </div>
    </div>
  );
}
