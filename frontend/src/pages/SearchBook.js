import React, { useState } from "react";
import API from "../api";

function SearchBook() {
  const [books, setBooks] = useState([]);
  const [selected, setSelected] = useState("");

  const search = async () => {
    const res = await API.get("/books");
    setBooks(res.data);
  };

  const handleSelect = () => {
    if (!selected) {
      alert("Please select a book");
      return;
    }

    localStorage.setItem("bookId", selected);
    alert("Book selected successfully");
  };

  return (
    <div className="container">
      <h2>Search Book</h2>

      <button onClick={search}>Load Books</button>

      <ul>
        {books.map(b => (
          <li key={b._id}>
            <input
              type="radio"
              name="book"
              value={b._id}
              onChange={(e) => setSelected(e.target.value)}
            />
            {b.title} - {b.author}
          </li>
        ))}
      </ul>

      <br />

      <button onClick={handleSelect}>Select Book</button>
    </div>
  );
}

export default SearchBook;