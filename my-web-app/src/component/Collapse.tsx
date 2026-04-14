import { useState } from 'react';

export default function Collapse() {
  // State untuk melacak id mana yang sedang terbuka
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    { 
      q: "Apa itu Invofest?", 
      a: "Invofest (Informatics Vocational Festival) adalah festival tahunan yang bertujuan untuk menginspirasi dan memberdayakan generasi muda Indonesia dalam menghadapi era digital. Dengan mengusung tema “Beyond Limits, Beyond Intelligence: Innovate for a Smarter Tomorrow”." 
    },
    { 
      q: "Kapan dan di mana Invofest akan diselenggarakan?", 
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco." 
    },
    { 
      q: "Siapa saja yang dapat mengikuti Invofest?", 
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco." 
    }
  ];

  const toggleAccordion = (index: number) => {
    // Kalau yang diklik sudah terbuka, maka tutup. Kalau belum, buka yang baru.
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div style={{ padding: '50px 8%', maxWidth: '1000px', margin: '0 auto' }}>
      {faqs.map((faq, index) => (
        <div key={index} style={{ marginBottom: '15px', border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
          {/* Header FAQ (Yang diklik) */}
          <div 
            onClick={() => toggleAccordion(index)}
            style={{ 
              padding: '20px', 
              display: 'flex', 
              alignItems: 'center', 
              cursor: 'pointer',
              backgroundColor: activeIndex === index ? '#f8fafc' : '#fff',
              transition: 'background-color 0.3s ease'
            }}
          >
            <div style={{ 
              width: '30px', 
              height: '30px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              backgroundColor: '#f1f5f9',
              borderRadius: '4px',
              marginRight: '15px',
              transform: activeIndex === index ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease'
            }}>
              {/* Icon Panah Kecil */}
              <span style={{ fontSize: '12px' }}>{activeIndex === index ? '▲' : '▼'}</span>
            </div>
            <p style={{ fontWeight: '600', color: '#1e293b', margin: 0 }}>{faq.q}</p>
          </div>

          {/* Konten FAQ (Isinya) */}
          {activeIndex === index && (
            <div style={{ 
              padding: '20px', 
              backgroundColor: '#fff', 
              borderTop: '1px solid #f1f5f9',
              color: '#64748b',
              lineHeight: '1.6',
              animation: 'fadeIn 0.5s ease'
            }}>
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}