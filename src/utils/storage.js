const CART_STORAGE_KEY = 'supershopcart_cart'

export const saveCartToLocal = (cart) => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
}

export const loadCartFromLocal = () => {
  const stored = localStorage.getItem(CART_STORAGE_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch (e) {
      return []
    }
  }
  return []
}