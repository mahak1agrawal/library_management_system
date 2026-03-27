import React, { useState } from "react";
import API from "../api";

function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const addBook = async () => {
    if (!title || !author) {
      alert("All fields required");
      return;
    }

    await API.post("/books", { title, author });
    alert("Book Added");
  };

  return (
    <div className="container">
      <h2>Add Book</h2>
      <input placeholder="Title" onChange={e => setTitle(e.target.value)} /><br /><br />
      <input placeholder="Author" onChange={e => setAuthor(e.target.value)} /><br /><br />
      <button onClick={addBook}>Add</button>
    </div>
  );
}

export default AddBook;