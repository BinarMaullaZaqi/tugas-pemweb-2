export default function Events() {
  const items = ["IT Seminar", "IT Talkshow", "IT Competition", "IT Workshop"];
  return (
    <div style={{ padding: '50px 8%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
      {items.map((item, i) => (
        <div key={i} style={{ 
          padding: '30px', borderLeft: '10px solid #7a1b24', 
          boxShadow: '0 5px 15px rgba(0,0,0,0.05)', borderRadius: '8px' 
        }}>
          <h2 style={{ color: '#7a1b24', marginBottom: '15px' }}>{item}</h2>
          <p style={{ color: '#555', marginBottom: '20px' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <button style={{ padding: '10px 20px', backgroundColor: '#7a1b24', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Info Selengkapnya
          </button>
        </div>
      ))}
    </div>
  );
}