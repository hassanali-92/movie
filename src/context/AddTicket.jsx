import { createContext, useState } from "react";

export const TicketContext = createContext();

export const AddTicket = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (cartItem, cartQty, CardGifts) => {
    let productIndex = cartItems.findIndex(
      (itm) => itm.id === cartItem.id && itm.CardGifts === CardGifts
    );

    if (productIndex === -1) {
      let product = { ...cartItem, cartQty, CardGifts };
      setCartItems([...cartItems, product]);
    } else {
      const copyCartItems = [...cartItems];
      copyCartItems[productIndex].cartQty += cartQty;
      setCartItems(copyCartItems);
    }
  };

  // ⭐ NEW: addBooking same as addToCart
  const addBooking = (item) => {
    addToCart(item, 1, item.CardGifts || "");
  };

  const updateCartQty = (cartItem, deltaQty) => {
    let index = cartItems.findIndex(
      (itm) => itm.id === cartItem.id && itm.CardGifts === cartItem.CardGifts
    );

    if (index !== -1) {
      const copyCartItems = [...cartItems];
      copyCartItems[index].cartQty += deltaQty;
      setCartItems(copyCartItems);
    }
  };

  const removeCartItem = (cartItem) => {
    const filterdCartItems = cartItems.filter((item) => {
      if (item.id === cartItem.id) {
        return item.CardGifts !== cartItem.CardGifts;
      } else {
        return true;
      }
    });

    setCartItems(filterdCartItems);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.cartQty, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.cartQty,
      0
    );
  };
console.log(cartItems);

  return (
    <TicketContext.Provider
      value={{
        cartItems,
        addToCart,
        addBooking, // ⭐ NEW EXPORT
        updateCartQty,
        removeCartItem,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};
