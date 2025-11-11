"use client";
import { IconMenu2, IconPlant } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import ThemeToggler from "./ThemeToggler";

const Header = () => {
  return (
    <>
      <div className="navbar lg:px-10 py-4 bg-success/50 backdrop-blur-md border-b border-base-300 sticky top-0 z-50">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <IconMenu2 size={24} />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow space-y-3 text-base"
            >
              <li>
                <Link to="/about" className="text-center">
                  About
                </Link>
              </li>
              <li>
                <Link to="/features">Features</Link>
              </li>
              <li>
                <Link to="/login" className="btn btn-accent">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="btn btn-primary">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>
          <Link to="/" className="space-x-3 flex items-center">
            <IconPlant size={50} className="text-success-content" />
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-0.5">
                <span className="text-primary-content font-extrabold text-xl">
                  {"Krishi"}
                </span>
                <span className="text-accent-content font-semibold text-xl">
                  {"Sathi"}
                </span>
              </div>
              <hr className="w-full border border-base-content hidden lg:block" />
              <span className="text-sm text-base-content/70 italic hidden lg:block">
                Smart Local Language Chatbot for Farmers
              </span>
            </div>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-base text-base-content font-bold">
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/features">Features</Link>
            </li>
          </ul>
        </div>

        <div className="navbar-end space-x-3 hidden lg:flex">
          <Link to="/login" className="btn btn-accent">
            Login
          </Link>
          <Link to="/signup" className="btn btn-primary">
            Sign Up
          </Link>
          <ThemeToggler />
        </div>
      </div>
    </>
  );
};

export default Header;
