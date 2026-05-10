import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

export default function Safety() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [emergency, setEmergency] = useState({ name: user?.emergencyContact?.name || '', phone: user?.emergencyContact?.phone || '' });
  const [saved, setSaved] = useState(false);

  const handleSaveContact = async () => {
    try {
      const { data } = await axios.patch('/api/users/me', { emergencyContact: emergency });
      updateUser(data.data);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {}
  };

  const safetyTips = [
    { icon: '⛑️', title: 'Wear Your Helmet', desc: 'Always wear a helmet before starting the ride. Non-negotiable!' },
    { icon: '📍', title: 'Share Location', desc: 'Share your live location with a trusted contact before every ride.' },
    { icon: '🆔', title: 'Verify Identity', desc: 'Only accept rides from Aadhaar-verified riders on the platform.' },
    { icon: '🌅', title: 'Ride in Daylight', desc: 'Prefer daytime rides. Avoid rides after dark in unfamiliar areas.' },
    { icon: '📵', title: 'No Distractions', desc: 'No phone use while riding. Stop safely if you need to take a call.' },
    { icon: '👥', title: 'Tell Someone', desc: 'Always tell a family member about your ride before leaving.' },
  ];

  return (
    <div className="page-container">
      <Navbar title="SAFETY" showBack />
      <div style={{ padding: '20px 20px 48px' }}>

        {/* SOS Button */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <a href={`tel:112`} style={{ textDecoration: 'none', display: 'inline-block' }}>
            <div style={{
              width: 120, height: 120, borderRadius: '50%',
              background: 'linear-gradient(135deg, #c62828, #e53935)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto',
              boxShadow: '0 8px 32px rgba(198,40,40,0.4)',
              cursor: 'pointer',
            }}>
              <span style={{ fontSize: 32 }}>🆘</span>
              <span style={{ color: 'white', fontFamily: 'Poppins', fontWeight: 800, fontSize: 18, marginTop: 4 }}>SOS</span>
            </div>
          </a>
          <p style={{ marginTop: 12, color: '#666', fontSize: 13 }}>Tap to call Emergency Services (112)</p>
        </div>

        {/* Emergency contact */}
        <div style={{ background: 'white', borderRadius: 20, padding: 20, marginBottom: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>🚨 Emergency Contact</h3>
          <div className="input-group">
            <label>Contact Name</label>
            <input placeholder="e.g. Father, Mother" value={emergency.name} onChange={e => setEmergency({ ...emergency, name: e.target.value })} />
          </div>
          <div className="input-group" style={{ marginBottom: 12 }}>
            <label>Contact Phone</label>
            <input type="tel" placeholder="10-digit number" maxLength={10} value={emergency.phone} onChange={e => setEmergency({ ...emergency, phone: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={handleSaveContact} style={{
              flex: 1, padding: '11px', borderRadius: 10,
              background: '#2E7D32', color: 'white', border: 'none',
              fontFamily: 'Poppins', fontWeight: 700, fontSize: 14, cursor: 'pointer',
            }}>
              {saved ? '✅ Saved!' : 'Save Contact'}
            </button>
            {emergency.phone && (
              <a href={`tel:${emergency.phone}`} style={{
                flex: 1, padding: '11px', borderRadius: 10,
                background: '#E8F5E9', color: '#2E7D32', border: 'none',
                fontFamily: 'Poppins', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                textDecoration: 'none', textAlign: 'center',
              }}>
                📞 Call Now
              </a>
            )}
          </div>
        </div>

        {/* Safety helplines */}
        <div style={{ background: 'white', borderRadius: 20, padding: 20, marginBottom: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>📞 Helplines</h3>
          {[
            ['🚔 Police', '100'],
            ['🚑 Ambulance', '108'],
            ['🆘 Emergency', '112'],
            ['🚒 Fire', '101'],
          ].map(([label, num]) => (
            <div key={num} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #F5F5F5' }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>{label}</span>
              <a href={`tel:${num}`} style={{
                background: '#E8F5E9', color: '#2E7D32', padding: '6px 16px',
                borderRadius: 20, fontFamily: 'Poppins', fontWeight: 700, fontSize: 14,
                textDecoration: 'none',
              }}>
                {num}
              </a>
            </div>
          ))}
        </div>

        {/* Safety tips */}
        <div style={{ background: 'white', borderRadius: 20, padding: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>💡 Safety Tips</h3>
          {safetyTips.map((tip) => (
            <div key={tip.title} style={{ display: 'flex', gap: 14, padding: '10px 0', borderBottom: '1px solid #F5F5F5' }}>
              <span style={{ fontSize: 26, flexShrink: 0 }}>{tip.icon}</span>
              <div>
                <p style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 14 }}>{tip.title}</p>
                <p style={{ color: '#666', fontSize: 13, marginTop: 2 }}>{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
