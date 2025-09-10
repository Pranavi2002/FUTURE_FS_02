// Cart state using useContext + useReducer

import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext();

const initialState = {
  cartItems: JSON.parse(localStorage.getItem("cart")) || []
};

function reducer(state, action) {
  switch(action.type) {
    case "ADD_TO_CART":
      const existing = state.cartItems.find(item => item.id === action.payload.id);
      let updatedCart;
      if (existing) {
        updatedCart = state.cartItems.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [...state.cartItems, { ...action.payload, quantity: 1 }];
      }
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return { ...state, cartItems: updatedCart };

    case "REMOVE_FROM_CART":
      const filteredCart = state.cartItems.filter(item => item.id !== action.payload);
      localStorage.setItem("cart", JSON.stringify(filteredCart));
      return { ...state, cartItems: filteredCart };

    case "UPDATE_QUANTITY":
      const updatedQtyCart = state.cartItems.map(item =>
        item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
      );
      localStorage.setItem("cart", JSON.stringify(updatedQtyCart));
      return { ...state, cartItems: updatedQtyCart };

    case "CLEAR_CART":
      localStorage.removeItem("cart");
      return { ...state, cartItems: [] };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
