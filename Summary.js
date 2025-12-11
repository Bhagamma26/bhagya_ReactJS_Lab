export default function Summary({ expenses }) {
    let total = 0, aSpent = 0, bSpent = 0;
  
    expenses.forEach(e => {
      total += e.amount;
      if (e.paidBy === "A") aSpent += e.amount;
      else bSpent += e.amount;
    });
  
    const settleAmount = Math.abs(aSpent - bSpent) / 2;
    let message = "All settled";
  
    if (aSpent > bSpent)
      message = `Person B pays ₹${settleAmount} to Person A`;
    else if (bSpent > aSpent)
      message = `Person A pays ₹${settleAmount} to Person B`;
  
    return (
      <div className="summary">
        <h3>Summary</h3>
        <p>Total Spent: ₹{total}</p>
        <p>Person A Spent: ₹{aSpent}</p>
        <p>Person B Spent: ₹{bSpent}</p>
        <strong>{message}</strong>
      </div>
    );
  }
  