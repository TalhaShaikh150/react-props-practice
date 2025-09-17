import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Hero from "./Hero";
import audi from "../assets/audi.png";
import ford from "../assets/ford.png";
import lexus from "../assets/lexus.png";

const Navbar = () => {
  return (
    <>
      <div className="flex text-2xl m-10 justify-between items-center text-[#333333] font-medium">
        <div className="flex gap-8  ">
          <Router>
            <Link
              to="/"
              className="cursor-pointer hover:text-black hover:scale-110 transition-all duration-300 "
            >
              Ford
            </Link>
            <Link
              to="/audi"
              className="cursor-pointer hover:text-black hover:scale-110 transition-all duration-300 "
            >
              Audi
            </Link>
            <Link
              to="/lexus"
              className="cursor-pointer hover:text-black hover:scale-110 transition-all duration-300 "
            >
              Lexus
            </Link>

            <Routes>
              <Route
                path="/"
                element={
                  <Hero
                    brandName={"Ford"}
                    carName={"Mustang"}
                    carImage={ford}
                  />
                }
              ></Route>
              <Route
                path="/audi"
                element={
                  <Hero brandName={"Audi"} carName={"A3"} carImage={audi} />
                }
              ></Route>

              <Route
                path="/lexus"
                element={
                  <Hero
                    brandName={"Lexus"}
                    carName={"Lc Series"}
                    carImage={lexus}
                  />
                }
              ></Route>
            </Routes>
          </Router>
        <div>
          <div className="flex gap-4 items-center">
            <div className="p-6 bg-slate-600 rounded-full"></div>
            <p>My Account</p>
          </div>
        </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
