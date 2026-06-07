import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, CreditCard, Smartphone, Truck, ChevronRight } from 'lucide-react'
import { useCart } from '../context/AppContext'
import ProductImage from '../components/ProductImage'

export default function Checkout() {
  const navigate = useNavigate()
  const { items, cartTotal, clearCart } = useCart()
  const [step, setStep] = useState(1)
  const [payMethod, setPayMethod] = useState('card')
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address1: '', address2: '', city: '', state: '', pincode: '', country: 'India',
    cardNumber: '', expiry: '', cvv: '', upiId: '',
  })

  const shipping = cartTotal > 500 ? 0 : 99
  const gst = Math.round(cartTotal * 0.18)
  const total = cartTotal + shipping + gst

  const fc = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleOrder = () => { clearCart(); navigate('/order-success', { state: { payMethod, total } }) }

  const steps = [
    { num: 1, label: 'Customer Info' },
    { num: 2, label: 'Shipping' },
    { num: 3, label: 'Payment' },
  ]

  return (
    <div className="responsive-flex responsive-sec-pad-full" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <div style={{ flex: '2 1 400px' }}>
        <div className="stepper-container" style={{ display: 'flex', alignItems: 'center', gap: '0', marginBottom: '1.75rem' }}>
          {steps.map((s, i) => (
            <React.Fragment key={s.num}>
              <div className={`stepper-step ${s.num < step ? 'done' : s.num === step ? 'active' : 'inactive'}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: s.num < step ? 'pointer' : 'default' }}
                onClick={() => s.num < step && setStep(s.num)}>
                <div className={`step-circle ${s.num < step ? 'done' : s.num === step ? 'active' : 'inactive'}`}>
                  {s.num < step ? <CheckCircle size={16} /> : s.num}
                </div>
                <span className="stepper-label" style={{ fontSize: '0.8rem', fontWeight: 700, color: s.num === step ? '#1B4FD8' : s.num < step ? '#10B981' : '#94A3B8' }}>
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div style={{ flex: 1, height: '2px', background: s.num < step ? '#10B981' : '#E2E8F0', margin: '0 0.625rem' }} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div style={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: '0px', padding: '1.5rem', marginBottom: '1rem' }}>
          {step === 1 && (
            <div>
              <h2 style={{ fontWeight: 800, fontSize: '1rem', color: '#0A0F1E', marginBottom: '1.25rem' }}>Customer Information</h2>
              <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>First Name</label>
                  <input className="input" placeholder="Rahul" value={form.firstName} onChange={fc('firstName')} />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Last Name</label>
                  <input className="input" placeholder="Sharma" value={form.lastName} onChange={fc('lastName')} />
                </div>
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</label>
                <input className="input" type="email" placeholder="rahul@email.com" value={form.email} onChange={fc('email')} />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Phone Number</label>
                <input className="input" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={fc('phone')} />
              </div>
              <button className="btn btn-primary btn-lg" style={{ marginTop: '1.25rem', borderRadius: '0px' }} onClick={() => setStep(2)}>
                Continue to Shipping <ChevronRight size={16} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ fontWeight: 800, fontSize: '1rem', color: '#0A0F1E', marginBottom: '1.25rem' }}>Shipping Address</h2>
              {[
                { key: 'address1', label: 'Address Line 1', placeholder: 'Street address, apartment', full: true },
                { key: 'address2', label: 'Address Line 2 (Optional)', placeholder: 'Landmark, floor, etc.', full: true },
              ].map(f => (
                <div key={f.key} style={{ marginBottom: '0.75rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{f.label}</label>
                  <input className="input" placeholder={f.placeholder} value={form[f.key]} onChange={fc(f.key)} />
                </div>
              ))}
              <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                {[{key:'city',ph:'Mumbai'},{key:'state',ph:'Maharashtra'}].map(f => (
                  <div key={f.key}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{f.key.charAt(0).toUpperCase()+f.key.slice(1)}</label>
                    <input className="input" placeholder={f.ph} value={form[f.key]} onChange={fc(f.key)} />
                  </div>
                ))}
              </div>
              <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                {[{key:'pincode',ph:'400001'},{key:'country',ph:'India'}].map(f => (
                  <div key={f.key}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{f.key.charAt(0).toUpperCase()+f.key.slice(1)}</label>
                    <input className="input" placeholder={f.ph} value={form[f.key]} onChange={fc(f.key)} />
                  </div>
                ))}
              </div>
              <button className="btn btn-primary btn-lg" style={{ marginTop: '1.25rem', borderRadius: '0px' }} onClick={() => setStep(3)}>
                Continue to Payment <ChevronRight size={16} />
              </button>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 style={{ fontWeight: 800, fontSize: '1rem', color: '#0A0F1E', marginBottom: '1.25rem' }}>Payment Method</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {[
                  { id: 'card', icon: CreditCard, label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay' },
                  { id: 'upi',  icon: Smartphone, label: 'UPI',                 sub: 'GPay, PhonePe, BHIM' },
                  { id: 'cod',  icon: Truck,       label: 'Cash on Delivery',   sub: 'Pay when you receive' },
                ].map(opt => (
                  <div key={opt.id}>
                    <div className={`radio-card${payMethod === opt.id ? ' selected' : ''}`}
                      onClick={() => setPayMethod(opt.id)}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                        <input type="radio" name="pay" checked={payMethod === opt.id}
                          onChange={() => setPayMethod(opt.id)} style={{ accentColor: '#1B4FD8' }} />
                        <div style={{
                          width: '38px', height: '38px', borderRadius: '0px',
                          background: payMethod === opt.id ? '#1B4FD8' : '#F1F5F9',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                          transition: 'background 0.15s',
                        }}>
                          <opt.icon size={18} color={payMethod === opt.id ? '#fff' : '#64748B'} />
                        </div>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: '0.875rem', color: '#0A0F1E' }}>{opt.label}</p>
                          <p style={{ fontSize: '0.75rem', color: '#64748B' }}>{opt.sub}</p>
                        </div>
                      </div>
                    </div>
                    {payMethod === 'card' && opt.id === 'card' && (
                      <div style={{ padding: '1rem', background: '#F8FAFF', borderRadius: '0px', border: '1px solid #E2E8F0', borderTop: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                        <input className="input" placeholder="Card Number (16 digits)" value={form.cardNumber} onChange={fc('cardNumber')} />
                        <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.625rem' }}>
                          <input className="input" placeholder="MM / YY" value={form.expiry} onChange={fc('expiry')} />
                          <input className="input" placeholder="CVV" type="password" value={form.cvv} onChange={fc('cvv')} />
                        </div>
                      </div>
                    )}
                    {payMethod === 'upi' && opt.id === 'upi' && (
                      <div style={{ padding: '1rem', background: '#F8FAFF', borderRadius: '0px', border: '1px solid #E2E8F0', borderTop: 'none' }}>
                        <input className="input" placeholder="Enter UPI ID (e.g. name@upi)" value={form.upiId} onChange={fc('upiId')} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          {step === 3 && (
            <button className="btn btn-secondary btn-lg" onClick={handleOrder}>
              <CheckCircle size={16} /> Place Order
            </button>
          )}
          <button onClick={() => step > 1 ? setStep(s => s-1) : navigate('/cart')}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748B', fontSize: '0.82rem', fontWeight: 700 }}>
            ← {step > 1 ? 'Previous Step' : 'Return to Cart'}
          </button>
        </div>
      </div>

      <div className="sticky-desktop" style={{ flex: '1 1 280px', top: '78px' }}>
        <div style={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: '0px', overflow: 'hidden' }}>
          <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid #E2E8F0', background: '#F8FAFF' }}>
            <h2 style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0A0F1E' }}>Order Summary</h2>
          </div>
          <div style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', marginBottom: '1rem', maxHeight: '260px', overflowY: 'auto' }}>
              {items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '0px', overflow: 'hidden', flexShrink: 0 }}>
                    <ProductImage product={item} height={42} borderRadius="0px" />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '0.77rem', fontWeight: 700, color: '#0A0F1E', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</p>
                    <p style={{ fontSize: '0.72rem', color: '#64748B' }}>Qty: {item.qty}</p>
                  </div>
                  <p style={{ fontWeight: 800, fontSize: '0.82rem', color: '#1B4FD8', flexShrink: 0 }}>₹{(item.price*item.qty).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div style={{ height: '1px', background: '#E2E8F0', marginBottom: '0.875rem' }} />
            {[
              { l: 'Subtotal', v: `₹${cartTotal.toLocaleString()}` },
              { l: 'GST (18%)', v: `₹${gst.toLocaleString()}` },
              { l: 'Shipping', v: shipping===0?'FREE':`₹${shipping}`, g: shipping===0 },
            ].map(r => (
              <div key={r.l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: '#64748B', marginBottom: '0.4rem' }}>
                <span>{r.l}</span>
                <span style={{ color: r.g?'#10B981':undefined, fontWeight: r.g?800:undefined }}>{r.v}</span>
              </div>
            ))}
            <div style={{ height: '1px', background: '#E2E8F0', margin: '0.5rem 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '1rem', color: '#0A0F1E' }}>
              <span>Total</span>
              <span style={{ color: '#1B4FD8' }}>₹{total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
