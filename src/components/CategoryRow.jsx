import React from 'react'
import { Cable, Wind, Droplets, Zap, Snowflake, Scale, Activity, Sun, Settings } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const iconMap = { Cable, Wind, Droplets, Zap, Snowflake, Scale, Activity, Sun, Settings }

const categoriesData = [
  { name: 'Wires & Cables',   icon: 'Cable',    bg: '#1B4FD8', image: '/images/products/poly_wire.png' },
  { name: 'Fans',             icon: 'Wind',     bg: '#0891B2', image: '/images/products/havells_fan.png' },
  { name: 'Water Pumps',      icon: 'Droplets', bg: '#4338CA', image: '/images/products/kirloskar_pump.png' },
  { name: 'Power Generation', icon: 'Zap',      bg: '#D97706', image: '/images/products/vguard_stabilizer.png' },
  { name: 'Coolers',          icon: 'Snowflake',bg: '#0E7490', image: '/images/products/bajaj_cooler.png' },
  { name: 'Weighing Scales',  icon: 'Scale',    bg: '#059669', image: '/images/products/phoenix_scale.png' },
  { name: 'Power Testing',    icon: 'Activity', bg: '#DC2626', image: '/images/products/fluke_multimeter.png' },
  { name: 'Solar Lights',     icon: 'Sun',      bg: '#B45309', image: '/images/products/syska_led.png' },
  { name: 'Motors',           icon: 'Settings', bg: '#6D28D9', image: '/images/products/orient_motor.png' },
]

export default function CategoryRow() {
  const navigate = useNavigate()

  return (
    <div style={{ borderBottom: '1px solid #E2E8F0', background: '#fff' }}>
      <div
        className="scrollbar-hide"
        style={{ display: 'flex', overflowX: 'auto', padding: '0.875rem 1.5rem', gap: '1.25rem', alignItems: 'center' }}
      >
        {categoriesData.map(cat => {
          const Icon = iconMap[cat.icon]
          return (
            <button
              key={cat.name}
              onClick={() => navigate(`/shop?category=${encodeURIComponent(cat.name)}`)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: '0.45rem', border: 'none', background: 'transparent',
                cursor: 'pointer', minWidth: '68px', padding: '0.25rem 0.5rem',
                borderRadius: '0px', transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#EEF2FF'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{
                width: '52px', height: '52px', borderRadius: '0px',
                background: cat.image ? '#fff' : cat.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, transition: 'transform 0.2s ease',
                overflow: 'hidden',
                padding: cat.image ? '0.2rem' : '0',
                border: cat.image ? '1px solid #E2E8F0' : 'none'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                {cat.image ? (
                  <img src={cat.image} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                ) : (
                  Icon && <Icon size={24} color="#fff" />
                )}
              </div>
              <span style={{
                fontSize: '0.68rem', color: '#64748B', fontWeight: 600,
                textAlign: 'center', lineHeight: 1.3, whiteSpace: 'nowrap',
              }}>
                {cat.name}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
