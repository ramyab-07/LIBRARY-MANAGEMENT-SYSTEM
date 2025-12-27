import { useState } from "react";
import { useHistory } from "react-router-dom";
import { useBooks } from "../context/BookContext";

const AddBook = () => {
  const { addBook } = useBooks();
  const history = useHistory();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = () => {
    addBook({
      id: Date.now(),
      title,
      author,
      availability: "Available",
    });
    history.push("/");
  };

  return (
    <div>
      <input
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default AddBook;
