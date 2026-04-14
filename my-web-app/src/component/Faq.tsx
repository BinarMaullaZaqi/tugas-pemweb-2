export default function Faq() {
  const faqs = ["Apa itu Invofest?", "Kapan dan di mana Invofest akan diselenggarakan?", "Siapa saja yang dapat mengikuti Invofest?"];
  return (
    <div style={{ padding: '50px 8%' }}>
      {faqs.map((q, i) => (
        <div key={i} style={{ 
          display: 'flex', alignItems: 'center', gap: '15px', padding: '20px',
          border: '1px solid #eee', marginBottom: '10px', borderRadius: '5px'
        }}>
          <div style={{ padding: '5px 10px', background: '#f5f5f5', borderRadius: '4px' }}>∨</div>
          <p style={{ fontWeight: '600' }}>{q}</p>
        </div>
      ))}
    </div>
  );
}