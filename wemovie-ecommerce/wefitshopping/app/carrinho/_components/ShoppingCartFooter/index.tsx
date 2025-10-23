import { Button } from "@/components/Button";
import { useShoppingCartContext } from "@/contexts/ShoppingCartContext";
import { formatCurrency } from "@/utils/formatCurrency";
import { useRouter } from "next/navigation";

export function ShoppingCartFooter() {
  const { push } = useRouter();
  const { totalPrice } = useShoppingCartContext();
  return (
    <>
      <hr className="text-secondary h-[1] w-full" />
      <div className="flex flex-col sm:flex-row-reverse sm:items-center sm:justify-between gap-4 sm:mt-6">
        <div className="flex items-center justify-between sm:justify-end gap-4">
          <p className="text-sm font-bold text-secondary uppercase">Total</p>
          <p className="text-2xl font-bold text-primary">
            {formatCurrency(totalPrice)}
          </p>
        </div>
        <div className="sm:w-[173]">
          <Button
            disabled={totalPrice == 0}
            label="FINALIZAR PEDIDO"
            onClick={() => push("/compra-realizada")}
          />
        </div>
      </div>
    </>
  );
}
