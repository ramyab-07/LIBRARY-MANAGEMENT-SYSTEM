import { Link, useParams } from "react-router-dom";
import { useBooks } from "../context/BookContext";

const BookDetails = () => {
  const { id } = useParams();
  const { books } = useBooks();

  const book = books.find((b) => b.id.toString() === id);
  if (!book) return null;

  return (
    <div>
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      <p>Availability: {book.availability}</p>

      <Link to={`/update/${book.id}`}>Update Availability</Link>
    </div>
  );
};

export default BookDetails;
