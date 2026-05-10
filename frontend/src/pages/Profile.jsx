import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ bikeModel: user?.bikeModel || '', upiId: user?.upiId || '', name: user?.name || '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const handleSave = async () => {
    setLoading(true);
    try {
      const { data } = await axios.patch('/api/users/me', form);
      updateUser(data.data);
      showToast('✅ Profile updated!');
      setEditing(false);
    } catch (err) {
      showToast('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) =>
    [1,2,3,4,5].map(i => (
      <span key={i} style={{ color: i <= Math.round(rating || 4) ? '#FFC107' : '#E0E0E0', fontSize: 20 }}>★</span>
    ));

  return (
    <div className="page-container">
      <Navbar title="MY PROFILE" showBack />
      <div style={{ padding: '24px 20px 40px' }}>

        {/* Avatar + basic info */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{
            width: 90, height: 90, borderRadius: '50%',
            background: 'linear-gradient(135deg, #2E7D32, #66BB6A)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: 800, fontSize: 38, margin: '0 auto 14px',
            boxShadow: '0 6px 20px rgba(46,125,50,0.3)',
          }}>
            {user?.name?.charAt(0) || '?'}
          </div>
          <h2 style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 22 }}>{user?.name}</h2>
          <p style={{ color: '#666', fontSize: 14, marginTop: 4 }}>📱 {user?.phone}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 2, marginTop: 8 }}>
            {renderStars(user?.rating)}
          </div>
          <p style={{ color: '#999', fontSize: 12, marginTop: 4 }}>{user?.rating?.toFixed(1) || '4.0'} / 5.0</p>
        </div>

        {/* Verification badges */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
          <div style={{
            flex: 1, padding: '14px', borderRadius: 14,
            background: user?.aadhaarVerified ? '#E8F5E9' : '#FFF3E0',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: 24, marginBottom: 4 }}>
              {user?.aadhaarVerified ? '✅' : '⏳'}
            </div>
            <p style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 12, color: user?.aadhaarVerified ? '#2E7D32' : '#E65100' }}>
              AADHAAR {user?.aadhaarVerified ? 'VERIFIED' : 'PENDING'}
            </p>
          </div>
          <div style={{ flex: 1, padding: '14px', borderRadius: 14, background: '#E3F2FD', textAlign: 'center' }}>
            <div style={{ fontSize: 24, marginBottom: 4 }}>🏍️</div>
            <p style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 12, color: '#1565C0' }}>
              {user?.bikeModel || 'NO BIKE ADDED'}
            </p>
          </div>
        </div>

        {/* Profile card */}
        <div style={{ background: 'white', borderRadius: 20, padding: 20, marginBottom: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 16 }}>Profile Details</h3>
            <button onClick={() => setEditing(!editing)} style={{
              background: editing ? '#FFEBEE' : '#E8F5E9',
              color: editing ? '#c62828' : '#2E7D32',
              border: 'none', borderRadius: 20, padding: '6px 16px',
              fontFamily: 'Poppins', fontWeight: 700, fontSize: 13, cursor: 'pointer',
            }}>
              {editing ? 'Cancel' : '✏️ Edit'}
            </button>
          </div>

          {editing ? (
            <>
              <div className="input-group">
                <label>👤 Full Name</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="input-group">
                <label>🏍️ Bike Model</label>
                <input placeholder="e.g. Hero Splendor" value={form.bikeModel} onChange={e => setForm({ ...form, bikeModel: e.target.value })} />
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label>💳 UPI ID</label>
                <input placeholder="yourname@upi" value={form.upiId} onChange={e => setForm({ ...form, upiId: e.target.value })} />
              </div>
              <button onClick={handleSave} disabled={loading} className="btn btn-primary" style={{ marginTop: 16 }}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </>
          ) : (
            <>
              {[
                ['🏍️ Bike Model', user?.bikeModel || 'Not added'],
                ['💳 UPI ID', user?.upiId || 'Not added'],
                ['📱 Phone', user?.phone],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #F0F0F0' }}>
                  <span style={{ color: '#666', fontSize: 14 }}>{label}</span>
                  <span style={{ fontWeight: 700, fontSize: 14, color: value === 'Not added' ? '#999' : '#1A1A1A' }}>{value}</span>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Quick actions */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={() => navigate('/safety')} style={{
            flex: 1, padding: '13px', borderRadius: 12,
            background: '#FFEBEE', color: '#c62828', border: 'none',
            fontFamily: 'Poppins', fontWeight: 700, cursor: 'pointer',
          }}>
            🛡️ Safety
          </button>
          <button onClick={logout} style={{
            flex: 1, padding: '13px', borderRadius: 12,
            background: '#F5F5F5', color: '#555', border: 'none',
            fontFamily: 'Poppins', fontWeight: 700, cursor: 'pointer',
          }}>
            Logout
          </button>
        </div>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
