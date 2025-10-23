"use client";
import { Movie } from "@/types/movieTypes";
import { useContext, createContext, useState, useCallback } from "react";

interface ShoppingCartProps extends Movie {
  count: number;
}

interface ShoppingCartContextType {
  shoppingCart: ShoppingCartProps[];
  handleAddToCart: (item: Movie) => void;
  handleAdd: (item: Movie, index: number) => void;
  handleSubtract: (item: Movie, index: number) => void;
  qtdProducts: number;
  getQtdProduct: (id: number) => number;
  handleRemoveFromCart: (id: number) => void;
  totalPrice: number;
  cLearCart: () => void;
}

export const ShoppingCartContext = createContext({} as ShoppingCartContextType);

export default function ShoppingCartContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [shoppingCart, setShoppingCart] = useState<ShoppingCartProps[]>([]);

  const handleAddToCart = (item: Movie) => {
    const indexProd = shoppingCart.findIndex(
      (product) => product.id === item.id
    );

    if (indexProd > -1) {
      handleAdd(item, indexProd);
    }
    if (indexProd == -1) {
      setShoppingCart((prevCart) => [...prevCart, { ...item, count: 1 }]);
    }
  };

  const handleRemoveFromCart = (id: number) => {
    const result = confirm("Deseja realmente remover do carrinho?");
    if (!result) return;
    setShoppingCart((prevCart) => prevCart.filter((item) => item.id != id));
  };

  const handleAdd = (item: Movie, index: number) => {
    const newCart = [...shoppingCart];
    newCart[index].count += 1;
    setShoppingCart(newCart);
  };

  const handleSubtract = (item: Movie, index: number) => {
    const newCart = [...shoppingCart];
    newCart[index].count -= 1;

    if (newCart[index].count == 0) {
      handleRemoveFromCart(item.id);
    } else {
      setShoppingCart(newCart);
    }
  };

  const getQtdProduct = useCallback(
    (id: number) => {
      return shoppingCart.find((item) => item.id === id)?.count || 0;
    },
    [shoppingCart]
  );

  const cLearCart = () => {
    setShoppingCart([]);
  };

  return (
    <ShoppingCartContext.Provider
      value={{
        shoppingCart,
        qtdProducts: shoppingCart.reduce((acc, item) => acc + item.count, 0),
        handleAddToCart,
        handleAdd,
        handleSubtract,
        getQtdProduct,
        handleRemoveFromCart,
        totalPrice: shoppingCart.reduce(
          (acc, item) => acc + item.count * item.price,
          0
        ),
        cLearCart,
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
}

export function useShoppingCartContext() {
  return useContext(ShoppingCartContext);
}
