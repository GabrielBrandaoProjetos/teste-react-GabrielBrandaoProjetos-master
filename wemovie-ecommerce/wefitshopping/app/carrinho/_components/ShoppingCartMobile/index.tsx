import { ShoppingCartMobileItem } from "./ShoppingCartItem";

import { ShoppingCartFooter } from "../ShoppingCartFooter";
import { useShoppingCartContext } from "@/contexts/ShoppingCartContext";
import { EmptyMovies } from "@/app/_components/EmptyMovies";

export function ShoppingCartMobile() {
  const { shoppingCart } = useShoppingCartContext();
  return (
    <div className="w-full flex flex-col gap-5 p-4">
      {shoppingCart.length ? (
        <>
          {shoppingCart?.map((item, index) => (
            <ShoppingCartMobileItem item={item} index={index} />
          ))}
          <ShoppingCartFooter />
        </>
      ) : (
        <EmptyMovies label="Voltar" />
      )}
    </div>
  );
}
