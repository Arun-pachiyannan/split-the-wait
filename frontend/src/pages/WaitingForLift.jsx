import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import RideCard from '../components/RideCard';
import RequestRideModal from '../components/RequestRideModal';

export default function WaitingForLift() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('riders');
  const [rides, setRides] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState(null);
  const [modal, setModal] = useState({ open: false, ride: null });
  const [toast, setToast] = useState('');
  const [filter, setFilter] = useState({ from: '', to: '' });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchRides = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter.from) params.from = filter.from;
      if (filter.to) params.to = filter.to;
      const { data } = await axios.get('/api/rides', { params });
      setRides(data.data);
    } catch (err) {
      showToast('Failed to load rides.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  const fetchMyRequests = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/requests/my');
      setMyRequests(data.data);
    } catch {}
  }, []);

  useEffect(() => {
    fetchRides();
    fetchMyRequests();
  }, [fetchRides, fetchMyRequests]);

  const openModal = (ride) => setModal({ open: true, ride });
  const closeModal = () => setModal({ open: false, ride: null });

  const handleRequest = async () => {
    if (!modal.ride) return;
    setRequesting(modal.ride._id);
    try {
      await axios.post('/api/requests', { rideId: modal.ride._id });
      showToast('✅ Ride requested! Waiting for rider confirmation.');
      closeModal();
      fetchMyRequests();
    } catch (err) {
      showToast(err.response?.data?.message || 'Request failed.');
      closeModal();
    } finally {
      setRequesting(null);
    }
  };

  const getStatusColor = (status) => ({
    pending: '#E65100', accepted: '#2E7D32', rejected: '#c62828', paid: '#1565C0', cancelled: '#999'
  }[status] || '#666');

  const getStatusBg = (status) => ({
    pending: '#FFF3E0', accepted: '#E8F5E9', rejected: '#FFEBEE', paid: '#E3F2FD', cancelled: '#F5F5F5'
  }[status] || '#F5F5F5');

  return (
    <div className="page-container">
      <Navbar title="WAITING FOR A LIFT" showBack />

      {/* Filter bar */}
      <div style={{ padding: '12px 16px', background: '#F8FFF8', borderBottom: '1px solid #E0E0E0' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <input placeholder="🔍 From..." value={filter.from}
            onChange={e => setFilter({ ...filter, from: e.target.value })}
            style={{ flex: 1, padding: '8px 12px', borderRadius: 20, border: '1.5px solid #C8E6C9', fontSize: 13, fontFamily: 'Nunito', outline: 'none' }}
          />
          <input placeholder="📍 To..." value={filter.to}
            onChange={e => setFilter({ ...filter, to: e.target.value })}
            style={{ flex: 1, padding: '8px 12px', borderRadius: 20, border: '1.5px solid #C8E6C9', fontSize: 13, fontFamily: 'Nunito', outline: 'none' }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '2px solid #E0E0E0', background: 'white' }}>
        {[['riders', 'ACTIVE RIDERS'], ['passenger', 'MY REQUESTS']].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} style={{
            flex: 1, padding: '14px 8px',
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: 'Poppins', fontWeight: 700, fontSize: 13,
            color: tab === key ? '#2E7D32' : '#999',
            borderBottom: tab === key ? '3px solid #2E7D32' : '3px solid transparent',
            marginBottom: -2,
          }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ padding: '16px', overflowY: 'auto' }}>
        {/* Active Riders tab */}
        {tab === 'riders' && (
          <>
            {loading ? (
              <div className="spinner" />
            ) : rides.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px 20px', color: '#999' }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🏍️</div>
                <p style={{ fontWeight: 700, fontSize: 16 }}>No rides available right now</p>
                <p style={{ fontSize: 14, marginTop: 6 }}>Check back later or try different locations</p>
              </div>
            ) : (
              rides.map(ride => (
                <RideCard
                  key={ride._id}
                  rider={ride.rider}
                  ride={ride}
                  onRequest={() => openModal(ride)}
                  loading={requesting === ride._id}
                />
              ))
            )}
          </>
        )}

        {/* My Requests tab */}
        {tab === 'passenger' && (
          <>
            {myRequests.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px 20px', color: '#999' }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🪑</div>
                <p style={{ fontWeight: 700, fontSize: 16 }}>No ride requests yet</p>
                <p style={{ fontSize: 14, marginTop: 6 }}>Go to Active Riders tab and request a ride!</p>
              </div>
            ) : (
              myRequests.map(req => (
                <div key={req._id} style={{
                  background: 'white', borderRadius: 16, padding: 16,
                  marginBottom: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <p style={{ fontWeight: 800, fontFamily: 'Poppins', fontSize: 15 }}>
                        {req.ride?.rider?.name || 'Rider'}
                      </p>
                      <p style={{ color: '#666', fontSize: 13, marginTop: 2 }}>
                        {req.ride?.from} → {req.ride?.to}
                      </p>
                      <p style={{ color: '#2E7D32', fontWeight: 700, fontSize: 14, marginTop: 4 }}>
                        ₹{req.ride?.petrolShare} petrol share
                      </p>
                    </div>
                    <span style={{
                      background: getStatusBg(req.status),
                      color: getStatusColor(req.status),
                      padding: '4px 12px', borderRadius: 20,
                      fontSize: 11, fontWeight: 800, textTransform: 'uppercase',
                    }}>
                      {req.status}
                    </span>
                  </div>
                  {req.status === 'accepted' && (
                    <button
                      onClick={() => navigate('/confirmed', { state: { request: req } })}
                      style={{
                        marginTop: 12, width: '100%', padding: '10px',
                        background: '#2E7D32', color: 'white', border: 'none',
                        borderRadius: 10, fontFamily: 'Poppins', fontWeight: 700,
                        fontSize: 14, cursor: 'pointer',
                      }}
                    >
                      🎉 View Ride Details
                    </button>
                  )}
                </div>
              ))
            )}
          </>
        )}
      </div>

      {/* Bottom nav */}
      <div style={{
        position: 'sticky', bottom: 0, background: 'white',
        borderTop: '1px solid #E0E0E0',
        display: 'flex', justifyContent: 'space-around', padding: '10px 0',
      }}>
        {[['/', '🏠', 'Home'], ['/profile', '👤', 'Profile'], ['/safety', '🛡️', 'Safety']].map(([path, icon, label]) => (
          <button key={path} onClick={() => navigate(path)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 2, color: '#666', fontSize: 11, fontWeight: 700,
          }}>
            <span style={{ fontSize: 22 }}>{icon}</span>{label}
          </button>
        ))}
      </div>

      {/* Modal */}
      <RequestRideModal
        isOpen={modal.open}
        rider={modal.ride?.rider}
        ride={modal.ride}
        onConfirm={handleRequest}
        onCancel={closeModal}
        loading={!!requesting}
      />

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
