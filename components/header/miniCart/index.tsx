"use client";

import SolarCart5BoldDuotone from "@/components/icons/SolarCart5BoldDuotone";
import Link from "next/link";

type Props = {
  amount: number;
};

export default function MiniCart({ amount }: Props) {
  return (
    <Link
      href="/cart"
      className="bg-[#110f15] flex items-center gap-1 relative cursor-pointer"
    >
      {amount > 0 && (
        <div className="-top-3 -right-1 text-[11px] bg-red-600 text-white flex items-center justify-center h-5 w-5 rounded-full absolute">
          {amount}
        </div>
      )}
      <SolarCart5BoldDuotone className="w-7 h-7" />
    </Link>
  );
}
