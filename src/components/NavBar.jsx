import LogoLink from "./LogoLink/LogoLinkComponent";
import NavLinkComponent from "./NavLinkComponent/NavLinkCompontns";
import MapPinIconComponent from "./LogoLink/MapPinIconComponent";

import CartComponent from "./CartComponent/CartComponent";
import LogInButton from "./LogInButton/LogInButton";

const NavBar = () => {
  const locationData = {
    country: "UK",
    city: "London",
  };

  return (
    <div className=" bg-white py-3 shadow-2xl">
      <div className=" max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo Selection */}
        <div className=" flex gap-7 items-center">
          <LogoLink />

          <MapPinIconComponent locationData={locationData} />
        </div>
        {/* Menu section */}
        <nav className=" flex gap-7 items-center">
          <ul className=" flex gap-7 items-center">
            <NavLinkComponent linkValue={"/products"} textValue={"products"} />
            <NavLinkComponent linkValue={"/about"} textValue={"about"} />
            <NavLinkComponent linkValue={"/contact"} textValue={"contact"} />
          </ul>

          <div className=" flex gap-7 items-center justify-end ml-10">
            <CartComponent />
            <LogInButton />
          </div>
        </nav>
      </div>
    </div>
  );
};

export default NavBar;
