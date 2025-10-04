import React from "react";
import { IoCartOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

const CartComponent = () => {
  return (
    <Link to={"/cart"} className=" relative">
      <IoCartOutline className=" h-7 w-7" />
      <span className=" bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white">
        0
      </span>
    </Link>
  );
};

export default CartComponent;
