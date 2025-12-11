import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddExpense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("A");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title || !amount || !date) {
      alert("All fields are required");
      return;
    }

    axios.post("http://localhost:3001/expenses", {
      title,
      amount: Number(amount),
      paidBy,
      date
    }).then(() => navigate("/"));
  };

  return (
    <div className="container">
      <h2>Add New Expense</h2>

      <form onSubmit={submitHandler}>
        <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
        <input type="number" placeholder="Amount" onChange={e => setAmount(e.target.value)} />
        
        <select onChange={e => setPaidBy(e.target.value)}>
          <option value="A">Person A</option>
          <option value="B">Person B</option>
        </select>

        <input type="date" onChange={e => setDate(e.target.value)} />

        <button>Add</button>
      </form>
    </div>
  );
}
