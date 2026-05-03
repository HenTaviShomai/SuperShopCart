import React from 'react'

const Footer = () => {
  return (
    <footer style={{
      background: '#1e1e1e',
      color: '#aaa',
      textAlign: 'center',
      padding: '40px 24px',
      marginTop: '70px',
      fontSize: '13px'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '30px',
          marginBottom: '30px',
          textAlign: 'left'
        }}>
          <div>
            <h4 style={{ color: 'white', marginBottom: '15px' }}>SuperShopCart</h4>
            <p>Premium E-Commerce Platform</p>
            <p>Quality products, best prices</p>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '15px' }}>Quick Links</h4>
            <p>About Us</p>
            <p>Contact</p>
            <p>FAQs</p>
            <p>Shipping Info</p>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '15px' }}>Follow Us</h4>
            <p>Instagram</p>
            <p>Twitter</p>
            <p>Facebook</p>
            <p>YouTube</p>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '15px' }}>Contact</h4>
            <p>support@supershopcart.com</p>
            <p>1-800-SHOP-CART</p>
            <p>Mon-Fri, 9am-6pm</p>
          </div>
        </div>
        <div style={{
          borderTop: '1px solid #333',
          paddingTop: '25px',
          marginTop: '10px'
        }}>
          <p>&copy; 2025 SuperShopCart. All rights reserved.</p>
          <p style={{ marginTop: '8px', fontSize: '11px' }}>
            Built with React | Enterprise Grade E-Commerce
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer