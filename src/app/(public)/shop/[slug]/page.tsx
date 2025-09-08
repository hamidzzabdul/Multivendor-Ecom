import RelatedProducts from "@/components/Related";
import { Products } from "@/lib/data";
// import Image from "next/image";

const ProductDetail = () => {
  return (
    <div>
      <div className="mt-10 max-w-[1444px] w-full grid md:grid-cols-2 gap-8">
        <div className="w-[90%] h-[300px] bg-gray-200 rounded-xl overflow-hidden"></div>
        <div className="w-full flex flex-col gap-4">
          <h1 className="text-2xl font-semibold">ASUS ROG Zephyrus G16</h1>
          <p className="text-base text-gray-600 ">
            The ASUS ROG Zephyrus G16 gaming laptop is powered by the Intel Core
            i9 processor and features an RTX 4070 GPU, delivering top-tier
            gaming and performance. With 16GB of RAM and a 1TB SSD, this laptop
            is designed for gamers who demand extreme power, speed, and storage.
            Equipped with a stunning 16-inch display, it's built to handle the
            most demanding titles and applications with ease.
          </p>
          <span className="text-2xl font-semibold">$1999.99</span>
          <div className="flex items-center w-full gap-4">
            <button className="p-3 bg-gray-100 rounded-sm cursor-pointer">
              Add to Cart
            </button>
            <button className="p-3 bg-myprimary rounded-sm text-white cursor-pointer">
              Buy Now
            </button>
          </div>
        </div>
      </div>
      <RelatedProducts />
    </div>
  );
};

export default ProductDetail;
