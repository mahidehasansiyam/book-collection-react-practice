import React from 'react';
import NavStyle from './NavStyle';

const Navbar = () => {
  return (
    <div className="shadow-sm">
      <div className="navbar bg-base-100  container mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {' '}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{' '}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <NavStyle to={'/'}>Home</NavStyle>
              <NavStyle to={'/listedbooks'}>Listed Books</NavStyle>
              <NavStyle to={'/pagestoread'}>Pages To Read</NavStyle>
            </ul>
          </div>
          <span className="font-bold text-xl">Book Vite</span>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 flex gap-5 font-bold items-center">
            <NavStyle to={'/'}>Home</NavStyle>
            <NavStyle to={'/listedbooks'}>Listed Books</NavStyle>
            <NavStyle to={'/pagestoread'}>Pages To Read</NavStyle>
          </ul>
        </div>
        <div className="navbar-end flex gap-3">
          <button className="btn bg-green-600 text-white">Sign In</button>
          <button className="btn bg-pink-800 text-white">Sign Up</button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;