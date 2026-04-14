import Navbar from './component/Navbar';
import Hero from './component/hero';
import Events from './component/Events';
import Speakers from './component/Speakers';
import Collapse from './component/Collapse'; // Ini yang buat FAQ tadi

function App() {
  return (
    <div style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
      {/* 1. Navigasi Atas */}
      <Navbar />
      
      {/* 2. Bagian Utama (Robot & Judul) */}
      <Hero />
      
      {/* 3. Bagian Kotak Info (IT Seminar, Talkshow, dll) */}
      <section id="events" style={{ padding: '40px 0' }}>
        <h2 style={{ textAlign: 'center', color: '#7a1b24', fontSize: '32px', marginBottom: '20px' }}>
          Kegiatan Kami
        </h2>
        <Events />
      </section>

      {/* 4. Bagian Foto Lingkaran (Narasumber) */}
      <section id="speakers" style={{ padding: '60px 0', backgroundColor: '#fcfcfc' }}>
        <h2 style={{ textAlign: 'center', color: '#7a1b24', fontSize: '32px', marginBottom: '10px' }}>
          Narasumber
        </h2>
        <Speakers />
      </section>

      {/* 5. Bagian FAQ (Yang bisa diklik) */}
      <section id="faq" style={{ padding: '60px 0' }}>
        <h2 style={{ textAlign: 'center', color: '#7a1b24', fontSize: '32px', marginBottom: '30px' }}>
          Frequently Asked Questions
        </h2>
        <Collapse />
      </section>

      {/* Footer sederhana biar gak kosong bawahnya */}
      <footer style={{ textAlign: 'center', padding: '40px', color: '#999', fontSize: '14px' }}>
        &copy; 2026 INVOFEST. All rights reserved.
      </footer>
    </div>
  );
}

export default App;