"use client";

import React from "react";
import Image from "next/image";
import Slider from "react-slick";

interface Props {
  name: string;
  images: string[];
}
export default function Carousel({ name, images }: Props) {
  return (
    <div className="slider-container">
      <div className="hidden lg:block">
        <Slider
          dots
          arrows={false}
          speed={500}
          dotsClass="slick-dots slick-thumb"
          customPaging={(i) => (
            <a>
              <div className="relative aspect-video">
                <Image
                  src={images[i]}
                  alt={name}
                  fill
                  className="object-cover rounded-xs"
                  sizes="120px"
                />
              </div>
            </a>
          )}
        >
          {images.map((image, index) => (
            <div key={index} className="relative w-full aspect-[4/3]">
              <Image
                src={image}
                alt={name}
                fill
                priority
                className="object-cover rounded-md"
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            </div>
          ))}
        </Slider>
      </div>

      <div className="block lg:hidden">
        <Slider dots arrows={false} speed={500}>
          {images.map((image, index) => (
            <div
              key={index}
              className="relative w-full aspect-square max-h-[520px]"
            >
              <Image
                src={image}
                alt={name}
                fill
                priority
                className="object-cover"
                sizes="95vw"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
