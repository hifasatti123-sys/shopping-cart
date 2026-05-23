import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useCartStore from '../store/cartStore'
import toast from 'react-hot-toast'

const Checkout = () => {
  const { cartItems, clearCart } = useCartStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address: '', city: '', zip: '',
    cardName: '', cardNumber: '', expiry: '', cvv: ''
  })

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  )

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleOrder = () => {
    toast.success('🎉 Order Place Ho Gaya!')
    clearCart()
    navigate('/')
  }

  const inputClass = "w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
        💳 Checkout
      </h1>

      {/* Steps */}
      <div className="flex justify-between mb-8">
        {['Shipping', 'Payment', 'Review'].map((s, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
              ${step > i + 1 ? 'bg-green-500 text-white' :
                step === i + 1 ? 'bg-blue-500 text-white' :
                'bg-gray-300 text-gray-600'}`}>
              {step > i + 1 ? '✓' : i + 1}
            </div>
            <span className={`text-sm font-semibold
              ${step === i + 1 ? 'text-blue-500' : 'text-gray-500'}`}>
              {s}
            </span>
          </div>
        ))}
      </div>

      {/* Step 1: Shipping */}
      {step === 1 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-gray-700 dark:text-white">📦 Shipping Info</h2>
          <input className={inputClass} name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />
          <input className={inputClass} name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input className={inputClass} name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
          <input className={inputClass} name="address" placeholder="Address" value={form.address} onChange={handleChange} />
          <div className="flex gap-4">
            <input className={inputClass} name="city" placeholder="City" value={form.city} onChange={handleChange} />
            <input className={inputClass} name="zip" placeholder="ZIP Code" value={form.zip} onChange={handleChange} />
          </div>
          <button
            onClick={() => setStep(2)}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold mt-2"
          >
            Next → Payment
          </button>
        </div>
      )}

      {/* Step 2: Payment */}
      {step === 2 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-gray-700 dark:text-white">💳 Payment Info</h2>
          <input className={inputClass} name="cardName" placeholder="Name on Card" value={form.cardName} onChange={handleChange} />
          <input className={inputClass} name="cardNumber" placeholder="Card Number" value={form.cardNumber} onChange={handleChange} />
          <div className="flex gap-4">
            <input className={inputClass} name="expiry" placeholder="Expiry (MM/YY)" value={form.expiry} onChange={handleChange} />
            <input className={inputClass} name="cvv" placeholder="CVV" value={form.cvv} onChange={handleChange} />
          </div>
          <div className="flex gap-4 mt-2">
            <button
              onClick={() => setStep(1)}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded-lg font-semibold"
            >
              ← Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold"
            >
              Next → Review
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Review */}
      {step === 3 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-gray-700 dark:text-white">📋 Order Review</h2>
          {cartItems.map(item => (
            <div key={item.id} className="flex justify-between items-center bg-white dark:bg-gray-800 p-3 rounded-lg shadow">
              <div className="flex items-center gap-3">
                <img src={item.image} alt={item.title} className="w-12 h-12 object-contain" />
                <p className="text-sm text-gray-700 dark:text-gray-200 line-clamp-1 w-40">{item.title}</p>
              </div>
              <p className="font-bold text-gray-800 dark:text-white">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
          <div className="text-right mt-2">
            <p className="text-xl font-bold text-gray-800 dark:text-white">
              Total: ${total.toFixed(2)}
            </p>
          </div>
          <div className="flex gap-4 mt-2">
            <button
              onClick={() => setStep(2)}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded-lg font-semibold"
            >
              ← Back
            </button>
            <button
              onClick={handleOrder}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold"
            >
              🎉 Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Checkout