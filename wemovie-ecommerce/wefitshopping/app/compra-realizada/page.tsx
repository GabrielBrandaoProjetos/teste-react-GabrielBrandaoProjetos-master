"use client";
import { Button } from "@/components/Button";
import { Wrapper } from "@/components/Wrapper";
import { useShoppingCartContext } from "@/contexts/ShoppingCartContext";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

export default function SuccessPage() {
  const { cLearCart } = useShoppingCartContext();
  useEffect(() => {
    cLearCart();
  }, []);

  return (
    <div className="w-full h-[calc(100%-88px)] flex justify-center px-4 overflow-auto pb-10">
      <Wrapper>
        <div className="max-w-[450] flex flex-col items-center px-16 md:px-0 mx-auto my-16 gap-6">
          <h2 className="text-primary font-bold text-xl text-center">
            Compra realizada com sucesso!
          </h2>
          <Image
            src="/success-img.svg"
            alt="Success Buy"
            width={238}
            height={247}
          />
          <Link href="/">
            <Button label="Voltar" width={`w-[173]`} />
          </Link>
        </div>
      </Wrapper>
    </div>
  );
}
