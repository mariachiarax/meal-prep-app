import { useState } from 'react';
import { C } from './theme';
import { weeks } from './data';
import { useStorage } from './useStorage';
import MealsScreen from './screens/MealsScreen';
import ShoppingScreen from './screens/ShoppingScreen';
import MyListScreen from './screens/MyListScreen';
import PrepScreen from './screens/PrepScreen';
import DessertsScreen from './screens/DessertsScreen';

const NAV = [
  { id: 'meals',    icon: '🍽️', label: 'Meals'    },
  { id: 'shopping', icon: '🛒', label: 'Shop'     },
  { id: 'mylist',   icon: '🛍️', label: 'My List'  },
  { id: 'prep',     icon: '📋', label: 'Prep'     },
  { id: 'desserts', icon: '🍫', label: 'Desserts' },
];

export default function App() {
  const [activeScreen, setActiveScreen] = useState('meals');
  const [activeWeek, setActiveWeek] = useState(0);
  const [shoppingList, setShoppingList] = useStorage('shopping-list', []);

  const week = weeks[activeWeek];

  // Shopping list helpers
  const addToList = (item) => {
    const clean = item.replace(/\(.*?\)/g, '').trim();
    setShoppingList(prev => {
      if (prev.find(i => i.name.toLowerCase() === clean.toLowerCase())) return prev;
      return [...prev, { name: clean, checked: false }];
    });
  };

  const removeFromList = (item) => {
    const clean = typeof item === 'string' && item.includes('(')
      ? item.replace(/\(.*?\)/g, '').trim()
      : item;
    setShoppingList(prev => prev.filter(i => i.name.toLowerCase() !== clean.toLowerCase()));
  };

  const toggleChecked = (name) =>
    setShoppingList(prev => prev.map(i => i.name === name ? { ...i, checked: !i.checked } : i));

  const clearChecked = () =>
    setShoppingList(prev => prev.filter(i => !i.checked));

  const listCount = shoppingList.filter(i => !i.checked).length;

  return (
    <div style={{ fontFamily: "'Georgia','Times New Roman',serif", background: C.bg, minHeight: '100dvh', color: C.dark, paddingBottom: 72 }}>

      {/* Header */}
      <div style={{ background: C.dark, padding: '1.25rem 1rem 1rem', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
            <div>
              <p style={{ color: C.tag, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', margin: 0 }}>4-Week Rotation</p>
              <h1 style={{ color: C.bg, fontSize: '1.3rem', fontWeight: 400, margin: 0, letterSpacing: '-0.02em' }}>Meal Prep</h1>
            </div>
            {/* Week selector pills */}
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              {weeks.map((w, i) => (
                <button key={i} onClick={() => setActiveWeek(i)} style={{
                  padding: '0.3rem 0.6rem',
                  background: activeWeek === i ? C.green : 'transparent',
                  color: activeWeek === i ? '#fff' : C.tag,
                  border: `1px solid ${activeWeek === i ? C.green : '#4a3e2c'}`,
                  borderRadius: 20, cursor: 'pointer',
                  fontFamily: 'sans-serif', fontSize: '0.72rem',
                  fontWeight: activeWeek === i ? 600 : 400,
                  transition: 'all 0.2s',
                }}>W{i + 1}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 600, margin: '0 auto', padding: '1rem' }}>
        {activeScreen === 'meals' && (
          <MealsScreen week={week} shoppingList={shoppingList} addToList={addToList} removeFromList={removeFromList} />
        )}
        {activeScreen === 'shopping' && (
          <ShoppingScreen week={week} shoppingList={shoppingList} addToList={addToList} removeFromList={removeFromList} />
        )}
        {activeScreen === 'mylist' && (
          <MyListScreen shoppingList={shoppingList} toggleChecked={toggleChecked} removeFromList={removeFromList} clearChecked={clearChecked} />
        )}
        {activeScreen === 'prep' && <PrepScreen />}
        {activeScreen === 'desserts' && <DessertsScreen />}
      </div>

      {/* Bottom nav bar */}
      <nav style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: C.dark, borderTop: '1px solid #3a2e20',
        display: 'flex', zIndex: 100,
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}>
        {NAV.map(({ id, icon, label }) => {
          const active = activeScreen === id;
          const badge = id === 'mylist' && listCount > 0;
          return (
            <button key={id} onClick={() => setActiveScreen(id)} style={{
              flex: 1, padding: '0.6rem 0.25rem 0.5rem',
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.15rem',
              color: active ? C.green : C.tag,
              transition: 'color 0.2s',
              position: 'relative',
            }}>
              <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>{icon}</span>
              <span style={{ fontSize: '0.62rem', fontFamily: 'sans-serif', fontWeight: active ? 600 : 400 }}>{label}</span>
              {badge && (
                <span style={{
                  position: 'absolute', top: 4, right: '50%', transform: 'translateX(8px)',
                  background: C.green, color: '#fff', borderRadius: '50%',
                  width: 16, height: 16, fontSize: '0.6rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'sans-serif', fontWeight: 700,
                }}>{listCount}</span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
