import React from 'react';

function App() {
  const PAYU_LINK = "https://u.payu.in/PAYUMN/0rJ7A4ez2hOh"; 

  const handleBuy = () => {
    window.open(PAYU_LINK, '_blank');
  };

  return (
    <div style={{ paddingBottom: '88px', width: '100%' }}>
      
      {/* 1. THE SACRED HEADER */}
      <div style={{ marginTop: '40px', letterSpacing: '8px' }}>
        <p style={{ fontSize: '0.8rem', color: '#888' }}>FREQUENCY DETECTED</p>
        <h1 className="neon-text" style={{ fontSize: '5rem', margin: 0, lineHeight: '1' }}>888</h1>
        <p style={{ color: '#00FF41', fontSize: '1.2rem' }}>SATURN WEALTH PROTOCOL</p>
      </div>

      {/* 2. THE VISUAL SIGIL (SPINNING OCTAGON) */}
      <div className="octagon spin-slow">
        <span style={{ fontSize: '3rem', fontWeight: 'bold', color: '#00FF41' }}>∞</span>
      </div>

      {/* 3. THE PROMISE (NUMEROLOGY DECODED) */}
      <div style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto', color: '#ccc' }}>
        <p style={{ marginBottom: '16px' }}>&gt; 8 IS THE NUMBER OF MONEY.</p>
        <p style={{ marginBottom: '16px' }}>&gt; 8 IS THE INFINITY LOOP.</p>
        <p style={{ marginBottom: '16px' }}>&gt; 8 IS THE HOUR WE CONQUER.</p>
      </div>

      {/* 4. THE 8 BENEFITS GRID */}
      <div className="benefit-box">
        <h2 style={{ borderBottom: '1px solid #004400', paddingBottom: '8px', marginBottom: '16px' }}>
          THE 888 ARSENAL
        </h2>
        <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left', lineHeight: '2' }}>
          <li>[01] <b>THE 5 AM ALARM</b> (Audio)</li>
          <li>[02] <b>WEALTH MANIFESTOR</b> (App)</li>
          <li>[03] <b>DISCIPLINE TRACKER</b> (Web)</li>
          <li>[04] <b>SUBLIMINAL FOCUS</b> (MP3)</li>
          <li>[05] <b>INFINITY WALLPAPERS</b> (4K)</li>
          <li>[06] <b>THE TRADER'S MINDSET</b> (PDF)</li>
          <li>[07] <b>SATURN FREQUENCY</b> (Audio)</li>
          <li>[08] <b>SOURCE CODE ACCESS</b> (React)</li>
        </ul>
      </div>

      {/* 5. THE CLOSING DEAL */}
      <div style={{ marginTop: '24px' }}>
        <p style={{ fontSize: '0.9rem', letterSpacing: '2px' }}>PRICE LOCKED AT</p>
        <span className="neon-text" style={{ fontSize: '4rem', fontWeight: 'bold' }}>₹888</span>
        
        <button className="buy-btn" onClick={handleBuy}>
          CLAIM ACCESS
        </button>
        
        <p style={{ fontSize: '0.7rem', marginTop: '16px', color: '#555' }}>
          ONLY 8 SLOTS REMAINING // SECURE GATEWAY
        </p>
      </div>

    </div>
  );
}

export default App;