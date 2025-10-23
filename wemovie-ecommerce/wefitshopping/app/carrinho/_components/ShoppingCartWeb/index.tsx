import { Button } from "@/components/Button";
import { ShoppingCartThead } from "./ShoppinCartThead";
import { ShoppingCartTbody } from "./ShoppingCartTbody";
import { formatCurrency } from "@/utils/formatCurrency";
import { ShoppingCartFooter } from "../ShoppingCartFooter";
import { useShoppingCartContext } from "@/contexts/ShoppingCartContext";
import { EmptyMovies } from "@/app/_components/EmptyMovies";

export function ShoppingCartWeb() {
  const { shoppingCart } = useShoppingCartContext();
  return (
    <div className="w-full p-6">
      {shoppingCart.length ? (
        <>
          <table className="table-fixed w-full border-separate border-spacing-y-6 text-primary">
            <ShoppingCartThead />
            {shoppingCart?.map((item, index) => (
              <ShoppingCartTbody item={item} index={index} />
            ))}
          </table>
          <ShoppingCartFooter />
        </>
      ) : (
        <EmptyMovies label="Voltar" />
      )}
    </div>
  );
}
