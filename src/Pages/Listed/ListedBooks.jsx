import React, { useContext } from 'react';
import ReadBooks from './ReadBooks';
import WishlistBooks from './WishlistBooks';
import { ContextApiData } from '../../ContextApi/ContextApi';


import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

const ListedBooks = () => {
  const { read, setRead, wishlist, setWishlist } = useContext(ContextApiData);


  // console.log(read);
  // console.log(wishlist);

  return (
    <div>
      <div className="font-bold m-4 text-center text-2xl">Books</div>
      <div className=" m-4 text-center ">Sort By</div>

      <Tabs>
        <TabList>
          <Tab>Read Books ({read.length})</Tab>
          <Tab>wishlist Books ({wishlist.length})</Tab>
        </TabList>

        <TabPanel>
          <ReadBooks></ReadBooks>
        </TabPanel>
        <TabPanel>
          <WishlistBooks></WishlistBooks>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ListedBooks;