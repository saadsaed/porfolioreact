import React from "react";

const Pcard = ({ title, desc, img ,lin }) => {
  return (
    <div className="p-6 flex flex-col w-80 bg-gray-950 rounded-2xl">
      <img className="rounded-lg object-cover h-50 " src={img} alt="" />
      <div>
        <h1 className="text-2xl font-bold mt-2">{title}</h1>
        <span className="text-sm tracking-tight">{desc}</span>
      </div>
      <div>
        <a href={lin}>
        <button className="px-3 py-1 mt-2 bg-white text-black font-bold rounded-full">
         View Details
         </button>
        </a>
      </div>
    </div>
  );
};

export default Pcard;
