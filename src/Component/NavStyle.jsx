import React from 'react';
import { NavLink } from 'react-router';

const NavStyle = ({to,children}) => {
  return (
    <NavLink
      className={({ isActive }) => `${isActive ? 'text-green-600 border p-2 rounded-xl' : ''}`}
      to={to}
    >
      {children}
    </NavLink>
  );
};

export default NavStyle;