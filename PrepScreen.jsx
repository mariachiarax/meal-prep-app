import { C } from '../theme';

const PREP_SECTIONS = [
  {
    title: '🌿 Sunday Prep', subtitle: '~90 mins', color: C.green,
    tasks: [
      ['Cook 300g quinoa (dry)', 'Lasts Mon–Wed lunches', 5],
      ['Cook 200g brown rice', 'For Thu rice box', 5],
      ['Make big pot of soup or dahl', 'Portion into 3 containers', 4],
      ['Rinse & drain 2 cans chickpeas', 'Leave in container, dress as needed', 4],
      ['Roast 2 trays of veg', '1 tray courgette/aubergine/tomatoes, 1 tray sweet potato', 4],
      ['Make lemon-tahini dressing (jar)', 'Lasts all week', 7],
      ['Make soy-ginger dressing (jar)', 'For rice boxes', 7],
      ['Wash & dry salad leaves', 'Line container with paper towel', 3],
      ['Portion seeds & nuts into bags', 'Quick grab for breakfast', 14],
    ],
  },
  {
    title: '🔄 Wednesday Top-Up', subtitle: '~40 mins', color: C.brown,
    tasks: [
      ['Cook fresh grain if running low', 'Sunday batch ends by Wed', 5],
      ['Roast new tray of veg', 'Keeps Thu–Fri lunches fresh', 4],
      ['Wash fresh salad leaves', "Sunday's won't last past Wed", 3],
      ['Refill dressing jars if needed', 'Takes 5 mins', 7],
      ['Cook soba noodles if needed (Week 4)', 'Store dry otherwise', 2],
    ],
  },
];

const GOLDEN_RULES = [
  ['🥗', 'Always store dressings separately', 'Soggy grains are sad grains'],
  ['🥑', 'Never cut avocado in advance', 'Cut the morning you eat it'],
  ['🧊', 'Pack lunch the night before', 'Morning is chaos'],
  ['🫙', 'Use glass containers', 'Better seal, microwave safe'],
  ['🌿', 'Line salad with paper towel', 'Leaves last 2 days longer'],
  ['🍋', 'Label with the date made', 'Prevents mystery fridge archaeology'],
];

function shelfColor(days) {
  if (days >= 5) return { bg: '#d4ead4', color: '#2d6b2d' };
  if (days >= 3) return { bg: '#fae8cc', color: '#8a5a1a' };
  return { bg: '#fad4d4', color: '#8a1a1a' };
}

export default function PrepScreen() {
  return (
    <div>
      {PREP_SECTIONS.map((section, si) => (
        <div key={si} style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.65rem' }}>
            <h3 style={{ margin: 0, fontSize: '0.85rem', letterSpacing: '0.1em', color: section.color, textTransform: 'uppercase', fontFamily: 'sans-serif' }}>{section.title}</h3>
            <span style={{ fontSize: '0.75rem', color: C.mid, fontFamily: 'sans-serif' }}>{section.subtitle}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {section.tasks.map(([task, note, shelf], i) => {
              const sc = shelfColor(shelf);
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', padding: '0.55rem 0.75rem', background: '#fff', borderRadius: 8, borderLeft: `3px solid ${section.color}` }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.87rem', fontWeight: 500, marginBottom: 1 }}>{task}</div>
                    <div style={{ fontSize: '0.76rem', color: C.mid, fontStyle: 'italic' }}>{note}</div>
                  </div>
                  <div style={{ flexShrink: 0, background: sc.bg, color: sc.color, borderRadius: 20, padding: '1px 8px', fontSize: '0.68rem', fontFamily: 'sans-serif', whiteSpace: 'nowrap', marginTop: 2 }}>{shelf}d</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Shelf life key */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {[['1 day', '#fad4d4', '#8a1a1a'], ['3–4 days', '#fae8cc', '#8a5a1a'], ['5 days', '#d4ead4', '#2d6b2d'], ['7+ days', '#d4e4f0', '#1a4a6b']].map(([label, bg, color]) => (
          <div key={label} style={{ background: bg, color, borderRadius: 20, padding: '0.3rem 0.8rem', fontSize: '0.78rem', fontFamily: 'sans-serif' }}>{label}</div>
        ))}
      </div>

      {/* Golden rules */}
      <div style={{ background: C.dark, borderRadius: 12, padding: '1.1rem', color: C.bg }}>
        <p style={{ margin: '0 0 0.75rem', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.tag, fontFamily: 'sans-serif' }}>Golden Rules</p>
        {GOLDEN_RULES.map(([icon, rule, detail], i) => (
          <div key={i} style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start', marginBottom: i < GOLDEN_RULES.length - 1 ? '0.5rem' : 0 }}>
            <span style={{ fontSize: '0.95rem', flexShrink: 0 }}>{icon}</span>
            <div>
              <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{rule}</span>
              <span style={{ fontSize: '0.78rem', color: C.tag, marginLeft: '0.4rem', fontStyle: 'italic' }}>{detail}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
