import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const BusSVG = () => (
  <svg viewBox="0 0 340 200" style={{ width: '100%', maxHeight: 220 }} xmlns="http://www.w3.org/2000/svg">
    {/* Sky */}
    <rect width="340" height="200" rx="16" fill="#E8F5E9"/>
    {/* Sun */}
    <circle cx="290" cy="40" r="24" fill="#FDD835" opacity="0.9"/>
    {/* Ground */}
    <rect y="150" width="340" height="50" rx="0" fill="#81C784"/>
    {/* Road */}
    <rect y="155" width="340" height="20" fill="#9E9E9E"/>
    <rect x="30" y="163" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
    <rect x="150" y="163" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
    <rect x="270" y="163" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
    {/* Bus Stop Sign */}
    <rect x="60" y="60" width="6" height="90" fill="#546E7A"/>
    <rect x="46" y="60" width="34" height="30" rx="4" fill="#1565C0"/>
    <text x="63" y="74" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">BUS</text>
    <text x="63" y="84" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">STOP</text>
    {/* Bench */}
    <rect x="42" y="130" width="50" height="6" rx="3" fill="#795548"/>
    <rect x="46" y="136" width="5" height="14" rx="2" fill="#795548"/>
    <rect x="82" y="136" width="5" height="14" rx="2" fill="#795548"/>
    {/* Person 1 - Rider with helmet */}
    <circle cx="160" cy="90" r="14" fill="#FF8A65"/>
    <ellipse cx="160" cy="88" rx="12" ry="10" fill="#FF5722" opacity="0.8"/>
    <rect x="148" y="104" width="24" height="36" rx="6" fill="#43A047"/>
    <rect x="140" y="108" width="12" height="6" rx="3" fill="#43A047"/>
    <rect x="168" y="108" width="12" height="6" rx="3" fill="#43A047"/>
    <rect x="152" y="140" width="8" height="16" rx="4" fill="#795548"/>
    <rect x="164" y="140" width="8" height="16" rx="4" fill="#795548"/>
    {/* Person 2 - Passenger waiting */}
    <circle cx="220" cy="92" r="13" fill="#FFCC80"/>
    <rect x="208" y="105" width="24" height="34" rx="6" fill="#5C6BC0"/>
    <rect x="200" y="110" width="11" height="5" rx="2" fill="#5C6BC0"/>
    <rect x="229" y="110" width="11" height="5" rx="2" fill="#5C6BC0"/>
    <rect x="212" y="139" width="8" height="16" rx="4" fill="#795548"/>
    <rect x="224" y="139" width="8" height="16" rx="4" fill="#795548"/>
    {/* Bike */}
    <circle cx="140" cy="160" r="14" fill="none" stroke="#1A1A1A" strokeWidth="3"/>
    <circle cx="140" cy="160" r="4" fill="#1A1A1A"/>
    <circle cx="105" cy="160" r="14" fill="none" stroke="#1A1A1A" strokeWidth="3"/>
    <circle cx="105" cy="160" r="4" fill="#1A1A1A"/>
    <path d="M105 160 L122 145 L140 160" fill="none" stroke="#1A1A1A" strokeWidth="3"/>
    <path d="M122 145 L128 130" stroke="#1A1A1A" strokeWidth="3"/>
    <path d="M140 160 L150 150" stroke="#1A1A1A" strokeWidth="3"/>
    {/* Speech bubble */}
    <rect x="230" y="60" width="80" height="28" rx="10" fill="white" opacity="0.9"/>
    <text x="270" y="74" textAnchor="middle" fill="#2E7D32" fontSize="9" fontWeight="bold">Share Cost.</text>
    <text x="270" y="84" textAnchor="middle" fill="#2E7D32" fontSize="9" fontWeight="bold">Save Time!</text>
  </svg>
);

export default function Home() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="page-container">
      <Navbar />
      <div style={{ padding: '0 0 32px' }}>
        {/* Illustration */}
        <div style={{ padding: '20px 20px 0' }}>
          <BusSVG />
        </div>

        {/* Welcome */}
        <div style={{ padding: '16px 24px 0', textAlign: 'center' }}>
          {user && (
            <p style={{ color: '#2E7D32', fontWeight: 700, fontSize: 15 }}>
              👋 Welcome back, {user.name}!
            </p>
          )}
        </div>

        {/* Action Cards */}
        <div style={{ padding: '20px 20px 0', display: 'flex', gap: 14 }}>
          {/* Rider card */}
          <button
            onClick={() => navigate('/post-ride')}
            style={{
              flex: 1, background: '#2E7D32', border: 'none',
              borderRadius: 18, padding: '20px 16px',
              cursor: 'pointer', color: 'white', textAlign: 'left',
              boxShadow: '0 6px 20px rgba(46,125,50,0.35)',
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>🏍️</div>
            <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 17, marginBottom: 4 }}>+Rider</div>
            <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600 }}>I HAVE A BIKE<br/>NEED PETROL PARTNER</div>
          </button>

          {/* Passenger card */}
          <button
            onClick={() => navigate('/waiting')}
            style={{
              flex: 1, background: '#1565C0', border: 'none',
              borderRadius: 18, padding: '20px 16px',
              cursor: 'pointer', color: 'white', textAlign: 'left',
              boxShadow: '0 6px 20px rgba(21,101,192,0.35)',
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>🪑</div>
            <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 17, marginBottom: 4 }}>Passenger</div>
            <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600 }}>I AM WAITING<br/>SHARE BIKE</div>
          </button>
        </div>

        {/* Tagline */}
        <div style={{ textAlign: 'center', padding: '24px 20px 0' }}>
          <p style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 16, color: '#1A1A1A', letterSpacing: 0.5 }}>
            SHARE COST. SAVE TIME. CONNECT VILLAGES.
          </p>
        </div>

        {/* Bottom nav */}
        <div style={{
          display: 'flex', justifyContent: 'space-around',
          padding: '20px 20px 0', marginTop: 20,
          borderTop: '1px solid #E0E0E0',
        }}>
          {[
            { icon: '🏠', label: 'Home', path: '/' },
            { icon: '👤', label: 'Profile', path: '/profile' },
            { icon: '🛡️', label: 'Safety', path: '/safety' },
          ].map(item => (
            <button key={item.path} onClick={() => navigate(item.path)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                color: '#555', fontSize: 13, fontWeight: 600,
              }}>
              <span style={{ fontSize: 22 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {/* Logout */}
        <div style={{ padding: '16px 20px 0' }}>
          <button onClick={logout} style={{
            width: '100%', padding: '10px', borderRadius: 10,
            border: '2px solid #EF9A9A', background: 'white',
            color: '#c62828', fontFamily: 'Poppins', fontWeight: 600,
            fontSize: 14, cursor: 'pointer',
          }}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
