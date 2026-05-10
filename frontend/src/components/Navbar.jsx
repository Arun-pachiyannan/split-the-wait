import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BellIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);
const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);
const BackIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

export default function Navbar({ title = 'SPLIT THE WAIT', showBack = false, onBack }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleBack = () => {
    if (onBack) onBack();
    else navigate(-1);
  };

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 20px',
      background: 'white',
      borderBottom: '2px solid #E8F5E9',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <button
        onClick={showBack ? handleBack : () => {}}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2E7D32', padding: 4 }}
      >
        {showBack ? <BackIcon /> : <MenuIcon />}
      </button>
      <h2 style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 17, color: '#1A1A1A', letterSpacing: 1 }}>
        {title}
      </h2>
      <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2E7D32', padding: 4 }}>
        <BellIcon />
      </button>
    </nav>
  );
}
