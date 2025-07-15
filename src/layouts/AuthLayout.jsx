import React from "react";
import { Outlet } from "react-router";
import Navbar from "../pages/shared/Navbar/Navbar";

const AuthLayout = () => {
  return (
    <div className=" bg-base-200">
      < Navbar></Navbar>
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="flex-1">
          <Outlet></Outlet>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
