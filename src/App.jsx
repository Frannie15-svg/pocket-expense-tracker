import { useState, useEffect} from "react";
import "./App.css";

//Format money in Nigerian Naira
function formatMoney(amount) {
return new Intl.NumberFormat("en-NG", {
style: "currency",
currency: "NGN",
maximumFractionDigits: 2,
}).format(amount);
}
//Balance component
function Balance({ transactions }) {
const balance = transaction.reduce((total,transaction) => {
if(transaction.type === "income") {
  return total + transaction.amount;
}

return total - transaction.amount;
}, 0);

return (
<div className="balance-card">
<h2>Your Balance</h2>
<h1>{formatMoney(balance)}</h1>
</div>
);
}


//Form component
function ExpenseForm({ onAddTransaction }) {
const [description, setDescription] = useState("");
const [amount, setAmount] = useState("");
const [type, setType] = useState("expense");

function handleSubmit(event) {
event.preventDefault();

if(!description.trim() || Number(amount) <= 0) {
alert("Please enter a description and a valid amount");
return;
}

const newTransaction = {
id: crypto.randomUUID(),
description: description.trim(),
amount: Number(amount),
type: type,
date: new Date().tolSOString(),
};

onAddTransaction(newTransaction);

setDescription("");
setAmount("");
setType("expense");
}

return(
<form className="expense-form" onSubmit={handleSubmit}>
<h2>Add a Transaction</h2>

<div className="form-group">
<label>Description</label>
<input type="text" 
placeholder="e.g. Food"
value={description}
onChange={(event) =>
setDescription(event.target.value)}
/>

</div>

<div className="form-group">
<label>Amount (₦)</label>
<input 
type="number"
placeholder="e.g. 1500"
min="0.01"
step="0.01"
value={amount}
onChange={(event) => 
setAmount(event.target.value)}
/>

</div>

<div className="form-group">
<label>Transaction Type</label>

<select
value={type}
onChange={(event) =>
setType(event.target.value)}
>

<option value="expense">Expense</option>
<option value="income">Income</option>
</select>
</div>

<button type="submit">Add Transaction</button>
</form>

);
}


/*Transaction list component*/
function TransactionList({transactions, OnDeleteTransaction}) {
return (
<div className="transaction-section">
<h2>Recent Transactions</h2>

{transactions.length === 0 ? (
<p className="empty-message">
  No transactions yet. Add your first transaction!
</p>

) : (
<div className="transaction-list">
{transactions.map((transaction)  =>  (
<div className="transaction-item" key={transaction.id}>

<div className="transaction-info">

<span className={`transaction-icon $ {transaction.type}`}>
{transaction.type === "income" ? "+" : "-"}
</span>

<div>
<h3>{transaction.description}</h3>
<small>
{new Date(transaction.date).toLocaleDateString()}
</small>
</div>

</div>

<div className="transaction-actions">
<span className={transaction.type}>
{transaction.type === "income" ? "+" : "-"}
{formatMoney(transaction.amount)}
</span>

<button
className="delete-button"
onClick={() =>
OnDeleteTransaction(transaction.id)}
aria-label={`Delete $ {transaction.description}`}
>
  Delete
</button>

</div>

</div>
))}

</div>

)}

</div>
);
}

/*Main App Component*/
function App () {
const [transactions, setTransactions] = useState(() =>
{
const savedTransactions =
localStorage.getItem("transactions");

return savedTransactions 
? JSON.parse(savedTransactions)
: [];

});

//Save transactions whenever they change
useEffect(() => {
localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);
},[transactions]);

//ADD a transaction
function addTransaction(newTransaction) {
setTransactions((previousTransactions) => [
newTransaction,
...previousTransactions
]);
}

//Delete a transaction
function deleteTransaction(id) {
setTransactions((previousTransactions) => 
previousTransactions.filter(
(transaction) => transaction.id !== id
)
);

}

return (
<main className="app-container">
<header className="app-header">
<h1>Pocket Expense Tracker</h1>
<p>Manage your money, one transaction at a time</p>
</header>

<Balance transactions={transactions} />

<ExpenseForm onAddTransaction={addTransaction} />

<TransactionList
transactions={transactions}
onDeleteTransaction={deleteTransaction}
/>

</main>
);

}

export default App;










