export default function Navbar() {
  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '25px 8%', 
      alignItems: 'center',
      borderBottom: '1px solid #eee' // Optional: biar ada garis halus di bawah
    }}>
      {/* --- BAGIAN LOGO KIRI (GANTI KE TEKS) --- */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{ 
          fontSize: '28px', 
          fontWeight: '800', 
          color: '#5d1a2a', // Warna Maroon gelap sama kayak INVOFEST besar
          letterSpacing: '-1px' // Sedikit rapat biar modern
        }}>
          INVOFEST
        </span>
      </div>

      {/* --- BAGIAN MENU KANAN (TETAP) --- */}
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <a href="#" style={{ color: '#7a1b24', fontWeight: 'bold' }}>Beranda</a>
        <a href="#">Tentang</a>
        <a href="#">Narasumber</a>
        <a href="#">FAQ</a>
      </div>
    </nav>
  )
}