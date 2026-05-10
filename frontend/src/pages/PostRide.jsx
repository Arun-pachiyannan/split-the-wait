import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import FareSplitCalculator from '../components/FareSplitCalculator';

const MapSVG = ({ from, to }) => (
  <svg viewBox="0 0 340 180" style={{ width: '100%', borderRadius: 14 }} xmlns="http://www.w3.org/2000/svg">
    <rect width="340" height="180" rx="14" fill="#E8F5E9"/>
    {/* Grid lines */}
    {[30,60,90,120,150].map(y => <line key={y} x1="0" y1={y} x2="340" y2={y} stroke="#C8E6C9" strokeWidth="1"/>)}
    {[60,120,180,240,300].map(x => <line key={x} x1={x} y1="0" x2={x} y2="180" stroke="#C8E6C9" strokeWidth="1"/>)}
    {/* Route path */}
    <path d="M60,130 C100,120 140,100 180,80 S260,50 280,40" fill="none" stroke="#2E7D32" strokeWidth="4" strokeDasharray="8 4" strokeLinecap="round"/>
    {/* From pin */}
    <circle cx="60" cy="130" r="12" fill="#1565C0"/>
    <text x="60" y="135" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">A</text>
    <rect x="10" y="148" width="100" height="22" rx="6" fill="white" opacity="0.9"/>
    <text x="60" y="163" textAnchor="middle" fill="#1565C0" fontSize="11" fontWeight="bold">{from || 'BUS STAND'}</text>
    {/* To pin */}
    <circle cx="280" cy="40" r="12" fill="#E65100"/>
    <text x="280" y="45" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">B</text>
    <rect x="220" y="58" width="120" height="22" rx="6" fill="white" opacity="0.9"/>
    <text x="280" y="73" textAnchor="middle" fill="#E65100" fontSize="11" fontWeight="bold">{to || 'DESTINATION'}</text>
  </svg>
);

const now = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
};

export default function PostRide() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ from: '', to: '', seats: 1, notes: '' });
  const [calc, setCalc] = useState({ petrolCost: 100, seats: 1, time: now() });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.from || !form.to) { setError('Please fill from and to locations.'); return; }
    setLoading(true);
    try {
      const departureTime = new Date();
      const [h, m] = calc.time.split(':');
      departureTime.setHours(Number(h), Number(m), 0, 0);

      await axios.post('/api/rides', {
        from: form.from,
        to: form.to,
        departureTime,
        seats: calc.seats,
        petrolCost: calc.petrolCost,
        notes: form.notes,
      });
      navigate('/waiting');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post ride.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <Navbar title="POST YOUR RIDE" showBack />
      <div style={{ padding: '20px 20px 40px' }}>
        {/* Map */}
        <div style={{ marginBottom: 20 }}>
          <MapSVG from={form.from} to={form.to} />
        </div>

        {error && (
          <div style={{ background: '#FFEBEE', color: '#c62828', padding: '12px 16px', borderRadius: 10, marginBottom: 16, fontSize: 14 }}>
            ⚠️ {error}
          </div>
        )}

        {/* Locations */}
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
            <div className="input-group" style={{ flex: 1, marginBottom: 0 }}>
              <label>📍 From</label>
              <input placeholder="Bus Stand / Village" value={form.from} onChange={e => setForm({ ...form, from: e.target.value })} required />
            </div>
            <div className="input-group" style={{ flex: 1, marginBottom: 0 }}>
              <label>🏁 To</label>
              <input placeholder="Destination" value={form.to} onChange={e => setForm({ ...form, to: e.target.value })} required />
            </div>
          </div>

          {/* Fare Split Calculator */}
          <FareSplitCalculator
            petrolCost={calc.petrolCost}
            seats={calc.seats}
            time={calc.time}
            onChange={(vals) => setCalc(vals)}
          />

          {/* Offer a Ride section */}
          <div style={{ background: 'white', borderRadius: 16, padding: 20, marginBottom: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <h3 style={{ fontFamily: 'Poppins', fontSize: 16, fontWeight: 700, marginBottom: 16, textAlign: 'center' }}>OFFER A RIDE</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#2E7D32', fontWeight: 700, fontSize: 14 }}>
                <span style={{ fontSize: 20 }}>✅</span> Aadhaar Verified
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#2E7D32', fontWeight: 700, fontSize: 14 }}>
                <span style={{ fontSize: 20 }}>✅</span> Helmet Required
              </div>
            </div>
            <div className="input-group" style={{ marginTop: 14, marginBottom: 0 }}>
              <label>📝 Notes (optional)</label>
              <textarea placeholder="Any special instructions..." rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} style={{ resize: 'none' }} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading} style={{ fontSize: 16, padding: '15px' }}>
            {loading ? 'Posting Ride...' : '🏍️ POST RIDE'}
          </button>
        </form>
      </div>
    </div>
  );
}
