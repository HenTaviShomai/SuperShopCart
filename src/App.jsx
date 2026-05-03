import React from 'react'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Common/Navbar'
import Banner from './components/Common/Banner'
import ProductList from './components/Product/ProductList'
import Footer from './components/Common/Footer'
import CartDrawer from './components/Cart/CartDrawer'
import './styles/global.css'

function App() {
  return (
    <CartProvider>
      <Navbar />
      <Banner />
      <ProductList />
      <Footer />
      <CartDrawer />
    </CartProvider>
  )
}

export default App