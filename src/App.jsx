import React from 'react';

function App() {
  const PAYU_LINK = "https://u.payu.in/PAYUMN/0rJ7A4ez2hOh"; 

  const handleBuy = () => {
    window.open(PAYU_LINK, '_blank');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', justifyContent: 'center' }}>
      
      {/* HEADER */}
      <h1 className="neon-text" style={{ fontSize: '4rem', margin: 0 }}>888</h1>
      <p style={{ letterSpacing: '5px', fontSize: '1rem', marginTop: '-10px', color: '#00FF41' }}>THE FREQUENCY</p>

      {/* THE PROMISE (Fixed Symbols) */}
      <div style={{ maxWidth: '600px', margin: '40px 0', textAlign: 'left', color: '#00FF41', fontFamily: 'monospace' }}>
        <p>&gt; INITIALIZING WEALTH PROTOCOL...</p>
        <p>&gt; TARGET: UNLOCKING 5 AM DISCIPLINE.</p>
        <p>&gt; STATUS: <span style={{color: 'red'}}>UNAUTHORIZED</span></p>
      </div>

      {/* THE PRODUCT BOX */}
      <div className="box-glow" style={{ width: '100%', maxWidth: '500px' }}>
        <h2 style={{ borderBottom: '1px solid #00FF41', paddingBottom: '10px', color: '#00FF41' }}>ACCESS GRANTED:</h2>
        
        <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left', color: '#fff' }}>
          <li style={{ padding: '10px 0' }}>[X] <b>THE 888 COMMAND CENTER</b> (Web App)</li>
          <li style={{ padding: '10px 0' }}>[X] <b>04:55 WAKE UP ALARM</b> (Audio)</li>
          <li style={{ padding: '10px 0' }}>[X] <b>SUBLIMINAL FOCUS TRACK</b> (MP3)</li>
          <li style={{ padding: '10px 0' }}>[X] <b>5 AM WALLPAPER PACK</b> (Zip)</li>
        </ul>

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <span className="price-tag neon-text">₹888</span>
          <br/>
          <button onClick={handleBuy}>
            INITIATE TRANSFER
          </button>
          <p style={{ fontSize: '0.7rem', marginTop: '10px', opacity: 0.7, color: '#888' }}>SECURE PAYU GATEWAY // INSTANT ACCESS</p>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ marginTop: '50px', fontSize: '0.8rem', color: '#444' }}>
        <p>OPERATOR: C. JONES SNOWIN</p>
        <p>SYSTEM ID: FREQ-888-V1</p>
      </div>

    </div>
  );
}

export default App;