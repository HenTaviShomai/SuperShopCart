import React from 'react'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'

const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    totalAmount,
    itemCount,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart()

  // 调试日志
  console.log('CartDrawer - isCartOpen:', isCartOpen)
  console.log('CartDrawer - cart items:', cart.length)

  if (!isCartOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeCart}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(3px)',
          zIndex: 1999,
          animation: 'fadeIn 0.2s ease'
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '480px',
          maxWidth: '92vw',
          height: '100%',
          background: 'white',
          boxShadow: '-5px 0 30px rgba(0, 0, 0, 0.3)',
          zIndex: 2000,
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideIn 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1)'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #eee',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h3 style={{ fontSize: '20px', fontWeight: 700 }}>
            🛒 Shopping Cart ({itemCount})
          </h3>
          <button
            onClick={closeCart}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '28px',
              cursor: 'pointer',
              color: '#666',
              padding: '8px',
              borderRadius: '50%',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#f0f0f0'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            ✕
          </button>
        </div>

        {/* Cart Items */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px 20px'
        }}>
          {cart.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '80px 24px',
              color: '#aaa'
            }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>🛍️</div>
              <h4 style={{ marginBottom: '8px' }}>Your cart is empty</h4>
              <p style={{ fontSize: '14px' }}>
                Add some products to get started
              </p>
            </div>
          ) : (
            cart.map(item => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  gap: '14px',
                  background: '#fafafa',
                  borderRadius: '18px',
                  padding: '14px',
                  marginBottom: '12px',
                  alignItems: 'center'
                }}
              >
                {/* Product Emoji */}
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: 'linear-gradient(145deg, #ffe8de, #ffd9c9)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px'
                }}>
                  {item.emoji || '📦'}
                </div>

                {/* Product Info */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, marginBottom: '6px', fontSize: '15px' }}>
                    {item.name}
                  </div>
                  <div style={{ color: '#ff4d00', fontWeight: 'bold' }}>
                    {formatPrice(item.price)}
                  </div>

                  {/* Quantity Controls */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginTop: '8px'
                  }}>
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      style={{
                        background: '#e8e8e8',
                        border: 'none',
                        width: '28px',
                        height: '28px',
                        borderRadius: '30px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        fontSize: '16px',
                        transition: 'background 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#ddd'}
                      onMouseLeave={(e) => e.currentTarget.style.background = '#e8e8e8'}
                    >
                      −
                    </button>
                    <span style={{ fontWeight: 600, minWidth: '24px', textAlign: 'center' }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      style={{
                        background: '#e8e8e8',
                        border: 'none',
                        width: '28px',
                        height: '28px',
                        borderRadius: '30px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        fontSize: '16px',
                        transition: 'background 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#ddd'}
                      onMouseLeave={(e) => e.currentTarget.style.background = '#e8e8e8'}
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#999',
                        fontSize: '18px',
                        cursor: 'pointer',
                        marginLeft: '8px',
                        padding: '4px'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#ff4d00'}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#999'}
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                {/* Subtotal */}
                <div style={{ 
                  fontWeight: 600, 
                  minWidth: '65px', 
                  textAlign: 'right',
                  color: '#ff4d00'
                }}>
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{
            borderTop: '1px solid #eaeaea',
            padding: '20px 24px 30px',
            background: 'white'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '20px',
              fontSize: '20px',
              fontWeight: 800
            }}>
              <span>Total</span>
              <span style={{ color: '#ff4d00' }}>{formatPrice(totalAmount)}</span>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={clearCart}
                style={{
                  flex: 1,
                  padding: '14px',
                  background: '#f0f0f0',
                  border: 'none',
                  borderRadius: '40px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#e0e0e0'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#f0f0f0'}
              >
                Clear All
              </button>
              <button
                onClick={() => alert(`Proceed to checkout\nTotal: ${formatPrice(totalAmount)}`)}
                style={{
                  flex: 2,
                  padding: '14px',
                  background: '#ff4d00',
                  color: 'white',
                  border: 'none',
                  borderRadius: '40px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#e64400'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#ff4d00'}
              >
                Checkout
              </button>
            </div>
            <p style={{
              textAlign: 'center',
              fontSize: '12px',
              color: '#888',
              marginTop: '15px'
            }}>
              Free shipping on orders over $50
            </p>
          </div>
        )}
      </div>

      {/* Add keyframe animations to global.css */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  )
}

export default CartDrawer