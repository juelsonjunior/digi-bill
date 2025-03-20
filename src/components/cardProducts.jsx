"use client";
import { IconStarFilled } from "@tabler/icons-react";
import { useState } from "react";

export function CardProduct(props) {
  return (
    <div className="">
      <div className="bg-[#EDF1F7] h-40 rounded-lg"></div>
      <div>
        <h4 className="font-bold">{props.title}</h4>
        <p className="text-sm">{props.description}</p>
        <div className="flex items-center gap-2">
          <span className="text-sm">{props.avaliationNumber}</span>
          <div className="flex gap-1">
            {[...Array(props.avaliationStar)].map((_, index) => (
              <IconStarFilled size={15} key={index} />
            ))}
          </div>
        </div>
        <div className="flex justify-between items-center mt-2">
          <p className="font-bold">{props.price}Kz</p>
          <button className="border ease-in-out rounded-full text-sm px-4 py-1 cursor-pointer transition duration-300 hover:bg-gray-400/20">
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}
