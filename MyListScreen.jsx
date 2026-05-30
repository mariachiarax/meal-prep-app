import { C } from '../theme';

export default function MyListScreen({ shoppingList, toggleChecked, removeFromList, clearChecked }) {
  const remaining = shoppingList.filter(i => !i.checked).length;
  const ticked = shoppingList.filter(i => i.checked).length;

  return (
    <div>
      {shoppingList.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 1rem', color: C.mid }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🛍️</div>
          <p style={{ margin: '0 0 0.5rem', fontSize: '0.95rem', fontWeight: 500, color: C.dark }}>Your list is empty</p>
          <p style={{ margin: 0, fontSize: '0.85rem', fontStyle: 'italic' }}>Tap any ingredient in Meals or Shopping to add it here</p>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
            <p style={{ margin: 0, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: C.mid, fontFamily: 'sans-serif' }}>
              {remaining} remaining · {ticked} ticked
            </p>
            {ticked > 0 && (
              <button onClick={clearChecked} style={{
                background: 'none', border: `1px solid ${C.mid}`, borderRadius: 20,
                padding: '0.2rem 0.75rem', fontSize: '0.75rem', color: C.mid,
                cursor: 'pointer', fontFamily: 'sans-serif',
              }}>Clear ticked</button>
            )}
          </div>

          {/* Remaining items first */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: ticked > 0 ? '1rem' : 0 }}>
            {shoppingList.filter(i => !i.checked).map(item => (
              <ListItem key={item.name} item={item} onToggle={toggleChecked} onRemove={removeFromList} />
            ))}
          </div>

          {/* Ticked items below */}
          {ticked > 0 && (
            <>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: C.mid, fontFamily: 'sans-serif' }}>✓ Got it</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {shoppingList.filter(i => i.checked).map(item => (
                  <ListItem key={item.name} item={item} onToggle={toggleChecked} onRemove={removeFromList} />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

function ListItem({ item, onToggle, onRemove }) {
  return (
    <div
      onClick={() => onToggle(item.name)}
      style={{
        display: 'flex', alignItems: 'center', gap: '0.75rem',
        padding: '0.65rem 0.9rem',
        background: item.checked ? '#f0f7f0' : '#fff',
        borderRadius: 10,
        boxShadow: '0 1px 6px rgba(44,36,22,0.07)',
        cursor: 'pointer',
        opacity: item.checked ? 0.65 : 1,
        transition: 'all 0.15s',
        borderLeft: `3px solid ${item.checked ? '#4a7c59' : '#e8e0d0'}`,
      }}
    >
      <div style={{
        width: 20, height: 20, flexShrink: 0, borderRadius: '50%',
        background: item.checked ? '#4a7c59' : 'transparent',
        border: `2px solid ${item.checked ? '#4a7c59' : '#c8bead'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.15s',
      }}>
        {item.checked && <span style={{ color: '#fff', fontSize: '0.7rem', fontWeight: 'bold' }}>✓</span>}
      </div>
      <span style={{
        flex: 1, fontSize: '0.9rem',
        textDecoration: item.checked ? 'line-through' : 'none',
        color: item.checked ? '#8a7860' : '#2c2416',
      }}>{item.name}</span>
      <button
        onClick={e => { e.stopPropagation(); onRemove(item.name); }}
        style={{ background: 'none', border: 'none', color: '#c8bead', cursor: 'pointer', fontSize: '1.1rem', padding: 0, lineHeight: 1 }}
      >×</button>
    </div>
  );
}
