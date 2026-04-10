import React from 'react';
import UseFetchData from '../../FetchData/UseFetchData';
import ShowBooks from './ShowBooks';


const Books = () => {

  const { data, loading } = UseFetchData();
  //  console.log(data,loading);
  return (
    <div>
      <div className="text-center font-bold text-2xl mb-5">Books</div>

      <div className='grid grid-cols-3 justify-items-center-center items-center gap-5 container mx-auto m-10'>
        {data.map(book => (
          <ShowBooks key={book.bookId} book={book}></ShowBooks>
        ))}
      </div>
    </div>
  );
};

export default Books;