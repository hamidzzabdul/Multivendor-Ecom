import SingleProduct from "@/components/SingleProduct";
import { Products } from "@/lib/data";

const ProductListings = () => {
  return (
    <div className="max-w-[1444px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-auto py-10">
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
  );
};

export default ProductListings;
