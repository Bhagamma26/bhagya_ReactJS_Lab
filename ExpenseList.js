import axios from "axios";
import { useEffect, useState } from "react";
import Summary from "./Summary";

export default function ExpenseList() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/expenses")
      .then(res => setExpenses(res.data));
  }, []);

  return (
    <div className="container">
      <h2>Expense List</h2>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Amount</th>
            <th>Paid By</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map(exp => (
            <tr key={exp.id}>
              <td>{exp.title}</td>
              <td>₹{exp.amount}</td>
              <td>{exp.paidBy}</td>
              <td>{exp.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Summary expenses={expenses} />
    </div>
  );
}
