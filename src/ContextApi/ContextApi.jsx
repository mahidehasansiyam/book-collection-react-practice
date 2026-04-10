import React, { useState } from 'react';
import { createContext } from 'react';

export const ContextApiData = createContext()

const ContextApi = ({ children }) => {
  
 const [read, setRead] = useState([]);
 const [wishlist, setWishlist] = useState([]);

 const data = {
   read,
   setRead,
   wishlist,
   setWishlist,
 };

  return (
    <ContextApiData.Provider value={data}>
    {children}
    </ContextApiData.Provider>
  )
};

export default ContextApi;