import banner1 from "@/assets/banner1.png";
import banner2 from "@/assets/banner2.png";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
const Banner = () => {
  return (
    <div className="w-full md:h-[300px] bg-mybackground rounded-xl flex flex-col md:flex-row items-center justify-center gap-6 mt-10">
      <div className="md:w-[40%] flex items-center justify-end">
        <Image src={banner2} alt="nike" className="object-cover w-[60%] " />
      </div>
      <div className="w-[80%] md:w-[30%] text-center flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">
          Level Up Your Gaming Experience
        </h1>
        <p className="text-base text-gray-500 ">
          From immersive sound to precise controls—everything you need to win
        </p>

        <button className="flex items-center justify-center gap-1 py-3 text-lg bg-orange-500 text-white cursor-pointer">
          <p>Buy now</p>
          <ArrowRight size={10} />
        </button>
      </div>
      <div className="md:w-[40%] h-full flex items-center justify-end  overflow-hidden">
        <Image src={banner1} alt="nike" className="object-contain w-[90%] " />
      </div>
    </div>
  );
};

export default Banner;
