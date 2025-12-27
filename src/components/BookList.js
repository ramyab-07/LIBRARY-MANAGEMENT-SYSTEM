import { Link } from "react-router-dom";
import { useBooks } from "../context/BookContext";


const BookList = () => {
  const { books } = useBooks();


  return (
    <div>
      {/* EXACT text required by Jest */}
      <h2>Book List</h2>

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/book/${book.id}`}>{book.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookList;
