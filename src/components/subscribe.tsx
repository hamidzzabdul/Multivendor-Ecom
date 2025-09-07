const Subscribe = () => {
  return (
    <div className="w-full h-[300px] mt-10 flex flex-col justify-center items-center text-center">
      <div className="w-[80%]">
        <div className="w-full flex flex-col justify-center items-center text-center gap-2">
          <h3 className="w-full text-xl md:text-4xl font-semibold">
            Subscribe now & get 20% off
          </h3>
          <p className="text-gray-500 text-sm md:text-base">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
        </div>
        <div className="pt-10 w-full flex items-center">
          <input
            type="text"
            placeholder="Enter your email"
            className="border border-gray-300 w-[100%] px-2  md:px-4 py-2 focus:outline-none"
          />
          <button className="bg-myprimary text-white px-2 md:px-4 py-2">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
