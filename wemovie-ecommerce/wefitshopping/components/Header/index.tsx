import { MdShoppingBasket } from "react-icons/md";
import { IconButton } from "../IconButton";
import Link from "next/link";
import { useShoppingCartContext } from "@/contexts/ShoppingCartContext";

export function Header() {
  const { qtdProducts } = useShoppingCartContext();
  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-[1080] h-22 flex items-center justify-between px-4">
        <h1 className="text-xl font-bold">WeMovies</h1>
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-end">
            <p className="hidden md:block text-sm font-semibold">
              Meu carrinho
            </p>
            <span className="font-semibold text-xs text-secondary">
              {qtdProducts} itens
            </span>
          </div>
          <Link href="/carrinho">
            <IconButton Icon={MdShoppingBasket} size={28} color="white" />
          </Link>
        </div>
      </div>
    </div>
  );
}
