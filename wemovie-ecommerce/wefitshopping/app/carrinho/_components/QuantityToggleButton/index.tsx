import { IconButton } from "@/components/IconButton";
import { useShoppingCartContext } from "@/contexts/ShoppingCartContext";
import { ShoppingCartProps } from "@/types/movieTypes";
import { useMemo } from "react";
import { GrAddCircle, GrSubtractCircle } from "react-icons/gr";

interface QuantityToggleButtonProps {
  item: ShoppingCartProps;
  index: number;
}

export function QuantityToggleButton({
  item,
  index,
}: QuantityToggleButtonProps) {
  const { getQtdProduct, handleAdd, handleSubtract } = useShoppingCartContext();
  const count = useMemo(
    () => getQtdProduct(item?.id),
    [getQtdProduct, item?.id]
  );

  return (
    <div className="flex items-center gap-2.5">
      <IconButton
        Icon={GrSubtractCircle}
        size={18}
        disablePadding={true}
        onClick={() => handleSubtract(item, index)}
      />
      <div className="w-[60] h-[26] flex items-center justify-center border rounded-sm border-[#D9D9D9]">
        <p className="text-primary text-sm">{count}</p>
      </div>
      <IconButton
        Icon={GrAddCircle}
        size={18}
        disablePadding={true}
        onClick={() => handleAdd(item, index)}
      />
    </div>
  );
}
