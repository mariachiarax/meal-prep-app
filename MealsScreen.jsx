import { useState } from 'react';
import { C } from '../theme';

function Steps({ steps, color }) {
  if (!steps) return null;
  return (
    <div style={{ background: C.cream, borderRadius: 8, padding: '0.75rem 0.85rem', marginTop: '0.65rem' }}>
      <p style={{ margin: '0 0 0.5rem', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: C.mid, fontFamily: 'sans-serif' }}>How to make it</p>
      {steps.map((s, i) => (
        <div key={i} style={{ display: 'flex', gap: '0.6rem', marginBottom: i < steps.length - 1 ? '0.45rem' : 0 }}>
          <span style={{ flexShrink: 0, background: color, color: '#fff', borderRadius: '50%', width: 18, height: 18, fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', fontWeight: 700, marginTop: 2 }}>{i + 1}</span>
          <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>{s}</p>
        </div>
      ))}
    </div>
  );
}

function NutritionBadge({ text }) {
  if (!text) return null;
  return (
    <span style={{ background: C.cream, color: C.mid, borderRadius: 20, padding: '2px 10px', fontSize: '0.7rem', fontFamily: 'sans-serif', whiteSpace: 'nowrap' }}>📊 {text}</span>
  );
}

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
        borderRadius: 20, padding: '0.2rem 0.65rem',
        fontSize: '0.82rem', cursor: 'pointer',
        marginBottom: '0.3rem', marginRight: '0.3rem',
        transition: 'all 0.15s', userSelect: 'none',
      }}
      title={added ? 'Tap to remove from list' : 'Tap to add to shopping list'}
    >
      {added ? '✓ ' : '+ '}{item}
    </span>
  );
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const MEAL_TABS = [['breakfast', '🌅 Breakfast'], ['lunch', '🥗 Lunch'], ['dinner', '🍽️ Dinner']];

export default function MealsScreen({ week, shoppingList, addToList, removeFromList }) {
  const [activeDay, setActiveDay] = useState('Mon');
  const [mealTab, setMealTab] = useState('lunch');

  const inList = (item) => {
    const clean = item.replace(/\(.*?\)/g, '').trim();
    return shoppingList.some(i => i.name.toLowerCase() === clean.toLowerCase());
  };

  const breakfast = week.breakfasts.find(b => b.day === activeDay);
  const lunch = week.lunches.find(l => l.day === activeDay);
  const dinner = week.dinners.find(d => d.day === activeDay);
  const activeColor = mealTab === 'breakfast' ? C.tan : mealTab === 'lunch' ? lunch?.color : dinner?.color;

  return (
    <div>
      {/* Day tabs */}
      <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '0.6rem' }}>
        {DAYS.map(d => {
          const din = week.dinners.find(x => x.day === d);
          const active = activeDay === d;
          return (
            <button key={d} onClick={() => setActiveDay(d)} style={{
              flex: 1, padding: '0.45rem 0.2rem',
              background: active ? activeColor : C.light,
              color: active ? '#fff' : '#6b5c40',
              border: 'none', borderRadius: 6, cursor: 'pointer',
              fontFamily: 'sans-serif', fontSize: '0.75rem',
              fontWeight: active ? 600 : 400, transition: 'all 0.2s',
            }}>
              <div style={{ fontSize: '0.9rem', marginBottom: 1 }}>
                {mealTab === 'breakfast' ? week.breakfasts.find(b => b.day === d)?.icon
                  : mealTab === 'lunch' ? week.lunches.find(l => l.day === d)?.icon
                  : week.dinners.find(x => x.day === d)?.icon}
              </div>
              {d}
              {din?.gymDay && <div style={{ fontSize: '0.55rem', opacity: 0.85 }}>🏋️</div>}
            </button>
          );
        })}
      </div>

      {/* Meal type toggle */}
      <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '1rem' }}>
        {MEAL_TABS.map(([tab, label]) => (
          <button key={tab} onClick={() => setMealTab(tab)} style={{
            flex: 1, padding: '0.4rem',
            background: mealTab === tab ? C.dark : C.light,
            color: mealTab === tab ? C.bg : '#6b5c40',
            border: 'none', borderRadius: 6, cursor: 'pointer',
            fontFamily: 'sans-serif', fontSize: '0.76rem',
            fontWeight: mealTab === tab ? 600 : 400, transition: 'all 0.2s',
          }}>{label}</button>
        ))}
      </div>

      {/* Breakfast */}
      {mealTab === 'breakfast' && breakfast && (
        <div style={{ background: C.white, borderRadius: 12, padding: '1.25rem', boxShadow: '0 2px 12px rgba(44,36,22,0.08)', borderTop: `4px solid ${C.tan}` }}>
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', color: C.tan }}>{breakfast.icon} {breakfast.name}</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            {breakfast.desc.split(', ').map((item, i) => (
              <IngredientChip key={i} item={item} inList={inList} onAdd={addToList} onRemove={removeFromList} />
            ))}
          </div>
          <div style={{ background: C.greenLight, borderRadius: 8, padding: '0.6rem 0.85rem' }}>
            <p style={{ margin: '0 0 0.2rem', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: C.green, fontFamily: 'sans-serif' }}>📊 Nutrition</p>
            <p style={{ margin: 0, fontSize: '0.84rem' }}>{breakfast.nutrients}</p>
          </div>
          <div style={{ marginTop: '0.65rem', background: '#fffbf0', borderRadius: 8, padding: '0.6rem 0.85rem' }}>
            <p style={{ margin: '0 0 0.2rem', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: C.tan, fontFamily: 'sans-serif' }}>Seed cycling</p>
            <p style={{ margin: 0, fontSize: '0.82rem', fontStyle: 'italic' }}>Days 1–14 → flaxseeds + pumpkin seeds. Days 15–28 → sesame + sunflower seeds.</p>
          </div>
        </div>
      )}

      {/* Lunch */}
      {mealTab === 'lunch' && lunch && (
        <div style={{ background: C.white, borderRadius: 12, padding: '1.25rem', boxShadow: '0 2px 12px rgba(44,36,22,0.08)', borderTop: `4px solid ${lunch.color}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.6rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: lunch.color }}>{lunch.icon} {lunch.name}</h3>
            <NutritionBadge text={lunch.nutrition} />
          </div>
          {lunch.fresh?.length > 0 && (
            <div style={{ background: '#fff8e8', borderRadius: 8, padding: '0.6rem 0.85rem', marginBottom: '0.75rem' }}>
              <p style={{ margin: '0 0 0.2rem', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#a07020', fontFamily: 'sans-serif' }}>🛍️ Buy fresh today</p>
              {lunch.fresh.map((f, i) => <p key={i} style={{ margin: 0, fontSize: '0.85rem' }}>{f}</p>)}
            </div>
          )}
          <p style={{ margin: '0 0 0.4rem', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: C.mid, fontFamily: 'sans-serif' }}>What goes in it</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            {lunch.components.map((c, i) => (
              <IngredientChip key={i} item={c} inList={inList} onAdd={addToList} onRemove={removeFromList} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 140, background: C.greenLight, borderRadius: 8, padding: '0.6rem 0.75rem' }}>
              <p style={{ margin: '0 0 0.2rem', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: C.green, fontFamily: 'sans-serif' }}>Assembly</p>
              <p style={{ margin: 0, fontSize: '0.83rem' }}>{lunch.assemble}</p>
            </div>
            <div style={{ flex: 1, minWidth: 140, background: C.cream, borderRadius: 8, padding: '0.6rem 0.75rem' }}>
              <p style={{ margin: '0 0 0.2rem', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: C.brown, fontFamily: 'sans-serif' }}>Tip</p>
              <p style={{ margin: 0, fontSize: '0.83rem', fontStyle: 'italic' }}>{lunch.note}</p>
            </div>
          </div>
          <Steps steps={lunch.steps} color={lunch.color} />
        </div>
      )}

      {/* Dinner */}
      {mealTab === 'dinner' && dinner && (
        <div style={{ background: C.white, borderRadius: 12, padding: '1.25rem', boxShadow: '0 2px 12px rgba(44,36,22,0.08)', borderTop: `4px solid ${dinner.color}` }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: dinner.color }}>{dinner.icon} {dinner.name}</h3>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <span style={{ background: C.greenLight, color: C.green, borderRadius: 20, padding: '2px 9px', fontSize: '0.72rem', fontFamily: 'sans-serif' }}>⏱ {dinner.time}</span>
              {dinner.gymDay && <span style={{ background: C.brownLight, color: C.brown, borderRadius: 20, padding: '2px 9px', fontSize: '0.72rem', fontFamily: 'sans-serif' }}>🏋️ Gym</span>}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '0.65rem' }}>
            <div style={{ background: C.greenLight, borderRadius: 8, padding: '0.65rem 0.85rem' }}>
              <p style={{ margin: '0 0 0.3rem', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: C.green, fontFamily: 'sans-serif' }}>🌿 Your plate</p>
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {dinner.veggie.map((v, i) => (
                  <IngredientChip key={i} item={v} inList={inList} onAdd={addToList} onRemove={removeFromList} />
                ))}
              </div>
            </div>
            <div style={{ background: C.brownLight, borderRadius: 8, padding: '0.65rem 0.85rem' }}>
              <p style={{ margin: '0 0 0.3rem', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: C.brown, fontFamily: 'sans-serif' }}>🍗 His plate</p>
              <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                {dinner.meat.map((m, i) => <li key={i} style={{ fontSize: '0.86rem', marginBottom: 2 }}>{m}</li>)}
              </ul>
            </div>
          </div>
          <div style={{ background: C.cream, borderRadius: 8, padding: '0.6rem 0.85rem' }}>
            <p style={{ margin: '0 0 0.2rem', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: C.brown, fontFamily: 'sans-serif' }}>Tip</p>
            <p style={{ margin: 0, fontSize: '0.83rem', fontStyle: 'italic' }}>{dinner.tip}</p>
          </div>
          <Steps steps={dinner.steps} color={dinner.color} />
        </div>
      )}
    </div>
  );
}
