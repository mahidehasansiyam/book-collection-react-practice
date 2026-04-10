import React, { useContext } from 'react';
import { ContextApiData } from '../../ContextApi/ContextApi';

const WishlistBooks = () => {

  const { read, setRead, wishlist, setWishlist } = useContext(ContextApiData);


  return (
    <div>
      {wishlist.map(i => {
        return (
          <div className="border p-4 m-2">
            <img className="w-[90px]" src={i.image} alt="" />
            <h2>{i.bookName}</h2>
            <h2>By : {i.author}</h2>
          </div>
        );
      })}
    </div>
  );
};

export default WishlistBooks;