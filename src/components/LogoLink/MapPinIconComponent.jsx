import { MapPin } from "lucide-react";
import React from "react";
import { FaCaretDown } from "react-icons/fa";

const MapPinIconComponent = ({ locationData}) => {

  return (
    <div className=" flex gap-1 cursor-pointer text-gray-700 items-center">
      <MapPin className=" text-red-500 " />
      <span className=" font-semibold mt-1.5">
        {location ? <div className=" flex md:flex-row flex-col">
          <span >
            {locationData.country } ,  {locationData.city}
          </span>
        </div> : "Add Address"}
      </span>
      <FaCaretDown className=" font-light mt-1.5" />
    </div>
  );
};

export default MapPinIconComponent;
