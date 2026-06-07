import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Zap, Wind, Droplets, Truck, Clock, ShieldCheck, Cable, X,
  Flame, Star, ArrowRight, Package, Tag, RotateCcw
} from 'lucide-react'
import { products, brands, flashDeals } from '../data/products'
import { useCart } from '../context/AppContext'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'

function useCountdown(init = { h: 5, m: 42, s: 18 }) {
  const [t, setT] = useState(init)
  useEffect(() => {
    const id = setInterval(() => {
      setT(p => {
        let { h, m, s } = p
        s--; if (s < 0) { s = 59; m-- }; if (m < 0) { m = 59; h-- }; if (h < 0) { h = 5; m = 59; s = 59 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(id)
  }, [])
  const pad = n => String(n).padStart(2, '0')
  return `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}`
}

function AdPopup({ onClose }) {
  const navigate = useNavigate()
  const featured = products.slice(0, 3)
  return (
    <div className="overlay" style={{ zIndex: 400 }}>
      <div className="animate-scaleIn ad-popup-container" style={{
        background: '#fff', borderRadius: '0px',
        maxWidth: '580px', width: 'calc(100% - 2rem)',
        border: '1px solid #E2E8F0',
        boxShadow: '0 24px 60px rgba(10,15,30,0.18)',
      }}>
        <div className="ad-popup-left" style={{
          background: '#1B4FD8', padding: '2rem 1.5rem',
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.15)', borderRadius: '0px',
            padding: '0.3rem 0.75rem', width: 'fit-content',
          }}>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Limited Time
            </span>
          </div>
          <h2 style={{ fontSize: '1.625rem', fontWeight: 900, color: '#fff', lineHeight: 1.15 }}>
            Get 20% Off
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.6 }}>
            On your first order. Enter code at checkout:
          </p>
          <div style={{
            background: 'rgba(255,255,255,0.12)', border: '2px dashed rgba(255,255,255,0.4)',
            borderRadius: '0px', padding: '0.625rem 1rem', textAlign: 'center',
          }}>
            <span style={{ fontWeight: 900, color: '#fff', fontSize: '1.15rem', letterSpacing: '3px' }}>EBAJAR20</span>
          </div>
          <div style={{
            width: '64px', height: '64px', background: 'rgba(255,255,255,0.12)',
            borderRadius: '0px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={32} color="#fff" />
          </div>
          <button className="btn btn-outline-white btn-full" onClick={() => { navigate('/shop'); onClose() }}>
            Shop Now <ArrowRight size={14} />
          </button>
        </div>
        <div className="ad-popup-right" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0A0F1E' }}>🔥 Hot Right Now</h3>
            <button onClick={onClose} style={{
              background: '#F1F5F9', border: 'none', cursor: 'pointer',
              color: '#64748B', padding: '0.3rem', borderRadius: '0px', display: 'flex',
            }}>
              <X size={17} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', overflowY: 'auto' }}>
            {featured.map(p => (
              <div key={p.id} style={{
                display: 'flex', gap: '0.75rem', alignItems: 'center',
                padding: '0.75rem', background: '#F8FAFF', borderRadius: '0px',
                border: '1px solid #E2E8F0', cursor: 'pointer', transition: 'border-color 0.15s',
              }}
                onClick={() => { navigate(`/product/${p.id}`); onClose() }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#1B4FD8'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#E2E8F0'}
              >
                <div style={{ width: '46px', height: '46px', borderRadius: '0px', overflow: 'hidden', flexShrink: 0 }}>
                  <ProductImage product={p} height={46} borderRadius="0px" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0A0F1E', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</p>
                  <p style={{ fontSize: '0.83rem', fontWeight: 800, color: '#1B4FD8', marginTop: '0.1rem' }}>₹{p.price.toLocaleString()}</p>
                </div>
                <span style={{ fontSize: '0.72rem', color: '#1B4FD8', fontWeight: 700, flexShrink: 0 }}>Grab →</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function FloatingDeal() {
  const navigate = useNavigate()
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(true)
  const [key, setKey] = useState(0)
  const hotP = products.slice(3, 6)

  useEffect(() => {
    const id = setInterval(() => { setIdx(i => (i + 1) % 3); setKey(k => k + 1) }, 5000)
    return () => clearInterval(id)
  }, [])

  if (!visible) return null
  const p = hotP[idx]

  return (
    <div key={key} className="animate-fadeIn hide-mobile" style={{
      position: 'fixed', bottom: '1.5rem', left: '1.5rem', zIndex: 200,
      width: '215px', background: '#fff', borderRadius: '0px',
      border: '1px solid #E2E8F0', boxShadow: '0 8px 32px rgba(0,0,0,0.14)',
      cursor: 'pointer', overflow: 'hidden',
    }} onClick={() => navigate(`/product/${p.id}`)}>
      <div style={{
        background: '#0A0F1E', padding: '0.4rem 0.75rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.04em' }}>🔥 HOT DEAL</span>
        <button onClick={e => { e.stopPropagation(); setVisible(false) }} style={{
          background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.5)',
          cursor: 'pointer', display: 'flex', padding: 0, lineHeight: 1,
        }}>
          <X size={13} />
        </button>
      </div>
      <div style={{ display: 'flex', gap: '0.625rem', alignItems: 'center', padding: '0.75rem' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '0px', overflow: 'hidden', flexShrink: 0 }}>
          <ProductImage product={p} height={44} borderRadius="0px" />
        </div>
        <div>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0A0F1E', lineHeight: 1.35 }}>
            {p.name.length > 24 ? p.name.slice(0, 24) + '…' : p.name}
          </p>
          <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1B4FD8', marginTop: '0.15rem' }}>₹{p.price.toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const countdown = useCountdown()
  const [showAd, setShowAd] = useState(false)

  useEffect(() => {
    if (!sessionStorage.getItem('em_ad_shown')) {
      const t = setTimeout(() => {
        setShowAd(true)
        sessionStorage.setItem('em_ad_shown', '1')
      }, 5000)
      return () => clearTimeout(t)
    }
  }, [])

  const brandList = [...brands, ...brands, ...brands]

  return (
    <div style={{ background: '#F8F9FA' }}>
      {showAd && <AdPopup onClose={() => setShowAd(false)} />}
      <FloatingDeal />

      {/* ── HERO ── */}
      <section className="responsive-sec-pad">
        <div className="container">
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {/* Main hero card */}
            <div className="hero-card" style={{
              flex: '2 1 340px', background: '#0A0F1E',
              borderRadius: '0px', padding: '2.5rem 2rem',
              position: 'relative', overflow: 'hidden',
              minHeight: '280px', display: 'flex', flexDirection: 'column', justifyContent: 'center',
            }}>
              <div style={{ position: 'absolute', right: '-24px', bottom: '-24px', opacity: 0.06 }}>
                <Zap size={200} color="#fff" />
              </div>
              <div style={{
                position: 'absolute', top: 0, right: 0, bottom: 0, width: '4px',
                background: '#1B4FD8',
              }} />
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                background: '#1B4FD8', color: '#fff',
                borderRadius: '0px', padding: '0.3rem 0.75rem',
                fontSize: '0.72rem', fontWeight: 800, marginBottom: '1rem',
                width: 'fit-content', letterSpacing: '0.06em', textTransform: 'uppercase',
              }}>
                <Zap size={11} /> New Arrivals
              </span>
              <h1 style={{
                fontSize: 'clamp(1.4rem, 3.5vw, 2.1rem)', fontWeight: 900,
                color: '#fff', lineHeight: 1.15, marginBottom: '0.875rem',
                maxWidth: '380px', letterSpacing: '-0.03em',
              }}>
                Power Your World with Quality Electronics
              </h1>
              <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '1.75rem', lineHeight: 1.6 }}>
                Shop trusted brands at best prices. 12+ categories, 100+ brands.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button className="btn btn-primary btn-lg" onClick={() => navigate('/shop')} style={{ borderRadius: '0px' }}>
                  Shop Now <ArrowRight size={16} />
                </button>
                <button className="btn btn-outline-white btn-lg" onClick={() => navigate('/shop?category=Fans')} style={{ borderRadius: '0px' }}>
                  Browse Deals
                </button>
              </div>
            </div>

            {/* 4 promo cards */}
            <div className="grid-promo-cards" style={{ flex: '1 1 200px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {[
                { icon: Truck,       label: 'Free Shipping',   sub: 'Orders ₹500+',     bg: '#fff',     border: '#E2E8F0',  textC: '#0A0F1E', subC: '#64748B', iconC: '#1B4FD8', iconBg: '#EEF2FF' },
                { icon: Tag,         label: 'Best Prices',     sub: 'Top brand deals',  bg: '#1B4FD8',  border: '#1B4FD8',  textC: '#fff',    subC: 'rgba(255,255,255,0.65)', iconC: '#fff', iconBg: 'rgba(255,255,255,0.15)' },
                { icon: RotateCcw,   label: 'Easy Returns',    sub: 'Within 60 days',   bg: '#0A0F1E',  border: '#0A0F1E',  textC: '#fff',    subC: '#64748B',  iconC: '#60A5FA', iconBg: '#1A1F35' },
                { icon: ShieldCheck, label: 'Safe Checkout',   sub: '100% secure',      bg: '#fff',     border: '#E2E8F0',  textC: '#0A0F1E', subC: '#64748B', iconC: '#10B981', iconBg: '#ECFDF5' },
              ].map((card, i) => (
                <div key={i} style={{
                  background: card.bg, borderRadius: '0px', padding: '1.25rem',
                  border: `1.5px solid ${card.border}`,
                  display: 'flex', flexDirection: 'column', gap: '0.5rem',
                }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '0px',
                    background: card.iconBg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <card.icon size={18} color={card.iconC} />
                  </div>
                  <p style={{ fontWeight: 700, fontSize: '0.82rem', color: card.textC, lineHeight: 1.3 }}>{card.label}</p>
                  <p style={{ fontSize: '0.73rem', color: card.subC }}>{card.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="responsive-sec-pad">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h2 className="section-heading">Featured Products</h2>
              <p style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '0.2rem' }}>Handpicked for you</p>
            </div>
            <button onClick={() => navigate('/shop')} style={{
              background: 'transparent', border: '1.5px solid #E2E8F0',
              borderRadius: '0px', padding: '0.4rem 0.875rem', cursor: 'pointer',
              fontSize: '0.82rem', fontWeight: 700, color: '#1B4FD8',
              display: 'flex', alignItems: 'center', gap: '0.3rem', transition: 'all 0.15s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#EEF2FF'; e.currentTarget.style.borderColor = '#1B4FD8' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#E2E8F0' }}
            >
              View All <ArrowRight size={13} />
            </button>
          </div>
          <div className="scrollbar-hide" style={{ display: 'flex', gap: '0.875rem', overflowX: 'auto', paddingBottom: '0.75rem' }}>
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ── USP STRIP ── */}
      <section className="responsive-sec-pad">
        <div className="container">
          <div className="grid-usp-strip" style={{
            background: '#fff', border: '1px solid #E2E8F0', borderRadius: '0px',
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          }}>
            {[
              { icon: Truck,       title: 'Fast Free Shipping',  sub: 'On orders over ₹500' },
              { icon: Clock,       title: 'Next Day Delivery',   sub: 'Select pincodes' },
              { icon: ShieldCheck, title: 'Secure Payment',      sub: '100% safe checkout' },
            ].map((item, i) => (
              <div key={i} className="grid-usp-item" style={{
                display: 'flex', alignItems: 'center', gap: '0.875rem',
                padding: '1.25rem 1.5rem',
                borderRight: i < 2 ? '1px solid #E2E8F0' : 'none',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '0px',
                  background: '#EEF2FF', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', flexShrink: 0,
                }}>
                  <item.icon size={21} color="#1B4FD8" />
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: '0.875rem', color: '#0A0F1E' }}>{item.title}</p>
                  <p style={{ fontSize: '0.77rem', color: '#64748B', marginTop: '0.1rem' }}>{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORY PROMO ── */}
      <section className="responsive-sec-pad">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.875rem' }}>
            {[
              { title: 'Wires & Cables', sub: 'ISI certified, all gauges', icon: Cable,    bg: '#1B4FD8', cat: 'Wires & Cables' },
              { title: 'Fans & Coolers', sub: 'Stay cool this summer',     icon: Wind,     bg: '#0A0F1E', cat: 'Fans' },
              { title: 'Water Pumps',    sub: 'Industrial & domestic',      icon: Droplets, bg: '#1438A8', cat: 'Water Pumps' },
            ].map((card, i) => (
              <div key={i} style={{
                background: card.bg, borderRadius: '0px', padding: '1.75rem',
                display: 'flex', flexDirection: 'column', gap: '0.625rem',
                position: 'relative', overflow: 'hidden', minHeight: '170px',
              }}>
                <div style={{ position: 'absolute', right: '1rem', bottom: '1rem', opacity: 0.08 }}>
                  <card.icon size={80} color="#fff" />
                </div>
                <div style={{
                  width: '42px', height: '42px', background: 'rgba(255,255,255,0.12)',
                  borderRadius: '0px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <card.icon size={22} color="#fff" />
                </div>
                <p style={{ fontWeight: 800, fontSize: '1rem', color: '#fff', letterSpacing: '-0.02em' }}>{card.title}</p>
                <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.55)' }}>{card.sub}</p>
                <button onClick={() => navigate(`/shop?category=${encodeURIComponent(card.cat)}`)}
                  className="btn btn-outline-white btn-sm" style={{ width: 'fit-content', marginTop: '0.25rem', borderRadius: '0px' }}>
                  Explore Range <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FLASH DEALS ── */}
      <section className="responsive-sec-pad">
        <div className="container">
          <div style={{
            background: '#0A0F1E', borderRadius: '0px',
            padding: '1.5rem',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                <div style={{
                  background: '#1B4FD8', width: '32px', height: '32px',
                  borderRadius: '0px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Flame size={17} color="#fff" />
                </div>
                <div>
                  <h2 style={{ color: '#fff', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>Flash Deals</h2>
                  <p style={{ color: '#475569', fontSize: '0.73rem' }}>Limited stock — grab fast</p>
                </div>
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                background: '#1A1F35', border: '1px solid #2D3555',
                borderRadius: '0px', padding: '0.5rem 1rem',
              }}>
                <span style={{ color: '#64748B', fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Ends in</span>
                <span style={{ color: '#3B82F6', fontWeight: 800, fontSize: '1rem', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                  {countdown}
                </span>
              </div>
            </div>

            <div className="scrollbar-hide" style={{ display: 'flex', gap: '0.875rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
              {flashDeals.map(deal => (
                <div key={deal.id} onClick={() => navigate(`/product/${deal.id}`)} style={{
                  minWidth: '168px', width: '168px', background: '#fff',
                  borderRadius: '0px', cursor: 'pointer', flexShrink: 0,
                  border: '1px solid #E2E8F0', overflow: 'hidden',
                  position: 'relative', transition: 'border-color 0.15s',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#1B4FD8'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = '#E2E8F0'}
                >
                  <div style={{
                    position: 'absolute', top: '0.5rem', left: '0.5rem', zIndex: 1,
                    background: '#1B4FD8', color: '#fff', borderRadius: '0px',
                    padding: '0.15rem 0.5rem', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.04em',
                  }}>
                    -{deal.discount}% OFF
                  </div>
                  <ProductImage product={deal} height={120} />
                  <div style={{ padding: '0.75rem' }}>
                    <p style={{
                      fontSize: '0.77rem', fontWeight: 700, color: '#0A0F1E',
                      marginBottom: '0.3rem', display: '-webkit-box',
                      WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.4,
                    }}>{deal.name}</p>
                    <p style={{ fontSize: '0.7rem', color: '#94A3B8', textDecoration: 'line-through' }}>
                      ₹{deal.price.toLocaleString()}
                    </p>
                    <p style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1B4FD8', marginBottom: '0.5rem' }}>
                      ₹{deal.dealPrice.toLocaleString()}
                    </p>
                    <button className="btn btn-primary btn-sm btn-full"
                      style={{ borderRadius: '0px', fontSize: '0.73rem' }}
                      onClick={e => { e.stopPropagation(); addToCart(deal) }}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BRANDS MARQUEE ── */}
      <section style={{ padding: '2rem 0 3rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '1.25rem', padding: '0 1.5rem' }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
              Trusted by 10,000+ customers
            </p>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0A0F1E', marginTop: '0.3rem', letterSpacing: '-0.02em' }}>
              Our Trusted Brands
            </h2>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div className="marquee-track-left" style={{ marginBottom: '0.625rem' }}>
              {brandList.map((brand, i) => (
                <div key={i} style={{
                  background: '#fff', border: '1px solid #E2E8F0',
                  borderRadius: '0px', padding: '0.625rem 1.5rem',
                  margin: '0 0.4rem', fontWeight: 800, fontSize: '0.83rem',
                  color: '#0A0F1E', whiteSpace: 'nowrap', flexShrink: 0,
                  transition: 'all 0.15s', cursor: 'default',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#1B4FD8'; e.currentTarget.style.color = '#1B4FD8' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.color = '#0A0F1E' }}
                >{brand}</div>
              ))}
            </div>
            <div className="marquee-track-right">
              {[...brandList].reverse().map((brand, i) => (
                <div key={i} style={{
                  background: '#fff', border: '1px solid #E2E8F0',
                  borderRadius: '0px', padding: '0.625rem 1.5rem',
                  margin: '0 0.4rem', fontWeight: 800, fontSize: '0.83rem',
                  color: '#0A0F1E', whiteSpace: 'nowrap', flexShrink: 0,
                  transition: 'all 0.15s', cursor: 'default',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#1B4FD8'; e.currentTarget.style.color = '#1B4FD8' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.color = '#0A0F1E' }}
                >{brand}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
