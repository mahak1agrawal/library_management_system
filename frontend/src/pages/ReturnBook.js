import React, { useState, useEffect } from "react";
import API from "../api";

function ReturnBook() {
  const [id, setId] = useState("");
  const [fine, setFine] = useState(null);
  useEffect(() => {
  const savedId = localStorage.getItem("transactionId");
  if (savedId) {
    setId(savedId);
   }
   }, []);

  const returnBook = async () => {
    const res = await API.put(`/transactions/return/${id}`);
    setFine(res.data.fine);
  };

  return (
    <div className="container">
      <h2>Return Book</h2>

      <input
       value={id}
       placeholder="Enter Transaction ID"
       onChange={(e) => setId(e.target.value)}
      />

      <button onClick={returnBook}>Check Fine</button>

      {fine !== null && (
        <>
          <h3>Fine: ₹{fine}</h3>

          {fine > 0 ? (
            <button onClick={() => alert("Fine Paid & Book Returned")}>
              Pay Fine
            </button>
          ) : (
            <button onClick={() => alert("Book Returned Successfully")}>
              Confirm Return
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default ReturnBook;