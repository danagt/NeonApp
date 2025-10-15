import { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);


  // EJEMPLO DE CLASE 
  // const exists = (id) => {
  //   const exist = cart.some((p) => p.id === id);
  //   return exist;
  // };

  // const addItem = (item) => {
  //   if (exists(item.id)) {
  //     alert("El producto ya existe en el carrito");
  //     return;
  //   }
  //   setCart([...cart, item]);
  //   alert(`${item.name} agregado`);
  // };
  
  // const clearCart = () => {
  //   setCart([])
  // };
  // const getTotalItems = () => {
  //   if (cart.length {
  //     return cart.length;
  //   }
  // };

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};