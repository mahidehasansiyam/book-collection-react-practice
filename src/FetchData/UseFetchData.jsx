import React, { useEffect, useState } from 'react';

const UseFetchData = () => {

  const [data , setData] = useState([]);
  const [loading , setLoading] = useState(true);

  useEffect(() => {
    const fetchData =async () => {
      const fetching = await fetch('/booksData.json') 
      const res = await fetching.json();

      setData(res);
      setLoading(false);
    }
    fetchData();
  }, []);

  return { data, loading };
};
export default UseFetchData;

// Data fetching with custom Hook
// receive data with -->> const { data, loading } = UseFetchData();