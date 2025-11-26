"use client";

import CartItem from "@/components/cart/item";
import UnitIcon from "@/components/icons/UnitIcon";
import { useCartStore } from "@/stores/cartStore";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartComponent() {
  const orders = useCartStore((state) => state.cart);
  const [sum, setSum] = useState<number | null>(null);

  useEffect(() => {
    if (orders.length > 0) {
      let sumOrdersPrice = 0;
      orders.map((order) => {
        sumOrdersPrice += order.price;
      });

      setSum(sumOrdersPrice);
    }
  }, [orders]);

  return (
    <div className="mt-[65px] text-[#aba5d3]  min-h-screen">
      <div className="border-b-1 border-[#33304580] py-4 w-full flex bg-[#3330451a] ">
        <div className="mx-auto w-full container text-sm font-medium flex items-center">
          <Link
            href="/"
            className="hover:text-[#fdaf69] text-[#aba5d380] transition-colors duration-200"
          >
            خانه
          </Link>
          <div className="h-3 w-[2px] bg-[#aba5d380] mx-4"></div>
          <div className="transition-colors text-[#aba5d380] duration-200">
            سبد خرید
          </div>
        </div>
      </div>
      <div className="flex gap-4 mx-auto w-full container mt-8">
        <div className="w-full">
          <h6 className="font-bold text-2xl mb-4">سبد خرید</h6>
          {orders.length > 0 ? (
            <div className="flex flex-col gap-2">
              {orders.map((order, index) => (
                <CartItem
                  key={index}
                  id={order.id}
                  title={order.title}
                  image={order.image}
                  price={order.price}
                />
              ))}
            </div>
          ) : (
            <div>سبد خرید شما خالی است</div>
          )}
        </div>
        <aside className="w-[520px] flex flex-col">
          <h6 className="font-bold text-2xl mb-4">نحوه پرداخت</h6>
          <div className="border-1 border-[#33304580] rounded-3xl p-6 h-fit">
            <div className="flex flex-col gap-4">
              <span className="text-sm">درگاه پرداخت</span>
              <div className="flex items-center gap-2 font-medium">
                <input type="radio" defaultChecked={true} />
                <span className="text-sm">زرین پال</span>
              </div>
              {sum && (
                <div className="flex gap-2 items-center justify-end">
                  <span className="text-[#fdaf69] text-2xl font-bold">
                    {sum?.toLocaleString()}
                  </span>
                  <UnitIcon />
                </div>
              )}
              <button
                disabled={!sum}
                className={` text-[#110f15] px-6 h-[52px] rounded-lg ${
                  !sum ? "bg-[#fdaf69]/10" : "bg-[#fdaf69]"
                }`}
              >
                پرداخت و تکمیل سفارش
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
