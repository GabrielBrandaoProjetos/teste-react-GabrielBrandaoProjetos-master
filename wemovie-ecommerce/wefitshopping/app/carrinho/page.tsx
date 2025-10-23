"use client";
import { Wrapper } from "@/components/Wrapper";
import { ShoppingCartMobile } from "./_components/ShoppingCartMobile";
import { ShoppingCartWeb } from "./_components/ShoppingCartWeb";

export default function ShoppingCartPage() {
  return (
    <div className="w-full flex justify-center px-4 pb-10">
      <Wrapper>
        <div className="w-full sm:hidden">
          <ShoppingCartMobile />
        </div>
        <div className="hidden sm:block">
          <ShoppingCartWeb />
        </div>
      </Wrapper>
    </div>
  );
}
