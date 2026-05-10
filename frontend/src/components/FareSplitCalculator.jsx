export default function FareSplitCalculator({ petrolCost, seats, time, onChange }) {
  const petrolShare = Math.round(petrolCost / (seats + 1));

  return (
    <div style={{ background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', marginBottom: 20 }}>
      <h3 style={{ fontFamily: 'Poppins', fontSize: 15, fontWeight: 700, marginBottom: 16, textAlign: 'center', letterSpacing: 0.5 }}>
        FARE SPLIT CALCULATOR
      </h3>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        {/* Petrol cost display */}
        <div style={{ textAlign: 'center', background: '#E8F5E9', borderRadius: 12, padding: '12px 16px', flex: 1 }}>
          <div style={{ fontSize: 22 }}>⛽</div>
          <div style={{ fontWeight: 800, fontSize: 18, color: '#2E7D32' }}>₹{petrolCost}</div>
          <div style={{ fontSize: 10, color: '#666' }}>Total</div>
        </div>
        <div style={{ fontSize: 20, color: '#999' }}>÷</div>
        {/* Seat count */}
        <div style={{ textAlign: 'center', background: '#E3F2FD', borderRadius: 12, padding: '12px 16px', flex: 1 }}>
          <div style={{ fontSize: 22 }}>💺</div>
          <div style={{ fontWeight: 800, fontSize: 18, color: '#1565C0' }}>{seats + 1}</div>
          <div style={{ fontSize: 10, color: '#666' }}>People</div>
        </div>
        <div style={{ fontSize: 20, color: '#999' }}>=</div>
        {/* Per person share */}
        <div style={{ textAlign: 'center', background: '#FFF3E0', borderRadius: 12, padding: '12px 16px', flex: 1 }}>
          <div style={{ fontSize: 22 }}>💰</div>
          <div style={{ fontWeight: 800, fontSize: 18, color: '#E65100' }}>₹{petrolShare}</div>
          <div style={{ fontSize: 10, color: '#666' }}>Each</div>
        </div>
      </div>

      {/* Sliders */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
          <span>⛽ Petrol Cost</span><span style={{ color: '#2E7D32' }}>₹{petrolCost}</span>
        </label>
        <input type="range" min="20" max="500" step="5" value={petrolCost}
          onChange={e => onChange({ petrolCost: Number(e.target.value), seats, time })}
          style={{ width: '100%', accentColor: '#2E7D32' }}
        />
      </div>
      <div style={{ marginBottom: 14 }}>
        <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
          <span>💺 Passenger Seats</span><span style={{ color: '#1565C0' }}>{seats}</span>
        </label>
        <input type="range" min="1" max="2" step="1" value={seats}
          onChange={e => onChange({ petrolCost, seats: Number(e.target.value), time })}
          style={{ width: '100%', accentColor: '#1565C0' }}
        />
      </div>
      <div>
        <label style={{ fontWeight: 700, fontSize: 13, display: 'block', marginBottom: 6 }}>🕐 Departure Time</label>
        <input type="time" value={time}
          onChange={e => onChange({ petrolCost, seats, time: e.target.value })}
          style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '2px solid #E0E0E0', fontSize: 15, fontFamily: 'Nunito' }}
        />
      </div>
    </div>
  );
}
