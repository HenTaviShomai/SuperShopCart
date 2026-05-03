import React from 'react'
import ProductCard from './ProductCard'
import { getFeaturedProducts } from '../../services/productService'

const ProductList = () => {
  const products = getFeaturedProducts()

  return (
    <div className="container">
      {/* Section Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        margin: '40px 0 20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{
            background: '#ff4d00',
            width: '6px',
            height: '28px',
            borderRadius: '4px'
          }}></span>
          <h2 style={{ fontSize: '26px', fontWeight: 700 }}>Featured Products</h2>
        </div>
        <a
          href="#"
          style={{
            color: '#ff4d00',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500
          }}
        >
          View All →
        </a>
      </div>

      {/* Product Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '24px',
        marginBottom: '30px'
      }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default ProductList