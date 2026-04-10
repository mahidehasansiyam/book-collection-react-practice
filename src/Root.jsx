import React from 'react';
import Navbar from './Component/Navbar';
import { Outlet } from 'react-router';
import Footer from './Pages/Footer/Footer';

const Root = () => {
  return (
    <div className=''>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Root;