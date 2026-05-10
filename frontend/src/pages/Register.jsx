import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: '', phone: '', password: '', bikeModel: '', upiId: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/register', form);
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container" style={{ padding: '32px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{ fontSize: 44, marginBottom: 6 }}>🏍️</div>
        <h1 style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 22 }}>Create Account</h1>
        <p style={{ color: '#666', fontSize: 14, marginTop: 4 }}>Join the ride-sharing community</p>
      </div>

      <div style={{ background: 'white', borderRadius: 20, padding: 24, boxShadow: '0 8px 30px rgba(0,0,0,0.10)' }}>
        {error && (
          <div style={{ background: '#FFEBEE', color: '#c62828', padding: '12px 16px', borderRadius: 10, marginBottom: 16, fontSize: 14 }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>👤 Full Name</label>
            <input placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="input-group">
            <label>📱 Mobile Number</label>
            <input type="tel" placeholder="10-digit number" maxLength={10} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
          </div>
          <div className="input-group">
            <label>🔒 Password</label>
            <input type="password" placeholder="Min 6 characters" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>
          <div className="input-group">
            <label>🏍️ Bike Model <span style={{ color: '#999', fontWeight: 400 }}>(optional)</span></label>
            <input placeholder="e.g. Hero Splendor" value={form.bikeModel} onChange={e => setForm({ ...form, bikeModel: e.target.value })} />
          </div>
          <div className="input-group">
            <label>💳 UPI ID <span style={{ color: '#999', fontWeight: 400 }}>(optional)</span></label>
            <input placeholder="yourname@upi" value={form.upiId} onChange={e => setForm({ ...form, upiId: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: 8 }}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, color: '#666', fontSize: 14 }}>
          Already have an account? <Link to="/login" style={{ color: '#2E7D32', fontWeight: 700 }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
