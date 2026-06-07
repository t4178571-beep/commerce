import React from 'react'
import {
  Cable, Wind, Droplets, Zap, Snowflake, Scale, Activity, Sun, Settings, Package
} from 'lucide-react'

const iconMap = {
  'Wires & Cables': { icon: Cable, bg: '#1B4FD8' },
  'Fans':           { icon: Wind,     bg: '#0891B2' },
  'Water Pumps':    { icon: Droplets, bg: '#4338CA' },
  'Power Generation':{ icon: Zap,    bg: '#D97706' },
  'Coolers':        { icon: Snowflake,bg: '#0E7490' },
  'Weighing Scales':{ icon: Scale,   bg: '#059669' },
  'Power Testing':  { icon: Activity, bg: '#DC2626' },
  'Solar Lights':   { icon: Sun,     bg: '#B45309' },
  'Motors':         { icon: Settings, bg: '#6D28D9' },
}

export default function ProductImage({ product, height = 128, borderRadius = '0', className = '' }) {
  const catInfo = iconMap[product.category]
  const bg = catInfo ? catInfo.bg : '#1B4FD8'
  const Icon = catInfo ? catInfo.icon : Package

  if (product.image) {
    return (
      <div className={className} style={{
        height: `${height}px`,
        width: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: borderRadius, flexShrink: 0,
        overflow: 'hidden',
        background: '#fff',
      }}>
        <img 
          src={product.image} 
          alt={product.name}
          style={{
            width: '100%', height: '100%', objectFit: 'contain',
            transition: 'transform 0.3s ease',
            padding: '1rem'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        />
      </div>
    )
  }

  return (
    <div className={className} style={{
      height: `${height}px`,
      background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      borderRadius: borderRadius, flexShrink: 0,
    }}>
      <Icon size={Math.round(height * 0.36)} color="rgba(255,255,255,0.88)" />
    </div>
  )
}
