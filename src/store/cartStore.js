import { create } from 'zustand'

const useCartStore = create((set) => ({
  cartItems: [],

  addToCart: (product) => set((state) => {
    const exists = state.cartItems.find(item => item.id === product.id)
    if (exists) {
      return {
        cartItems: state.cartItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
    }
    return { cartItems: [...state.cartItems, { ...product, quantity: 1 }] }
  }),

  increaseQuantity: (id) => set((state) => ({
    cartItems: state.cartItems.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    )
  })),

  decreaseQuantity: (id) => set((state) => ({
    cartItems: state.cartItems.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
  })),

  removeFromCart: (id) => set((state) => ({
    cartItems: state.cartItems.filter(item => item.id !== id)
  })),

  clearCart: () => set({ cartItems: [] }),
}))

export default useCartStore