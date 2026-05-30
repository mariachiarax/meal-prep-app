import { useState } from 'react';
import { C } from '../theme';
import { STAPLES } from '../data';

function IngredientChip({ item, inList, onAdd, onRemove }) {
  const added = inList(item);
  return (
    <span
      onClick={() => added ? onRemove(item) : onAdd(item)}
      style={{
        display: 'inline-block',
        background: added ? '#d4ead4' : C.cream,
        color: added ? '#2d6b2d' : C.dark,
        border: `1px solid ${added ? '#a0cfa0' : '#d8d0c0'}`,
        borderRadius: 20, padding: '0.25rem 0.7rem',
        fontSize: '0.82rem', cursor: 'pointer',
        marginBottom: '0.35rem', marginRight: '0.35rem',
        transition: 'all 0.15s', userSelect: 'none',
      }}
    >
      {added ? '✓ ' : '+ '}{item}
    </span>
  );
}

const CATEGORIES = [
  ['🥦 Fresh Produce', 'produce', '#4a7c59'],
  ['❄️ Fridge', 'fridge', '#4a6b7c'],
  ['🥫 Pantry & Tins', 'pantry', '#7c5c4a'],
  ['🌅 Breakfast', 'breakfast', '#7c6b4a'],
  ['🧊 Freezer', 'freezer', '#6b4a7c'],
];

export default function ShoppingScreen({ week, shoppingList, addToList, removeFromList }) {
  const [shopTab, setShopTab] = useState('sunday');

  const inList = (item) => {
    const clean = item.replace(/\(.*?\)/g, '').trim();
    return shoppingList.some(i => i.name.toLowerCase() === clean.toLowerCase());
  };

  const shopData = shopTab === 'sunday' ? week.shopping.sunday
    : shopTab === 'wednesday' ? week.shopping.wednesday
    : null;

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1rem' }}>
        {[['sunday', '🌿 Sunday'], ['wednesday', '🔄 Wednesday'], ['staples', '📦 Staples']].map(([id, label]) => (
          <button key={id} onClick={() => setShopTab(id)} style={{
            flex: 1, padding: '0.5rem 0.25rem',
            background: shopTab === id ? C.dark : C.light,
            color: shopTab === id ? C.bg : '#6b5c40',
            border: 'none', borderRadius: 6, cursor: 'pointer',
            fontFamily: 'sans-serif', fontSize: '0.72rem',
            fontWeight: shopTab === id ? 600 : 400, transition: 'all 0.2s',
          }}>{label}</button>
        ))}
      </div>

      {shopTab === 'staples' ? (
        <div style={{ background: C.white, borderRadius: 12, padding: '1.25rem', boxShadow: '0 2px 12px rgba(44,36,22,0.08)' }}>
          <p style={{ margin: '0 0 0.75rem', fontSize: '0.78rem', color: C.mid, fontStyle: 'italic' }}>Keep these stocked — they underpin every week.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {STAPLES.map((s, i) => (
              <IngredientChip key={i} item={s} inList={inList} onAdd={addToList} onRemove={removeFromList} />
            ))}
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {CATEGORIES.map(([label, key, color]) => {
            const items = shopData?.[key] || [];
            if (!items.length) return null;
            return (
              <div key={key} style={{ background: C.white, borderRadius: 10, padding: '1rem', boxShadow: '0 2px 8px rgba(44,36,22,0.06)', borderLeft: `3px solid ${color}` }}>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color, fontFamily: 'sans-serif', fontWeight: 600 }}>{label}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                  {items.map((item, i) => (
                    <IngredientChip key={i} item={item} inList={inList} onAdd={addToList} onRemove={removeFromList} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
