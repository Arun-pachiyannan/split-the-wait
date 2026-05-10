export default function RequestRideModal({ isOpen, rider, ride, onConfirm, onCancel, loading }) {
  if (!isOpen) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center', zIndex: 200
    }}>
      <div style={{
        background: 'white', borderRadius: '24px 24px 0 0',
        padding: '28px 24px', width: '100%', maxWidth: 480,
        animation: 'slideUp 0.3s ease'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'linear-gradient(135deg, #2E7D32, #66BB6A)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: 800, fontSize: 26, margin: '0 auto 12px',
          }}>
            {rider?.name?.charAt(0) || '?'}
          </div>
          <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 18 }}>
            Request Ride from {rider?.name}?
          </h3>
          <p style={{ color: '#666', marginTop: 6, fontSize: 14 }}>
            {ride?.from} → {ride?.to}
          </p>
        </div>

        <div style={{
          background: '#E8F5E9', borderRadius: 12, padding: '14px 16px', marginBottom: 20
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span style={{ color: '#555' }}>Bike</span>
            <strong>{rider?.bikeModel || 'Bike'}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginTop: 8 }}>
            <span style={{ color: '#555' }}>Your petrol share</span>
            <strong style={{ color: '#2E7D32', fontSize: 18 }}>₹{ride?.petrolShare}</strong>
          </div>
          {rider?.aadhaarVerified && (
            <div style={{ marginTop: 8, color: '#2E7D32', fontWeight: 700, fontSize: 13 }}>
              ✅ Aadhaar Verified Rider
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onCancel} style={{
            flex: 1, padding: '13px', borderRadius: 10,
            border: '2px solid #E0E0E0', background: 'white',
            fontFamily: 'Poppins', fontWeight: 600, fontSize: 15, cursor: 'pointer',
          }}>
            Cancel
          </button>
          <button onClick={onConfirm} disabled={loading} style={{
            flex: 1, padding: '13px', borderRadius: 10,
            background: '#1B5E20', color: 'white', border: 'none',
            fontFamily: 'Poppins', fontWeight: 700, fontSize: 15, cursor: 'pointer',
            opacity: loading ? 0.7 : 1,
          }}>
            {loading ? 'Sending...' : 'Confirm Request'}
          </button>
        </div>
      </div>
    </div>
  );
}
