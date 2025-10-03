import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const NavbarALLPages = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-white text-lg font-bold">TecH23</div>
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-white">
            {isOpen ? <FaBars /> : <IoMdClose />}
          </button>
        </div>
        <div
          className={`md:flex ${
            isOpen
              ? "block absolute lg:relative top-12 right-0 lg:top-0 lg:right-0 bg-gray-800 p-2 rounded"
              : "hidden"
          } md:block`}
        >
          <div className="space-x-4 ">
            <Link
              to="/Dashboard"
              className="text-gray-300 hover:text-white block md:inline"
            >
              Dashboard
            </Link>
            <Link
              to="/AboutForm"
              className="text-gray-300 hover:text-white block md:inline"
            >
              About
            </Link>
            <Link
              to="/ProductsForm"
              className="text-gray-300 hover:text-white block md:inline"
            >
              Products
            </Link>
            <Link
              to="/TestimonialsForm"
              className="text-gray-300 hover:text-white block md:inline"
            >
              Testimonials
            </Link>
          </div>
        </div>
        <button
          onClick={() => {
            navigate("/");
          }}
          className="bg-white p-1 rounded "
        >
          logout
        </button>
      </div>
    </nav>
  );
};

export default NavbarALLPages;
