export default function Speakers() {
  const speakers = [
    { name: "Dery Agung Triyadi", role: "Aws Indonesia" },
    { name: "Sowam Habibi", role: "Google Indonesia" },
    { name: "Lhuqita Fazry", role: "Mobile Development Developer" }
  ];

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      gap: '40px', 
      flexWrap: 'wrap',
      padding: '20px 8%' 
    }}>
      {speakers.map((s, i) => (
        <div key={i} style={{ width: '320px', position: 'relative', marginTop: '80px' }}>
          
          {/* LINGKARAN FOTO (DI ATAS) */}
          <div style={{ 
            width: '180px', 
            height: '180px', 
            borderRadius: '50%', 
            border: '8px solid #7a1b24',
            margin: '0 auto -90px', // Menarik lingkaran ke atas kotak
            position: 'relative', 
            zIndex: 10, 
            overflow: 'hidden',
            backgroundColor: '#ddd', // Background kalau foto belum masuk
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <img 
              src={`/speaker${i+1}.png`} 
              alt="" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>

          {/* KOTAK DESKRIPSI (DI BAWAH) */}
          <div style={{ 
            padding: '110px 20px 30px', 
            border: '3px solid #7a1b24', 
            borderRadius: '15px',
            textAlign: 'center',
            backgroundColor: '#fff',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ color: '#7a1b24', fontSize: '22px', marginBottom: '8px' }}>{s.name}</h3>
            <p style={{ fontSize: '14px', color: '#666', fontWeight: '500' }}>{s.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}