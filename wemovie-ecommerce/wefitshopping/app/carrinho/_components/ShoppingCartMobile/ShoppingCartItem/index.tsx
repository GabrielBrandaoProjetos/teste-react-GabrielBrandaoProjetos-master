import { IconButton } from "@/components/IconButton";
import { formatCurrency } from "@/utils/formatCurrency";
import Image from "next/image";
import { MdDelete } from "react-icons/md";
import { QuantityToggleButton } from "../../QuantityToggleButton";
import { ShoppingCartProps } from "@/types/movieTypes";
import { useShoppingCartContext } from "@/contexts/ShoppingCartContext";

interface ShoppingCartMobileItemProps {
  item: ShoppingCartProps;
  index: number;
}

export function ShoppingCartMobileItem({
  item,
  index,
}: ShoppingCartMobileItemProps) {
  const { handleRemoveFromCart } = useShoppingCartContext();
  const { id, title, price, image, count } = item;
  return (
    <div className="w-full flex items-start gap-4">
      <Image src={image} width={64} height={82} alt={title} />
      <div className="w-full flex flex-col gap-4">
        <div className="w-full flex items-center gap-4">
          <p className="w-full font-bold text-sm text-primary">{title}</p>
          <p className="font-bold text-primary">{formatCurrency(price)}</p>
          <IconButton
            Icon={MdDelete}
            disablePadding={true}
            onClick={() => handleRemoveFromCart(id)}
          />
        </div>
        <div className="w-full flex gap-4">
          <QuantityToggleButton item={item} index={index} />
          <div>
            <p className="text-sm font-bold text-secondary uppercase">
              subtotal
            </p>
            <p className="font-bold text-primary">
              {formatCurrency(price * count)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
