import useCartStore from '../store/cartStore'
import { Link } from 'react-router-dom'

const Cart = () => {
  const { cartItems, removeFromCart, clearCart, increaseQuantity, decreaseQuantity } = useCartStore()

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  )

  if (cartItems.length === 0) return (
    <div className="flex flex-col justify-center items-center h-screen gap-4">
      <p className="text-2xl font-semibold text-gray-500 dark:text-gray-300">Cart is empty! 🛒</p>
      <Link to="/" className="bg-blue-500 text-white px-6 py-2 rounded-lg">
        Go Shopping
      </Link>
    </div>
  )

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">🛒 Your Cart</h1>
      {cartItems.map(item => (
        <div key={item.id} className="flex items-center gap-4 bg-white dark:bg-gray-800 shadow p-4 rounded-xl mb-4">
          <img src={item.image} alt={item.title} className="h-16 w-16 object-contain" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 line-clamp-1">{item.title}</p>
            <p className="text-green-600 font-bold">${item.price}</p>
            {/* Quantity Buttons */}
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => decreaseQuantity(item.id)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 w-8 h-8 rounded-full font-bold text-lg"
              >
                -
              </button>
              <span className="font-semibold text-gray-700 dark:text-gray-200">{item.quantity}</span>
              <button
                onClick={() => increaseQuantity(item.id)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 w-8 h-8 rounded-full font-bold text-lg"
              >
                +
              </button>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-gray-800 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg mt-2 text-sm"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <div className="text-right mt-6">
        <p className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          Total: ${total.toFixed(2)}
        </p>
        <button
          onClick={clearCart}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold mr-4"
        >
          Clear Cart
        </button>
        <Link
          to="/checkout"
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
        >
          Checkout ✅
        </Link>
      </div>
    </div>
  )
}

export default Cart