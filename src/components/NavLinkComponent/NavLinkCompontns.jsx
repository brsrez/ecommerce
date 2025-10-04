import React from "react";
import { NavLink } from "react-router-dom";

const NavLinkComponent = ({ linkValue, textValue }) => {
  return (
    <NavLink
      to={linkValue}
      className={({ isActive }) =>
        `${
          isActive
            ? "border-b-3 transition-all duration-300 border-red-500 tracking-widest"
            : "text-semibold"
        } cursor-pointer`
      }
    >
      <li className=" capitalize">{textValue}</li>
    </NavLink>
  );
};

export default NavLinkComponent;
