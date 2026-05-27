import React from "react";

type Props = {setModelSell:()=>{}};

export const SellButton = (props: Props) => {
    const {setModelSell}=props;
  return (
    <div>
      <button
      className="
      relative
      flex
      items-center
      gap-1
      px-5
      py-2
      rounded-full
      bg-white
      font-bold
      text-blue-700
      shadow-md
      border-[5px]
      border-t-cyan-400
      border-l-yellow-400
      border-b-blue-500
      border-r-blue-500
      hover:scale-105
      transition-all
    "
    onClick={setModelSell}
      >
        <span className="text-2xl leading-none">+</span>
        SELL
      </button>
    </div>
  );
};

