import { Products } from "@/lib/data";
import { truncate } from "@/lib/utils";
import Image from "next/image";
const Popular = () => {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-semibold">Popular Products</h2>
      <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 pt-6 gap-8">
        {Products.map((product) => (
          <div
            className="flex flex-col w-full md:h-[300px] p-2 cursor-pointer"
            key={product.id}
          >
            <div className="w-full h-[70%] bg-gray-100 flex items-center rounded-xl  justify-center group">
              <Image
                src={product.image}
                alt="shoes"
                // width={150}
                // height={150}
                className="object-contain w-[90%] hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="pt-2 w-full flex flex-col gap-1">
              <h3 className="text-sm font-semibold">{product.name}</h3>
              <p className="text-xs">{truncate(product.description, 25)}</p>

              <div className="flex items-center justify-between pt-2">
                <p className="font-semibold">${product.price}</p>
                <button className="border border-gray-200  px-4 py-1 rounded-full text-xs">
                  buy now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="w-full p-3 flex items-center justify-center mt-5">
        <button className="py-2 w-[200px] text-sm border border-gray-200 hover:text-gray-900 text-gray-400 hover:bg-gray-100 transition duration-300 font-normal cursor-pointer">
          See more
        </button>
      </div>
    </div>
  );
};

export default Popular;
