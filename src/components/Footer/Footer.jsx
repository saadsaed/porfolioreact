import React from "react";

const Footer = () => {
  return (
    <div id="footer" className="p-12 items-center bg-gray-950 flex">
      <div>
        <h1 className="text-6xl font-normal">Contact</h1>
        <h3 className="text-3xl mt-3">Feel Free to Contact</h3>
      </div>
      <div className="flex flex-row justify-between items-center gap-10 mx-15">
        <div>
          <h1 className="text-2xl">
            <i class="ri-mail-ai-line"></i> Email
          </h1>
          <h1 className="text-xl mt-5">m.saadsaeed7223@gmail.com</h1>
        </div>
        <div>
          <h1 className="text-2xl">
            <i class="ri-smartphone-line"></i> Phone
          </h1>
          <h1 className="text-xl mt-5">+92-3097-8067-18</h1>
        </div>
      </div>
    </div>
  );
};

export default Footer;
