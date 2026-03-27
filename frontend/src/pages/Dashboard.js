import React from "react";

function Dashboard() {
  const role = localStorage.getItem("role");

  return (
    <div>
      {/* ✅ NAVBAR */}
      <div className="nav">
        {role === "admin" && <a href="/add-book">Add Book</a>}
        <a href="/search">Search</a>
        <a href="/issue">Issue</a>
        <a href="/return">Return</a>
      </div>

      {/* ✅ CONTENT */}
    <div className="container">
  <h2>📚 Dashboard</h2>

  {role === "admin" && (
    <>
      <h3>Maintenance</h3>
      <p>Add and manage books</p>
    </>
  )}

  <h3>Transactions</h3>
  <p>Search, Issue and Return books</p>
</div>
    </div>
  );
}

export default Dashboard;