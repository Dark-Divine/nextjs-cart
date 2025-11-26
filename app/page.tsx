"use client";

import SolarCartLarge2Linear from "@/components/icons/SolarCartLarge2Linear";
import SolarHeartAngleBold from "@/components/icons/SolarHeartAngleBold";
import UnitIcon from "@/components/icons/UnitIcon";
import { useCartStore } from "@/stores/cartStore";
import { ProductModel } from "@/types/product";
import Image from "next/image";
import toast from "react-hot-toast";

const products: ProductModel[] = [
  {
    id: 1,
    title: "تلگرام پریمیوم",
    price: 20000,
    image: "/telegram.webp",
  },
  {
    id: 2,
    title: "اسپاتیفای پرمیوم",
    price: 670000,
    image: "/spotifty.webp",
  },
  {
    id: 3,
    title: "اپکس لجندز کوین",
    price: 5000000,
    image: "/apex.webp",
  },
];

export default function Home() {
  const cart = useCartStore((state) => state.cart);
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = (product: ProductModel) => {
    const isIncart = cart.find((i) => i.id == product.id);
    if (!isIncart) {
      addToCart(product);
    } else {
      toast.error("این محصول از قبل در سبد خرید شما وجود دارد", {
        className: "text-sm",
      });
    }
  };

  return (
    <main className="min-h-screen bg-[#110f15] flex flex-col h-full text-[#aba5d3] mt-[65px] container mx-auto w-full relative">
      <section className="w-full flex flex-col mt-32 gap-8">
        <h6 className="font-bold text-2xl flex gap-2 items-center">
          <span className="relative w-7 h-7">
            <div className="bg-red-600/30 blur-lg absolute top-0 left-0 w-full h-full"></div>
            <SolarHeartAngleBold className="text-red-600 z-10" />
          </span>
          <span>اشتراک پرمیوم</span>
        </h6>
        <div className="grid grid-cols-5 gap-2 w-full">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-2 group p-2 bg-[#19161e] w-fit rounded-3xl"
            >
              <div className="w-64 h-64 object-cover overflow-hidden group-hover:scale-105 transition-all duration-200">
                <Image
                  src={product.image}
                  width={800}
                  height={800}
                  alt=""
                  className="w-full h-full p-2 rounded-3xl"
                />
              </div>
              <div className="flex flex-col gap-4 px-2 mb-2">
                <h4 className="text-white">{product.title}</h4>
                <div className="flex gap-2 justify-between items-center">
                  <div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-10 h-10 cursor-pointer flex items-center text-[#110f15] justify-center bg-[#fdaf69] rounded-xl"
                    >
                      <SolarCartLarge2Linear />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[#fdaf69] text-lg font-bold">
                      {product.price.toLocaleString()}
                    </span>
                    <span>
                      <UnitIcon />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
