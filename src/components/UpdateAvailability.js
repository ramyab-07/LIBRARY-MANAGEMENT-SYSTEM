import { useState } from "react";
import { useParams, useHistory } from "react-router-dom";
import { useBooks } from "../context/BookContext";

const UpdateAvailability = () => {
  const { id } = useParams();
  const history = useHistory();
  const { books, updateAvailability } = useBooks();

  const book = books.find((b) => b.id.toString() === id);

  const [status, setStatus] = useState(
    book ? book.availability : "Available"
  );

  if (!book) return null;

  const handleUpdate = () => {
    updateAvailability(book.id, status);
    history.push(`/book/${book.id}`);
  };

  return (
    <div>
      <h3>{book.title}</h3>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Available">Available</option>
        <option value="Checked Out">Checked Out</option>
      </select>

      <button onClick={handleUpdate}>Update Availability</button>
      <button onClick={() => history.push(`/book/${book.id}`)}>
        Back to Book
      </button>
    </div>
  );
};

export default UpdateAvailability;
