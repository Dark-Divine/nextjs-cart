import SolarTrashBinMinimalisticLineDuotone from "@/components/icons/SolarTrashBinMinimalisticLineDuotone";
import UnitIcon from "@/components/icons/UnitIcon";
import { useCartStore } from "@/stores/cartStore";
import Image from "next/image";

type Props = {
  id: number;
  title: string;
  price: number;
  image: string;
};

export default function CartItem({ id, title, price, image }: Props) {
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  return (
    <div className="border-1 border-[#33304580] h-32 rounded-3xl p-2 flex justify-between items-center">
      <div className="flex items-center gap-4 h-full ">
        <div className="h-full w-32 aspect-square">
          <Image
            src={image || "/"}
            width={128}
            height={128}
            alt=""
            className="object-cover w-full h-full rounded-xl "
          />
        </div>
        <h4>{title}</h4>
      </div>
      <div className="flex gap-4 items-center">
        <div className="flex gap-1 items-center">
          <span>{price.toLocaleString()}</span>
          <UnitIcon />
        </div>
        <div className="flex">
          <button></button>
          <span></span>
          <button></button>
        </div>
        <button onClick={() => removeFromCart(id)} className="ml-2">
          <SolarTrashBinMinimalisticLineDuotone />
        </button>   
      </div>
    </div>
  );
}
