import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import useCartStore from './store/cartStore'

const App = () => {
  const cartItems = useCartStore((state) => state.cartItems)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [dark])

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
        <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
          <Link to="/" className="text-2xl font-bold">🛍️ ShopReact</Link>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setDark(prev => !prev)}
              className="bg-white text-blue-600 px-3 py-2 rounded-lg font-semibold text-sm"
            >
              {dark ? '☀️ Light' : '🌙 Dark'}
            </button>
            <Link to="/cart" className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold">
              🛒 Cart ({totalItems})
            </Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App