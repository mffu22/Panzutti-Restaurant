import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('panzutti-cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  const saveCart = (updatedCart) => {
    setCartItems(updatedCart)
    localStorage.setItem('panzutti-cart', JSON.stringify(updatedCart))
  }

  const addToCart = (product) => {
    const existingItem = cartItems.find(
      (item) => item.name === product.name
    )

    if (existingItem) {
      const updatedCart = cartItems.map((item) =>
        item.name === product.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

      saveCart(updatedCart)
    } else {
      saveCart([...cartItems, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productName) => {
    const updatedCart = cartItems.filter(
      (item) => item.name !== productName
    )

    saveCart(updatedCart)
  }

  const updateQuantity = (productName, quantity) => {
    if (quantity < 1) {
      removeFromCart(productName)
      return
    }

    const updatedCart = cartItems.map((item) =>
      item.name === productName
        ? { ...item, quantity }
        : item
    )

    saveCart(updatedCart)
  }

  const clearCart = () => {
    saveCart([])
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}