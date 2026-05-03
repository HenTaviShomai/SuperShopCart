export const products = [
  { id: 1, name: "简约纯棉T恤", price: 59, emoji: "👕", category: "clothing", sales: 1234 },
  { id: 2, name: "透气运动鞋", price: 199, emoji: "👟", category: "shoes", sales: 890 },
  { id: 3, name: "无线蓝牙耳机", price: 129, emoji: "🎧", category: "electronics", sales: 2341 },
  { id: 4, name: "时尚双肩包", price: 89, emoji: "🎒", category: "accessories", sales: 567 },
  { id: 5, name: "智能运动手表", price: 299, emoji: "⌚", category: "electronics", sales: 432 },
  { id: 6, name: "夏季防晒帽", price: 39, emoji: "🧢", category: "accessories", sales: 789 },
  { id: 7, name: "4K高清摄像头", price: 159, emoji: "📷", category: "electronics", sales: 321 },
  { id: 8, name: "轻薄充电宝", price: 69, emoji: "🔋", category: "electronics", sales: 654 },
  { id: 9, name: "降噪睡眠耳塞", price: 45, emoji: "💤", category: "accessories", sales: 987 },
  { id: 10, name: "桌面增高支架", price: 79, emoji: "📦", category: "office", sales: 543 }
]

export const getProducts = () => {
  return products
}

export const getProductById = (id) => {
  return products.find(p => p.id === id)
}

export const getFeaturedProducts = () => {
  return products.slice(0, 8)
}