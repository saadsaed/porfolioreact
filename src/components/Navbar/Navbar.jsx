import React from "react";
import wolfi from "../../assets/wolfi.jpeg";

const Navbar = () => {
  return (
    <nav className="flex px-20 py-4 items-center justify-between">
      <img className="h-24 w-24" src={wolfi} />
      <ul className="flex gap-6">
        <li>
          <a href="#about" className="text-xl">
            About
          </a>
        </li>
        <li>
          <a href="#experience" className="text-xl">
            Experience
          </a>
        </li>
        <li>
          <a href="#footer" className="text-xl">
            Contact
          </a>
        </li>
        <a href="#profile">
          <li>
            <i className="text-2xl ri-account-circle-line"></i>
          </li>
        </a>
      </ul>
    </nav>
  );
};
export default Navbar;
