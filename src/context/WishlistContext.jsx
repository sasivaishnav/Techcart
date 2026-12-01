import {
  createContext,
  useEffect,
  useState,
  useContext,
} from "react";

import { AuthContext } from "./AuthContext";

export const WishlistContext =
  createContext();

export default function WishlistProvider({
  children,
}) {
  const { user } =
    useContext(AuthContext);

  const [wishlist, setWishlist] =
    useState([]);

  useEffect(() => {
    if (!user) {
      setWishlist([]);
      return;
    }

    const savedWishlist =
      JSON.parse(
        localStorage.getItem(
          `wishlist_${user.username}`
        )
      ) || [];

    setWishlist(savedWishlist);
  }, [user]);

  useEffect(() => {
    if (!user) return;

    localStorage.setItem(
      `wishlist_${user.username}`,
      JSON.stringify(wishlist)
    );
  }, [wishlist, user]);

  const addToWishlist = (
    product
  ) => {
    const exists =
      wishlist.find(
        (item) =>
          item.id === product.id
      );

    if (exists) return false;

    setWishlist([
      ...wishlist,
      product,
    ]);

    return true;
  };

  const removeFromWishlist = (
    id
  ) => {
    setWishlist(
      wishlist.filter(
        (item) => item.id !== id
      )
    );
  };

  const isWishlisted = (
    id
  ) => {
    return wishlist.some(
      (item) => item.id === id
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}