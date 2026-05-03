import React from 'react'

const Banner = () => {
  return (
    <div style={{
      maxWidth: '1280px',
      margin: '24px auto 20px',
      background: 'linear-gradient(120deg, #ff7b2c, #ff2e00)',
      borderRadius: '28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '48px 40px',
      color: 'white',
      boxShadow: '0 12px 20px rgba(255, 46, 0, 0.2)'
    }}>
      <div>
        <h2 style={{ fontSize: '36px', marginBottom: '8px', letterSpacing: '1px' }}>
          Super Sale!
        </h2>
        <p style={{ fontSize: '18px', opacity: 0.9 }}>
          Up to 50% off on selected items
        </p>
        <p style={{ fontSize: '14px', opacity: 0.7, marginTop: '8px' }}>
          Free shipping on orders over $50
        </p>
      </div>
      <div style={{
        background: 'rgba(255,255,255,0.2)',
        backdropFilter: 'blur(4px)',
        padding: '8px 24px',
        borderRadius: '40px',
        fontWeight: 600
      }}>
        🔥 Limited Time
      </div>
    </div>
  )
}

export default Banner