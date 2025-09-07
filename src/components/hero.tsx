"use client";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Image from "next/image";
import hero1 from "@/assets/hero 1.png";
import hero2 from "@/assets/hero2.png";
import hero3 from "@/assets/hero3.png";
import { MoveRight } from "lucide-react";
import { useState } from "react";

const slides = [
  {
    id: 1,
    title: "Next-Level Gaming Starts Here - Discover PlayStation 5 Today!",
    img: hero1,
  },
  {
    id: 2,
    title: "Unleash Performance – Xbox Series X Available Now!",
    img: hero2,
  },
  {
    id: 3,
    title: "Unleash Performance – Xbox Series X Available Now!",
    img: hero3,
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    defaultAnimation: { duration: 1000 },
    mode: "snap",
    slides: { perView: 1 },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
  });
  return (
    <>
      <div
        ref={sliderRef}
        className="keen-slider w-full h-full md:h-[400px] border bg-mybackground rounded-xl p-4"
      >
        {slides.map((slide) => (
          <div className="keen-slider__slide " key={slide.id}>
            <div className=" w-[90%] mx-auto h-full flex flex-col-reverse md:flex-row items-center justify-center">
              <div className="flex flex-col gap-2 sm:w-[80%] md:w-[60%]">
                <span className="text-xs md:text-sm font-semibold text-myprimary">
                  Hurry up only a few Left
                </span>
                <h1 className="text-lg sm:text-2xl md:text-[2rem] lg:text-[2.5rem] lg:leading-[3rem] font-bold sm:w-3/4 md:w-full  ">
                  {slide.title}
                </h1>
                <div className="flex gap-6 item-center pt-2 md:pt-4">
                  <button className="bg-myprimary cursor-pointer text-white px-4 py-2 text-xs md:text-sm rounded-md">
                    Buy Now
                  </button>
                  <div className="flex gap-1 items-center cursor-pointer group ">
                    <p className="text-xs md:text-xs text-gray-500 group-hover:text-gray-900 transition-colors duration-300">
                      Find More
                    </p>
                    <MoveRight
                      size={12}
                      className="transform transition-transform duration-300 group-hover:translate-x-1 text-gray-400 group-hover:text-gray-900"
                    />
                  </div>
                </div>
              </div>
              <div className="w-[40%] flex items-center justify-center">
                <div className="flex items-center justify-center">
                  <Image
                    src={slide.img}
                    alt="ps5"
                    className="w-[150px] h md:w-[200px] lg:w-[250px]"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => instanceRef.current?.moveToIdx(idx)}
            className={`w-2 h-2 rounded-full ${
              currentSlide === idx ? "bg-myprimary" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </>
  );
};

export default Hero;
