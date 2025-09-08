import { truncate } from "@/lib/utils";
import Image from "next/image";

interface SingleProductProps {
  image: string;
  name: string;
  description: string;
  price: number;
}

const SingleProduct = ({
  image,
  name,
  description,
  price,
}: SingleProductProps) => {
  return (
    <div className="flex flex-col w-full md:h-[300px] p-2 cursor-pointer">
      <div className="w-full h-[70%] bg-gray-100 flex items-center rounded-xl  justify-center group">
        <Image
          src={image}
          alt="shoes"
          // width={150}
          // height={150}
          className="object-contain w-[90%] hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="pt-2 w-full flex flex-col gap-1">
        <h3 className="text-sm font-semibold">{name}</h3>
        <p className="text-xs">{truncate(description, 25)}</p>

        <div className="flex items-center justify-between pt-2">
          <p className="font-semibold">${price}</p>
          <button className="border border-gray-200  px-4 py-1 rounded-full text-xs">
            buy now
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
