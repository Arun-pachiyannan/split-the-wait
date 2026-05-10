import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : '?');

const Avatar = ({ name, size = 70 }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    background: 'linear-gradient(135deg, #2E7D32, #66BB6A)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'white', fontWeight: 800, fontSize: size * 0.36,
    boxShadow: '0 4px 16px rgba(46,125,50,0.3)',
  }}>
    {getInitial(name)}
  </div>
);

export default function RideConfirmed() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [paid, setPaid] = useState(false);
  const [toast, setToast] = useState('');

  const request = state?.request;
  const rider = request?.ride?.rider;
  const ride = request?.ride;

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const handleUPIPayment = (method) => {
    const upiId = rider?.upiId;
    const amount = ride?.petrolShare;
    if (upiId && amount) {
      const upiLinks = {
        gpay: `tez://upi/pay?pa=${upiId}&pn=${rider.name}&am=${amount}&tn=Petrol+Share+SplitTheWait`,
        phonepay: `phonepe://pay?pa=${upiId}&pn=${rider.name}&am=${amount}&tn=Petrol+Share+SplitTheWait`,
        paytm: `paytmmp://pay?pa=${upiId}&pn=${rider.name}&am=${amount}&tn=Petrol+Share+SplitTheWait`,
      };
      window.location.href = upiLinks[method] || upiLinks.gpay;
    }
    // Mark as paid
    if (request?._id) {
      axios.patch(`/api/requests/${request._id}`, { status: 'paid', paymentMethod: method, amountPaid: amount })
        .then(() => { setPaid(true); showToast('✅ Payment marked!'); })
        .catch(() => {});
    }
  };

  if (!request) {
    return (
      <div className="page-container" style={{ padding: 24 }}>
        <Navbar title="RIDE CONFIRMED" showBack />
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#999' }}>
          <div style={{ fontSize: 48 }}>😕</div>
          <p style={{ fontWeight: 700, marginTop: 12 }}>No ride data found.</p>
          <button onClick={() => navigate('/waiting')} className="btn btn-primary" style={{ marginTop: 20, maxWidth: 200, margin: '20px auto 0' }}>
            Back to Rides
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Navbar title="RIDE CONFIRMED" showBack />

      <div style={{ padding: '28px 20px 40px' }}>
        {/* Confirmed pair */}
        <div style={{ background: 'white', borderRadius: 20, padding: 28, marginBottom: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
            <div>
              <Avatar name={user?.name} />
              <p style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 14, marginTop: 8 }}>{user?.name}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 24 }}>&</span>
            </div>
            <div>
              <Avatar name={rider?.name} />
              <p style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 14, marginTop: 8 }}>{rider?.name}</p>
            </div>
          </div>

          {/* Phone numbers */}
          <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
            <a href={`tel:${user?.phone}`} style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              padding: '10px', background: '#E8F5E9', borderRadius: 10,
              color: '#2E7D32', fontWeight: 700, fontSize: 14, textDecoration: 'none',
            }}>
              📞 {user?.phone}
            </a>
            <a href={`tel:${rider?.phone}`} style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              padding: '10px', background: '#E8F5E9', borderRadius: 10,
              color: '#2E7D32', fontWeight: 700, fontSize: 14, textDecoration: 'none',
            }}>
              📞 {rider?.phone}
            </a>
          </div>
        </div>

        {/* Route info */}
        <div style={{ background: '#F0F9FF', borderRadius: 16, padding: 16, marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span style={{ color: '#555' }}>📍 Route</span>
            <strong>{ride?.from} → {ride?.to}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginTop: 8 }}>
            <span style={{ color: '#555' }}>🏍️ Bike</span>
            <strong>{rider?.bikeModel || 'Bike'}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginTop: 8 }}>
            <span style={{ color: '#555' }}>🕐 Departure</span>
            <strong>{ride?.departureTime ? new Date(ride.departureTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : ''}</strong>
          </div>
        </div>

        {/* Petrol split */}
        <div style={{ background: 'white', borderRadius: 20, padding: 24, marginBottom: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 16, textAlign: 'center', marginBottom: 20 }}>
            PETROL SHARE
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36 }}>⛽</div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 24, color: '#2E7D32' }}>
                ₹{ride?.petrolShare}
              </div>
              <div style={{ fontSize: 12, color: '#999' }}>You pay</div>
            </div>
            <div style={{ fontSize: 28 }}>↔</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36 }}>⛽</div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 24, color: '#2E7D32' }}>
                ₹{ride?.petrolShare}
              </div>
              <div style={{ fontSize: 12, color: '#999' }}>Rider covers</div>
            </div>
          </div>
        </div>

        {/* UPI Payment */}
        {!paid ? (
          <div style={{ background: 'white', borderRadius: 20, padding: 20, marginBottom: 16, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <button
              onClick={() => handleUPIPayment('gpay')}
              style={{
                width: '100%', padding: '15px', borderRadius: 12,
                background: '#2E7D32', color: 'white', border: 'none',
                fontFamily: 'Poppins', fontWeight: 800, fontSize: 16, cursor: 'pointer',
                marginBottom: 14,
              }}
            >
              💳 SEND PAYMENT (UPI)
            </button>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
              {[['GPay', '#4285F4', () => handleUPIPayment('gpay')],
                ['PhonePe', '#5f259f', () => handleUPIPayment('phonepay')],
                ['Paytm', '#002970', () => handleUPIPayment('paytm')]].map(([label, color, fn]) => (
                <button key={label} onClick={fn} style={{
                  padding: '8px 16px', borderRadius: 20,
                  background: color, color: 'white', border: 'none',
                  fontFamily: 'Poppins', fontWeight: 700, fontSize: 13, cursor: 'pointer',
                }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ background: '#E8F5E9', borderRadius: 16, padding: 20, textAlign: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>✅</div>
            <p style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#2E7D32' }}>Payment Sent!</p>
          </div>
        )}

        {/* Emergency */}
        <button onClick={() => navigate('/safety')} style={{
          width: '100%', padding: '14px', borderRadius: 12,
          background: 'white', color: '#c62828', border: '2px solid #c62828',
          fontFamily: 'Poppins', fontWeight: 700, fontSize: 15, cursor: 'pointer',
        }}>
          🆘 EMERGENCY / HELP
        </button>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
