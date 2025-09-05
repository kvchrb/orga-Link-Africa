"use client";
import React from "react";
import { LayoutGrid } from "./ui/layout-grid";

export function LayoutGridDemo() {
  return (
    <div className="h-screen  w-auto">
      <LayoutGrid cards={cards} />
    </div>
  );
}

const SkeletonOne = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-end text-xl text-gray-800">
        PAX A8900
      </p>
      <p className="font-normal text-base text-white"></p>
      
    </div>
  );
};

const SkeletonTwo = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-end text-xl text-gray-800">
        PAX A920MAX
      </p>
      <p className="font-normal text-base text-white"></p>
      
    </div>
  );
};
const SkeletonThree = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-end text-xl text-gray-800">
         PAX Elys
      </p>
      <p className="font-normal text-base text-white"></p>
     
    </div>
  );
};


const cards = [
  {
    id: 1,
    content: <SkeletonOne />,
    className: "md:col-span-2",
    thumbnail:"./images/A8900.webp",
  },
  {
    id: 2,
    content: <SkeletonTwo />,
    className: "col-span-1",
    thumbnail:"./images/PAX 920pro.webp",
      
  },
  {
    id: 3,
    content: <SkeletonThree />,
    className: "col-span-3",
    thumbnail:"./images/Elys.webp",
  },
 
];
