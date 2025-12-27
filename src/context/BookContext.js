import React, { createContext, useContext, useState } from "react";

const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);

  const addBook = (book) => {
    setBooks((prev) => [...prev, book]);
  };

  const updateAvailability = (id, availability) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, availability } : b))
    );
  };

  return (
    <BookContext.Provider value={{ books, addBook, updateAvailability }}>
      {children}
    </BookContext.Provider>
  );
};

export const useBooks = () => useContext(BookContext);
