import React, { useState } from "react";
import API from "../api";

function IssueBook() {
  const [issueDate, setIssueDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const handleIssueDate = (date) => {
    setIssueDate(date);

    // auto return date = +15 days
    let d = new Date(date);
    d.setDate(d.getDate() + 15);

    setReturnDate(d.toISOString().split("T")[0]);
  };

  const issue = async () => {
    const bookId = localStorage.getItem("bookId");

    if (!bookId) {
      alert("Please select a book first");
      return;
    }

    if (!issueDate) {
      alert("Issue date required");
      return;
    }

    let today = new Date().toISOString().split("T")[0];

    if (issueDate < today) {
      alert("Issue date cannot be in past");
      return;
    }

    try {
      const res = await API.post("/transactions/issue", {
  bookId,
  issueDate,
  returnDate
});

    localStorage.setItem("transactionId", res.data._id);

alert("Book Issued Successfully");
      localStorage.removeItem("bookId");
    } catch (err) {
      alert("Error issuing book");
    }
  };

  return (
    <div className="container">
      <h2>Issue Book</h2>

      <label>Issue Date:</label><br />
      <input
        type="date"
        onChange={(e) => handleIssueDate(e.target.value)}
      />

      <label>Return Date (Auto):</label><br />
      <input type="date" value={returnDate} readOnly /><br /><br />

      <button onClick={issue}>Issue Book</button>
    </div>
  );
}

export default IssueBook;