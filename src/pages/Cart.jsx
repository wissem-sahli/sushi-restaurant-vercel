import React, { useState, useEffect, useRef } from 'react';
import './Cart.css';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export const Cart = () => {
  const { items: cartItems = [], updateQuantity, removeItem, subtotal = 0, clearCart } = useCart() || {};
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);

  const handleUpdateQuantity = (id, change) => {
    const current = cartItems.find(i => i.id === id);
    if (!current) return;
    const newQ = Math.max(0, current.quantity + change);
    if (newQ === 0) removeItem(id);
    else updateQuantity(id, newQ);
  };

  const applyPromo = () => {
    if (promoCode === 'SUSHI10') {
      setAppliedPromo({ code: 'SUSHI10', discount: 0.10 });
    } else if (promoCode === 'WELCOME20') {
      setAppliedPromo({ code: 'WELCOME20', discount: 0.20 });
    } else {
      alert('Invalid promo code');
    }
  };

  // subtotal comes from context
  const discount = appliedPromo ? subtotal * appliedPromo.discount : 0;
  const tax = (subtotal - discount) * 0.08; // 8% tax
  const total = subtotal - discount + tax;

  const navigate = useNavigate();
  const [showCheckout, setShowCheckout] = useState(false);

  // Lock body scroll while checkout modal is open
  const prevBodyOverflowRef = useRef('');
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (showCheckout) {
      prevBodyOverflowRef.current = document.body.style.overflow || '';
      document.body.style.overflow = 'hidden';
      try { if (window.lenis) window.lenisPaused = true; } catch (e) {}
    } else {
      document.body.style.overflow = prevBodyOverflowRef.current || '';
      try { if (window.lenis) window.lenisPaused = false; } catch (e) {}
    }

    return () => {
      document.body.style.overflow = prevBodyOverflowRef.current || '';
      try { if (window.lenis) window.lenisPaused = false; } catch (e) {}
    };
  }, [showCheckout]);

  const handleContinue = () => {
    navigate('/menu');
  };

  const openCheckout = () => setShowCheckout(true);
  const closeCheckout = () => setShowCheckout(false);

  // Smooth scrolling helper for the modal and its inner list
  const scrollAnimRef = React.useRef(null);
  const smoothScrollBy = (el, deltaY) => {
    if (!el) return;
    cancelAnimationFrame(scrollAnimRef.current);
    const start = el.scrollTop;
    const duration = 300;
    const target = start + deltaY;
    const startTime = performance.now();

    const step = (time) => {
      const t = Math.min(1, (time - startTime) / duration);
      const eased = t * (2 - t);
      el.scrollTop = start + (target - start) * eased;
      if (t < 1) scrollAnimRef.current = requestAnimationFrame(step);
    };

    scrollAnimRef.current = requestAnimationFrame(step);
  };

  return (
    <>
      <div className={`cart-container ${showCheckout ? 'blurred' : ''}`}>
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <p style={{margin: 0}}>{(cartItems || []).length} {(cartItems || []).length === 1 ? 'item' : 'items'} in your cart</p>
            <button
              className="clear-all-btn"
              onClick={() => {
                if ((cartItems || []).length === 0) return;
                const ok = window.confirm('Clear the cart? This will remove all items.');
                if (ok) clearCart();
              }}
            >
              Clear cart
            </button>
          </div>
        </div>

        <div className="cart-wrapper">
          {/* MAIN CART ITEMS */}
          <div className="cart-main">
            {cartItems.length === 0 ? (
              <div className="empty-cart empty-centered">
                <img src="https://res.cloudinary.com/duupou64h/image/upload/v1762452745/Gemini_menu_vzgbgw.webp" alt="" className='empty-cart-icon'/>
                <h2>Your cart is empty</h2>
                <p>Add some delicious sushi to get started!</p>
                <button className="shop-btn" onClick={handleContinue}>Continue Shopping</button>
              </div>
            ) : (
              cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <button className="remove-btn" onClick={() => removeItem(item.id)}>×</button>
                  
                  <img src={item.image} alt={item.name} className="item-image" />
                  
                  <div className="item-details">
                    <div>
                      <div className="item-header">
                        <div className="item-info">
                          <h3>{item.name}</h3>
                          <p>{item.description}</p>
                        </div>
                      </div>

                      {item.customizations && item.customizations.length > 0 && (
                        <div className="item-customizations">
                          {item.customizations.map((custom, idx) => (
                            <span key={idx} className="customization-tag">{custom}</span>
                          ))}
                        </div>
                      )}

                      {item.note && (
                        <div style={{ marginTop: 8 }}>
                          <strong>Note:</strong>
                          <div style={{ fontSize: 13, color: '#555' }}>{item.note}</div>
                        </div>
                      )}

                      <div className="item-calories">
                        🔥 {item.calories} kcal per serving
                      </div>
                    </div>

                      <div className="item-footer">
                        <div className="quantity-controls">
                          <button 
                            className="qty-btn" 
                            onClick={() => handleUpdateQuantity(item.id, -1)}
                            disabled={item.quantity <= 1}
                          >
                            −
                          </button>
                          <span className="qty-display">{item.quantity}</span>
                          <button 
                            className="qty-btn" 
                            onClick={() => handleUpdateQuantity(item.id, 1)}
                          >
                            +
                          </button>
                        </div>

                        <div className="item-price">
                          TND{(item.price * item.quantity).toFixed(2)}
                          <span className="item-unit-price">TND{item.price.toFixed(2)} each</span>
                        </div>
                      </div>
                  </div>
                </div>
                ))
            )}
          </div>

          {/* RIGHT SIDEBAR - ORDER SUMMARY */}
          {cartItems.length > 0 && (
            <div className="order-summary">
              <div className="summary-card">
                <h2>Order Summary</h2>

                <div className="promo-section">
                  {appliedPromo ? (
                    <div className="promo-success">
                      <span>✓ Promo "{appliedPromo.code}" applied!</span>
                      <button 
                        className="remove-promo"
                        onClick={() => setAppliedPromo(null)}
                      >
                        x
                      </button>
                    </div>
                  ) : (
                    <div className="promo-input-group">
                      <input 
                        type="text" 
                        className="promo-input" 
                        placeholder="Promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      />
                      <button className="apply-btn" onClick={applyPromo}>Apply</button>
                    </div>
                  )}
                  <p style={{fontSize: '12px', color: '#999', margin: '8px 0 0 0'}}>
                    Try: SUSHI10 or WELCOME20
                  </p>
                </div>

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span className="summary-value">TND{subtotal.toFixed(2)}</span>
                </div>

                {appliedPromo && (
                  <div className="summary-row discount">
                    <span>Discount ({(appliedPromo.discount * 100).toFixed(0)}%)</span>
                    <span className="summary-value">-TND{discount.toFixed(2)}</span>
                  </div>
                )}

                <div className="summary-row">
                  <span>Tax (8%)</span>
                  <span className="summary-value">TND{tax.toFixed(2)}</span>
                </div>

                <div className="summary-row total">
                  <span>Total</span>
                  <span>TND{total.toFixed(2)}</span>
                </div>

                <button className="checkout-btn" onClick={openCheckout}>
                  Proceed to Checkout
                </button>

                <div className="payment-icons">
                  <div className="payment-icon">💳</div>
                  <div className="payment-icon">🅿️</div>
                  <div className="payment-icon">🍎</div>
                  <div className="payment-icon">📱</div>
                </div>
              </div>

              <div className="summary-card" style={{background: '#f8f8f8', padding: '16px'}}>
                <p style={{margin: 0, fontSize: '13px', color: '#666', textAlign: 'center'}}>
                  🚚 Free delivery on orders over TND50<br/>
                  📦 Usually delivered in 30-45 minutes
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Checkout Modal */}
      {showCheckout && (
          <div
            className="checkout-modal-overlay"
            onMouseDown={(e) => {
              // click outside modal to close
              if (e.target === e.currentTarget) closeCheckout();
            }}
          >
            <div
                className="checkout-modal"
                onWheel={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  smoothScrollBy(e.currentTarget, e.deltaY);
                }}
            >
              <button className="checkout-close-btn" onClick={closeCheckout} aria-label="Close">×</button>
              <h3>Confirm your order</h3>
              
              <div
                className="checkout-items-list"
                onWheel={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  smoothScrollBy(e.currentTarget, e.deltaY);
                }}
              >
                {cartItems.map(item => (
                  <div key={item.id} className="checkout-item">
                    <img src={item.image} alt={item.name} className="checkout-item-image" />
                    <div className="checkout-item-details">
                      <div className="checkout-item-name">{item.name} x{item.quantity}</div>
                      {item.customizations && item.customizations.length > 0 && (
                        <div className="checkout-item-custom">{item.customizations.join(', ')}</div>
                      )}
                      {item.note && (
                        <div className="checkout-item-note">Note: {item.note}</div>
                      )}
                    </div>
                    <div className="checkout-item-price">
                      TND{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="checkout-summary">
                <div className="checkout-summary-row">
                  <span className="checkout-summary-label">Subtotal</span>
                  <span className="checkout-summary-value">TND{subtotal.toFixed(2)}</span>
                </div>
                {appliedPromo && (
                  <div className="checkout-summary-row">
                    <span className="checkout-summary-label">Discount ({(appliedPromo.discount * 100).toFixed(0)}%)</span>
                    <span className="checkout-summary-value" style={{color: '#27ae60'}}>-TND{discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="checkout-summary-row">
                  <span className="checkout-summary-label">Tax (8%)</span>
                  <span className="checkout-summary-value">TND{tax.toFixed(2)}</span>
                </div>
                <div className="checkout-summary-row">
                  <span>Total</span>
                  <span>TND{total.toFixed(2)}</span>
                </div>
              </div>

              <div className="checkout-actions">
                <button 
                  className="whatsapp-btn"
                  onClick={() => {
                    const lines = [];
                    lines.push('🍱 New Sushi Order:');
                    lines.push('');
                    cartItems.forEach(item => {
                      lines.push(`${item.name} x${item.quantity} - ${(item.price * item.quantity).toFixed(2)}`);
                      if (item.customizations && item.customizations.length) {
                        lines.push(`  ↳ ${item.customizations.join(', ')}`);
                      }
                      if (item.note) {
                        lines.push(`  ↳ Note: ${item.note}`);
                      }
                    });
                    lines.push('');
                    lines.push(`💰 Total: ${total.toFixed(2)}`);
                    const msg = encodeURIComponent(lines.join('\n'));
                    const url = `https://wa.me/+21652515313?text=${msg}`;
                    window.open(url, '_blank');
                  }}
                >
                  📱 Send via WhatsApp
                </button>

                <button 
                  className="email-btn"
                  onClick={() => {
                    const lines = [];
                    lines.push('🍱 New Order:');
                    cartItems.forEach(item => {
                      lines.push(`${item.name} x${item.quantity}`);
                      if (item.customizations && item.customizations.length) {
                        lines.push(`  ↳ ${item.customizations.join(', ')}`);
                      }
                      if (item.note) {
                        lines.push(`  ↳ Note: ${item.note}`);
                      }
                    });
                    lines.push(`Total: ${total.toFixed(2)}`);
                    const text = lines.join('\n');
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                      navigator.clipboard.writeText(text);
                      alert('✓ Order copied! Paste it in Instagram DM');
                    } else {
                      alert('Copy not supported on this device');
                    }
                  }}
                >
                  📸 Copy for Instagram
                </button>
              </div>

              <div className="checkout-footer">
                <button className="checkout-cancel-btn" onClick={closeCheckout}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
    </>
  );
};

export default Cart;