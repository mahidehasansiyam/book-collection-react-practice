import React from 'react';
import { NavLink } from 'react-router';



const ShowBooks = ({book}) => {
  return (
    <NavLink to={`/${book.bookId}`}>
      <div className="h-[400px] border p-4 w-[300px] space-y-2">
        <div className="text-center bg-amber-200">
          <img
            className="w-[150px] h-[200px] p-4 mx-auto"
            src={book.image}
            alt=""
          />
        </div>
        <div className="flex  justify-between">
          {book.tags.map((i, index) => (
            <h2 className="bg-gray-100 text-green-600 p-1 " key={index}>
              {i}
            </h2>
          ))}
        </div>
        <h2>{book.bookName}</h2>
        <h4>By : {book.author}</h4>
        <h2 className="border-b-2"></h2>
        <div className="flex  justify-between">
          <h2>{book.category}</h2>
          <h2>{book.rating}</h2>
        </div>
      </div>
    </NavLink>
  );
};

export default ShowBooks;