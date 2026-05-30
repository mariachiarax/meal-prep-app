import { C } from '../theme';
import { weeks } from '../data';

export default function DessertsScreen() {
  const allDesserts = weeks.flatMap((w, wi) =>
    w.desserts.map(d => ({ ...d, weekLabel: w.label }))
  );

  return (
    <div>
      <div style={{ background: '#fff', borderRadius: 10, padding: '0.85rem 1rem', marginBottom: '1rem', borderLeft: `3px solid ${C.purple}` }}>
        <p style={{ margin: '0 0 0.2rem', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: C.purple, fontFamily: 'sans-serif' }}>Low Blood Sugar Principles</p>
        <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5 }}>All desserts here avoid refined sugar. Natural sweeteners in small amounts, fat or fibre paired with carbs to slow glucose release.</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {allDesserts.map((d, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 10, padding: '1rem', boxShadow: '0 2px 8px rgba(44,36,22,0.06)', borderLeft: `3px solid ${C.purple}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
              <h3 style={{ margin: 0, fontSize: '0.95rem', color: C.dark }}>{d.icon} {d.name}</h3>
              <span style={{ background: '#f9f6f0', color: C.mid, borderRadius: 20, padding: '2px 8px', fontSize: '0.7rem', fontFamily: 'sans-serif', flexShrink: 0, marginLeft: '0.5rem' }}>{d.weekLabel}</span>
            </div>
            <p style={{ margin: '0 0 0.4rem', fontSize: '0.85rem', color: C.dark, lineHeight: 1.5 }}>{d.desc}</p>
            <p style={{ margin: 0, fontSize: '0.78rem', color: C.purple, fontStyle: 'italic' }}>✦ {d.why}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
