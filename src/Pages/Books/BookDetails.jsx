import React, { useContext } from 'react';
import { useParams } from 'react-router';
import UseFetchData from '../../FetchData/UseFetchData';
import { ContextApiData } from '../../ContextApi/ContextApi';

const BookDetails = () => {
  const { id } = useParams()
  const { data, loading } = UseFetchData();
  const { read, setRead, wishlist, setWishlist } = useContext(ContextApiData);
  
  if (loading) {
    return;
  }
  // console.log(id);
  const expectedBook = data.find(i => i.bookId == id);

  // console.log(expectedBook);
  const handleread = () => {
    setRead([...read,expectedBook])
  }

   const handlewishlist = () => {
     setWishlist([...wishlist, expectedBook]);
   };

  // console.log(read);
  // console.log(wishlist);
    

  return (
    <div className="flex items-center justify-center gap-1 p-10">
      <div className=" flex-1 bg-rose-100 p-5 flex justify-center items-center ">
        <img className="w-[400px]" src={expectedBook.image} alt="" />
      </div>
      <div className=" flex-1 p-5">
        <h2>{expectedBook.bookName}</h2>
        <h2>By : {expectedBook.author}</h2>
        <h2>{expectedBook.category}</h2>
        <p>
          <span className="font-bold">Review :</span> {expectedBook.review}
        </p>
        <div className="flex  justify-start gap-10">
          {expectedBook.tags.map((i, index) => (
            <h2 className="bg-gray-100 text-green-600 p-1 " key={index}>
              {i}
            </h2>
          ))}
        </div>
        <h2 className="border-b"></h2>
        <h2>Number Of Pages : {expectedBook.totalPages}</h2>
        <h2>Publisher : {expectedBook.publisher}</h2>
        <h2>Year Of Publishing : {expectedBook.yearOfPublishing}</h2>
        <h2>Ration : {expectedBook.rating}</h2>

        <div className="flex gap-10 ">
          <button onClick={handleread} className="btn bg-amber-200">
            Read
          </button>
          <button onClick={handlewishlist} className="btn bg-amber-700">
            Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;

