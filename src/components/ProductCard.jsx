import { useState } from 'react'
import useCartStore from '../store/cartStore'
import toast from 'react-hot-toast'

const ProductCard = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart)
  const cartItems = useCartStore((state) => state.cartItems)
  const [stock, setStock] = useState(5)

  const cartItem = cartItems.find(item => item.id === product.id)
  const inCart = !!cartItem
  const isOutOfStock = stock === 0

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addToCart(product)
      setStock(stock - 1)
      toast.success(`✅ Added to Cart! Stock left: ${stock - 1}`)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 flex flex-col gap-3 relative transition">

      {/* Out of Stock Badge */}
      {isOutOfStock && (
        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          ❌ Out of Stock
        </div>
      )}

      {/* Stock Badge */}
      {!isOutOfStock && stock <= 3 && (
        <div className="absolute top-2 left-2 bg-orange-400 text-white text-xs font-bold px-2 py-1 rounded-full">
          ⚠️ Only {stock} left!
        </div>
      )}

      {/* In Cart Badge */}
      {inCart && !isOutOfStock && (
        <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          ✅ {cartItem.quantity} in Cart
        </div>
      )}

      <img
        src={product.image}
        alt={product.title}
        className={`h-48 object-contain mx-auto transition ${isOutOfStock ? 'opacity-40' : ''}`}
      />
      <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-200 line-clamp-2">
        {product.title}
      </h2>
      <p className="text-green-600 font-bold text-lg">
        ${product.price}
      </p>
      <p className="text-yellow-500 text-sm">
        ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
      </p>

      {/* Stock Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all ${
            stock === 0 ? 'bg-red-500' :
            stock <= 2 ? 'bg-orange-400' :
            stock <= 3 ? 'bg-yellow-400' : 'bg-green-500'
          }`}
          style={{ width: `${(stock / 5) * 100}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        {isOutOfStock ? 'Out of Stock' : `${stock} items left`}
      </p>

      <button
        onClick={handleAddToCart}
        disabled={isOutOfStock}
        className={`py-2 rounded-lg font-semibold transition
          ${isOutOfStock
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer'
          }`}
      >
        {isOutOfStock ? '❌ Out of Stock' : 'Add to Cart 🛒'}
      </button>
    </div>
  )
}

export default ProductCard