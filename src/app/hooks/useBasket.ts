import { useState } from "react";
import { CartItem } from "../../lib/types/search";
import { MAX_TICKETS } from "../../lib/config";

const useBasket = () => {
  const cartJson: string | null = localStorage.getItem("cartData");
  const currentCart: CartItem[] = cartJson ? JSON.parse(cartJson) : [];
  const [cartItems, setCartItems] = useState<CartItem[]>(currentCart);

  const saveCart = (cartUpdate: CartItem[]) => {
    setCartItems(cartUpdate);
    localStorage.setItem("cartData", JSON.stringify(cartUpdate));
  };

  const onAdd = (input: CartItem) => {
    const exist = cartItems.find((item: CartItem) => item._id === input._id);
    if (exist) {
      if (exist.quantity >= MAX_TICKETS) return; // max 9 tickets per flight
      const cartUpdate = cartItems.map((item: CartItem) =>
        item._id === input._id ? { ...exist, quantity: exist.quantity + 1 } : item
      );
      saveCart(cartUpdate);
    } else {
      saveCart([...cartItems, { ...input }]);
    }
  };

  const onRemove = (input: CartItem) => {
    const exist = cartItems.find((item: CartItem) => item._id === input._id);
    if (!exist) return;
    if (exist.quantity === 1) {
      saveCart(cartItems.filter((item: CartItem) => item._id !== input._id));
    } else {
      const cartUpdate = cartItems.map((item: CartItem) =>
        item._id === input._id ? { ...exist, quantity: exist.quantity - 1 } : item
      );
      saveCart(cartUpdate);
    }
  };

  const onDelete = (input: CartItem) => {
    saveCart(cartItems.filter((item: CartItem) => item._id !== input._id));
  };

  const onDeleteAll = () => {
    setCartItems([]);
    localStorage.removeItem("cartData");
  };

  return {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
  };
};

export default useBasket;
