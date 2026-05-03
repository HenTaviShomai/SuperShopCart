import React from 'react'
import { useCart } from '../../hooks/useCart'

const Navbar = () => {
  const { itemCount, openCart } = useCart()

  return (
    <nav style={{
      background: 'white',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 24px'
      }}>
        {/* Logo */}
        <div style={{
          fontSize: '26px',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #ff6a2c, #ff2e00)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          cursor: 'pointer'
        }}>
          🛒 SuperShopCart
        </div>

        {/* Navigation Links */}
        <div style={{ display: 'flex', gap: '32px' }}>
          {['Home', 'Products', 'Deals', 'Contact'].map(item => (
            <a
              key={item}
              href="#"
              style={{
                textDecoration: 'none',
                color: '#2c2c2c',
                fontWeight: 500,
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#ff4d00'}
              onMouseLeave={(e) => e.target.style.color = '#2c2c2c'}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Cart Icon */}
        <div
          onClick={openCart}
          style={{
            position: 'relative',
            cursor: 'pointer',
            fontSize: '24px'
          }}
        >
          🛒
          {itemCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-12px',
              background: '#ff2e00',
              color: 'white',
              borderRadius: '30px',
              minWidth: '20px',
              height: '20px',
              fontSize: '11px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 5px'
            }}>
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar