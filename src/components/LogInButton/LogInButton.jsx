import React from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

const LogInButton = () => {
  return (
    <div>
      <SignedOut>
        <SignInButton className=" bg-red-500 px-6 py-2 cursor-pointer rounded-md text-white font-semibold" />
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </div>
  );
};

export default LogInButton;
