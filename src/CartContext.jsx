import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    // Check if item already exists
    const existingIndex = cartItems.findIndex(ci => ci.name === item.name);

    if (existingIndex >= 0) {
      // Update quantity if item exists
      const newCart = [...cartItems];
      newCart[existingIndex].quantity += item.quantity;
      setCartItems(newCart);
    } else {
      setCartItems([...cartItems, item]);
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};
export default CartContext;