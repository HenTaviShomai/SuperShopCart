import React, { createContext, useState, useEffect, useCallback } from 'react'
import { loadCartFromLocal, saveCartToLocal } from '../utils/storage'

export const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [totalAmount, setTotalAmount] = useState(0)
  const [itemCount, setItemCount] = useState(0)

  // 加载本地购物车
  useEffect(() => {
    const savedCart = loadCartFromLocal()
    if (savedCart && Array.isArray(savedCart)) {
      setCart(savedCart)
    }
  }, [])

  // 更新统计
  useEffect(() => {
    const count = cart.reduce((sum, item) => sum + (item.quantity || 0), 0)
    const total = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0)
    setItemCount(count)
    setTotalAmount(total)
    saveCartToLocal(cart)
  }, [cart])

  // 添加商品
  const addToCart = useCallback((product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      
      return [...prevCart, {
        id: product.id,
        name: product.name,
        price: product.price,
        emoji: product.emoji,
        quantity: quantity
      }]
    })
  }, [])

  // 更新数量
  const updateQuantity = useCallback((productId, delta) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productId)
      
      if (!existingItem) return prevCart
      
      const newQuantity = existingItem.quantity + delta
      
      if (newQuantity <= 0) {
        return prevCart.filter(item => item.id !== productId)
      }
      
      return prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    })
  }, [])

  // 移除商品
  const removeFromCart = useCallback((productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId))
  }, [])

  // 清空购物车
  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  // 打开/关闭购物车抽屉
  const openCart = useCallback(() => {
    console.log('Opening cart drawer')  // 调试用
    setIsCartOpen(true)
  }, [])
  
  const closeCart = useCallback(() => {
    console.log('Closing cart drawer')  // 调试用
    setIsCartOpen(false)
  }, [])

  const value = {
    cart,
    itemCount,
    totalAmount,
    isCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    openCart,
    closeCart
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}