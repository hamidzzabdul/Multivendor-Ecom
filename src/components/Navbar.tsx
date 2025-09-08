import Link from "next/link";
import { Menu, Search, User } from "lucide-react";

const NavBar = () => {
  return (
    <div className="w-full h-[4rem] border-b border-b-gray-300 flex items-center">
      <div className="max-w-[1444px] w-[80%] mx-auto flex justify-between p-3">
        <h1 className="text-lg md:text-xl lg:text-3xl font-semibold">
          <span className="text-orange-500">Q</span>uickCart
        </h1>
        <div className="hidden lg:flex gap-6 items-center">
          <Link
            href={"/"}
            className="text-base font-semibold text-gray-600 hover:text-orange-00 transition duration-300"
          >
            Home
          </Link>
          <Link
            href={"/shop"}
            className="text-base font-semibold text-gray-600 hover:text-orange-00 transition duration-300"
          >
            Shop
          </Link>
          <Link
            href={"/"}
            className="text-base font-semibold text-gray-600 hover:text-orange-00 transition duration-300"
          >
            About us
          </Link>
          <Link
            href={"/"}
            className="text-base font-semibold text-gray-600 hover:text-orange-00 transition duration-300"
          >
            Contact
          </Link>
          <Link
            href={"/"}
            className="text-base border border-gray-300 hover:border-orange-500 rounded-full cursor-pointer hover:bg-orange-500 hover:text-white transition duration-300 py-2 px-6"
          >
            Become A seller
          </Link>
        </div>
        <div className="flex gap-4 items-center">
          <Search className="cursor-pointer text-sm hover:text-orange-00 transition duration-300" />
          <button className="flex gap-2 item-center cursor-pointer hover:text-orange-00 transition duration-300">
            <User className=" text-sm" />
            <p>Account</p>
          </button>
          <Menu className="cursor-pointer lg:hidden" />
        </div>
      </div>
    </div>
  );
};

export default NavBar;
