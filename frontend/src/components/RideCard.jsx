const StarIcon = ({ filled }) => (
  <span style={{ color: filled ? '#FFC107' : '#E0E0E0', fontSize: 14 }}>★</span>
);

const BikeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
    <path d="M15 6a1 1 0 0 0-1-1h-6l-3 6h10z"/><path d="M18.5 14a3.5 3.5 0 0 0-3.5 3.5"/>
  </svg>
);

export default function RideCard({ rider, ride, onRequest, loading }) {
  const renderStars = (rating) =>
    [1,2,3,4,5].map(i => <StarIcon key={i} filled={i <= Math.round(rating)} />);

  const getInitial = (name) => name ? name.charAt(0).toUpperCase() : '?';

  const formatTime = (dt) => {
    if (!dt) return '';
    return new Date(dt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: 16,
      padding: '16px',
      marginBottom: 12,
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      border: '1px solid #F0F0F0',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        {/* Avatar */}
        <div style={{
          width: 54, height: 54, borderRadius: '50%',
          background: 'linear-gradient(135deg, #2E7D32, #66BB6A)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontWeight: 800, fontSize: 22, flexShrink: 0,
        }}>
          {getInitial(rider?.name)}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 800, fontSize: 16, fontFamily: 'Poppins' }}>{rider?.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#666', fontSize: 13, marginTop: 2 }}>
            <BikeIcon />
            <span>{rider?.bikeModel || 'Bike'}</span>
          </div>
          <div style={{ display: 'flex', gap: 2, marginTop: 4 }}>
            {renderStars(rider?.rating || 4)}
          </div>
        </div>

        {/* Petrol share */}
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: 11, color: '#999', fontWeight: 600 }}>PETROL SHARE</div>
          <div style={{ fontSize: 11, color: '#999' }}>From</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#2E7D32', fontFamily: 'Poppins' }}>
            ₹{ride?.petrolShare || 0}
          </div>
        </div>
      </div>

      {/* Route info */}
      <div style={{
        margin: '12px 0 0',
        padding: '10px 12px',
        background: '#F8FFF8',
        borderRadius: 10,
        fontSize: 13,
        color: '#444',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span>📍 {ride?.from} → {ride?.to}</span>
        <span style={{ color: '#2E7D32', fontWeight: 700 }}>🕐 {formatTime(ride?.departureTime)}</span>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
        {rider?.aadhaarVerified && (
          <span style={{
            display: 'flex', alignItems: 'center', gap: 4,
            background: '#E8F5E9', color: '#2E7D32',
            padding: '6px 12px', borderRadius: 20,
            fontSize: 12, fontWeight: 700,
          }}>
            ✅ VERIFIED USER
          </span>
        )}
        <button
          onClick={onRequest}
          disabled={loading}
          style={{
            flex: 1,
            background: '#1B5E20',
            color: 'white',
            border: 'none',
            borderRadius: 20,
            padding: '8px 16px',
            fontFamily: 'Poppins',
            fontWeight: 700,
            fontSize: 13,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? '...' : 'REQUEST RIDE'}
        </button>
      </div>
    </div>
  );
}
