"use client";

import { queryClient } from "@/lib/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import { Header } from "../Header";
import ShoppingCartContextProvider from "@/contexts/ShoppingCartContext";

export default function MyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ShoppingCartContextProvider>
          <Header />
          {children}
        </ShoppingCartContextProvider>
      </QueryClientProvider>
    </>
  );
}
