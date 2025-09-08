import { Products } from "@/lib/data";

import SingleProduct from "./SingleProduct";
const Popular = () => {
  return (
    <div className="mt-20">
      <h2 className="text-2xl font-semibold">Popular Products</h2>
      <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 pt-6 gap-8">
        {Products.map((product) => (
          <SingleProduct
            key={product.id}
            image={product.image}
            name={product.name}
            description={product.description}
            price={product.price}
          />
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
