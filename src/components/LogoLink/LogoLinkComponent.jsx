import React from "react";
import { Link } from "react-router-dom";


const LogoLink = () => {
  return (
    <>
      <div>
        <Link to={"/"}>
          <h1 className=" font-bold text-3xl">
            <span className=" text-red-500 font-serif">Z</span>aptPro
          </h1>
        </Link>
      </div>
    </>
  );
};

export default LogoLink;
