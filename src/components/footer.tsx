const Footer = () => {
  return (
    <div className="w-full h-[300px] pt-10">
      <div className="max-w-[1444px]  w-[80%] mx-auto flex flex-col md:flex-row item-center gap-6 ">
        <div className="md:w-[60%] flex flex-col gap-4 p-2">
          <h1 className="text-lg md:text-xl lg:text-3xl font-semibold">
            <span className="text-orange-500">Q</span>uickCart
          </h1>
          <p className="text-sm w-[80%]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry&apos;s standard dummy
            text ever since the 1500s, when an unknown printer took a galley of
            type and scrambled it to make a type specimen book.
          </p>
        </div>
        <div className="w-[40%] grid md:grid-cols-2 gap-6 p-2">
          <div className="flex flex-col gap-2 ">
            <h2 className="font-semibold text-xl">Quick Links</h2>
            <ul className="text-sm text-gray-400 flex flex-col gap-2 pt-3">
              <li className="cursor-pointer hover:text-gray-900 transition-colors duration-300">
                Home
              </li>
              <li className="cursor-pointer hover:text-gray-900 transition-colors duration-300">
                Shop
              </li>
              <li className="cursor-pointer hover:text-gray-900 transition-colors duration-300">
                About us
              </li>
              <li className="cursor-pointer hover:text-gray-900 transition-colors duration-300">
                Contact
              </li>
              <li className="cursor-pointer hover:text-gray-900 transition-colors duration-300">
                Become A seller
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-2 ">
            <h2 className="font-semibold text-xl">Contact Us</h2>
            <div className="text-sm text-gray-400 flex flex-col gap-2 pt-3">
              <p>+1-234-567-890</p>
              <p className="cursor-pointer hover:text-gray-900 transition-colors duration-300">
                contact@greatstack.dev
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full bordet-t-gray-200 border-t flex items-center justify-center h-[50px]">
        <p className="text-sm text-gray-400 text-center">
          &copy; 2025 QuickCart. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
