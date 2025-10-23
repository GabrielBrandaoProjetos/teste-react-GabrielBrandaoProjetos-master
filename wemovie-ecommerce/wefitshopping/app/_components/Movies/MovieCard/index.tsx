"use client";
import { Button } from "@/components/Button";
import { Wrapper } from "@/components/Wrapper";
import { useShoppingCartContext } from "@/contexts/ShoppingCartContext";
import { Movie } from "@/types/movieTypes";
import { formatCurrency } from "@/utils/formatCurrency";
import Image from "next/image";
import { useMemo } from "react";
import { MdOutlineAddShoppingCart } from "react-icons/md";

interface MovieCardProps extends Movie {}

export function MovieCard(movie: MovieCardProps) {
  const { getQtdProduct, handleAddToCart } = useShoppingCartContext();
  const count = useMemo(
    () => getQtdProduct(movie.id),
    [getQtdProduct, movie.id]
  );

  return (
    <Wrapper key={movie.id}>
      <div className="flex flex-col items-center justify-center gap-2 p-4">
        <Image src={movie.image} width={147} height={188} alt={movie.title} />
        <p className="font-bold text-xs text-primary">{movie.title}</p>
        <p className="font-bold text-primary">{formatCurrency(movie.price)}</p>
        <Button
          label="ADICIONAR AO CARRINHO"
          variant="counter"
          count={count}
          color={count ? "bg-button-green" : undefined}
          hover={count ? "hover:bg-button-green-hover" : undefined}
          Icon={MdOutlineAddShoppingCart}
          onClick={() => handleAddToCart(movie)}
        />
      </div>
    </Wrapper>
  );
}
