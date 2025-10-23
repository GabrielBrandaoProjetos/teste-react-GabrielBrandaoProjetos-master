import { formatCurrency } from "@/utils/formatCurrency";
import Image from "next/image";
import { QuantityToggleButton } from "../../QuantityToggleButton";
import { IconButton } from "@/components/IconButton";
import { MdDelete } from "react-icons/md";
import { Movie, ShoppingCartProps } from "@/types/movieTypes";
import { useShoppingCartContext } from "@/contexts/ShoppingCartContext";

interface ShoppingCartTbodyProps {
  item: ShoppingCartProps;
  index: number;
}

export function ShoppingCartTbody({ item, index }: ShoppingCartTbodyProps) {
  const { handleRemoveFromCart } = useShoppingCartContext();
  const { id, title, price, image, count } = item;
  return (
    <tbody>
      <tr>
        <td>
          <div className="flex items-center gap-4">
            <Image src={image} width={91} height={114} alt={title} />
            <div>
              <p className="w-full font-bold text-sm text-primary">{title}</p>
              <p className="font-bold text-primary">{formatCurrency(price)}</p>
            </div>
          </div>
        </td>
        <td>
          <QuantityToggleButton item={item} index={index} />
        </td>
        <td>
          <p className="font-bold text-primary">
            {formatCurrency(price * count)}
          </p>
        </td>
        <td>
          <IconButton
            Icon={MdDelete}
            disablePadding={true}
            onClick={() => handleRemoveFromCart(id)}
          />
        </td>
      </tr>
    </tbody>
  );
}
