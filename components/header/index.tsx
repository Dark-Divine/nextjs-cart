"use client";

import Link from "next/link";
import MiniCart from "./miniCart";
import { useCartStore } from "@/stores/cartStore";

export default function Header() {
  const orders = useCartStore((state) => state.cart);

  return (
    <header className="w-full bg-[#110f15] border-white/10 h-11 lg:h-[65px] items-center text-[#aba5d3] fixed top-0">
      <div className="flex w-full items-center justify-between h-full container mx-auto">
        <div className="">
          <Link href="/" className="text-[#fdaf69] font-bold text-2xl block">
            گیفت جو
          </Link>
        </div>
        <div className="flex gap-6 items-center">
          <MiniCart amount={orders.length} />
        </div>
      </div>
    </header>
  );
}
