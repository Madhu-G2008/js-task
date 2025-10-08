let income = Number(prompt("Enter your monthly income:"));

let rent = Number(prompt("Enter your rent expense:"));
let groceries = Number(prompt("Enter your groceries expense:"));
let transport = Number(prompt("Enter your transport expense:"));

let totalExpenses = rent + groceries + transport;
let remaining = income - totalExpenses;
let percentageSpent = (totalExpenses / income) * 100;
let message = "";
if (totalExpenses > income) {
    message = "You are overspending!";
} else {
    message = "You are within budget.";
}
alert(
    "Total Expenses: " + totalExpenses +
    "\nRemaining Balance: " + remaining +
    "\nPercentage Spent: " + percentageSpent.toFixed(2) + "%" +
    "\nMessage: " + message
);
