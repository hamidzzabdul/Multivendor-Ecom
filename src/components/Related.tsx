const RelatedProducts = () => {
  return (
    <div className="w-full mt-20">
      <div className="w-fit mx-auto flex flex-col items-center justify-center gap-1">
        <h3 className="text-center text-3xl font-semibold">
          Featured <span className="text-myprimary">Products</span>
        </h3>
        <div className="w-[60%] h-[3px] bg-myprimary"></div>
      </div>
    </div>
  );
};

export default RelatedProducts;
