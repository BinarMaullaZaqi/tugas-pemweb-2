export default function Hero() {
  return (
    <div style={{ 
      display: 'flex', 
      padding: '0 8%', 
      alignItems: 'center',
      minHeight: '85vh',
      gap: '40px'
    }}>
      {/* KIRI: TEKS */}
      <div style={{ flex: 1.2 }}>
        <h1 style={{ 
          fontSize: '75px', 
          fontWeight: '800', 
          color: '#5d1a2a', 
          lineHeight: '1',
          marginBottom: '25px'
        }}>
          INVOFEST
        </h1>
        <p style={{ 
          fontSize: '18px', 
          color: '#444', 
          lineHeight: '1.6', 
          marginBottom: '35px',
          maxWidth: '550px' 
        }}>
          Invofest (Informatics Vocational Festival) adalah festival tahunan yang bertujuan untuk menginspirasi dan memberdayakan generasi muda Indonesia dalam menghadapi era digital. Dengan mengusung tema “Beyond Limits, Beyond Intelligence: Innovate for a Smarter Tomorrow”.
        </p>
        
        <div style={{ display: 'flex', gap: '15px' }}>
          <button style={{ 
            padding: '14px 28px', 
            backgroundColor: '#7a1b24', 
            color: 'white', 
            border: 'none', 
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Info Selengkapnya
          </button>
          <button style={{ 
            padding: '14px 28px', 
            backgroundColor: 'transparent', 
            border: '1.5px solid #7a1b24', 
            color: '#7a1b24', 
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Hubungi Panitia
          </button>
        </div>
      </div>

      {/* KANAN: GAMBAR */}
      <div style={{ flex: 1, textAlign: 'right' }}>
        <img 
          src="/robot-maskot.png" 
          alt="Mascot" 
          style={{ width: '100%', maxWidth: '600px', objectFit: 'contain' }} 
        />
      </div>
    </div>
  )
}