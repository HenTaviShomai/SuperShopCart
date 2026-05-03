import React, { useState } from 'react'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const [isHovered, setIsHovered] = useState(false)

  const handleAddToCart = (e) => {
    e.stopPropagation()
    addToCart(product)
  }

  return (
    <div
      style={{
        background: 'white',
        borderRadius: '20px',
        overflow: 'hidden',
        transition: 'all 0.25s ease',
        boxShadow: isHovered
          ? '0 20px 30px -12px rgba(0, 0, 0, 0.15)'
          : '0 4px 12px rgba(0, 0, 0, 0.04)',
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
        cursor: 'pointer'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div style={{
        width: '100%',
        height: '220px',
        background: isHovered
          ? 'linear-gradient(145deg, #ffe8de, #ffd9c9)'
          : 'linear-gradient(145deg, #f0f0f0, #e8e8e8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '56px',
        transition: 'all 0.25s ease'
      }}>
        {product.emoji}
      </div>

      {/* Product Info */}
      <div style={{ padding: '18px 16px 20px' }}>
        <div style={{
          fontSize: '16px',
          fontWeight: 600,
          marginBottom: '10px',
          color: '#1e1e1e'
        }}>
          {product.name}
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: '8px',
          marginBottom: '16px'
        }}>
          <span style={{
            color: '#ff3b00',
            fontSize: '22px',
            fontWeight: 800
          }}>
            {formatPrice(product.price)}
          </span>
          <span style={{
            fontSize: '13px',
            color: '#888'
          }}>
            {product.sales ? `+${product.sales} sold` : ''}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          style={{
            width: '100%',
            padding: '12px 0',
            background: '#ff4d00',
            color: 'white',
            border: 'none',
            borderRadius: '40px',
            fontWeight: 600,
            fontSize: '15px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#e34200'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#ff4d00'}
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard