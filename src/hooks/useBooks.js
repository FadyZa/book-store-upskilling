import { useEffect, useState } from "react";
import { fetchAllBooks } from "../apis/enpoints/bookApi";
import useApi from "./useApi";

export default function useBooks() {
  const [books, setBooks] = useState([]);
  const shouldFetch = !books || books.length === 0;

  const { data, loading, error } = useApi(fetchAllBooks, {
    autoFetch: shouldFetch,
  });

  useEffect(() => {
    const assingBooks = () => {
      if (shouldFetch && data) {
        setBooks(data);
      }
    };
    assingBooks();
  }, [data, shouldFetch]);

  return {
    books,
    error,
    loading,
  };
}
