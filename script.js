
// Get HTML Elements
const transactionForm = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const totalIncome = document.getElementById("totalIncome");
const totalExpenses = document.getElementById("totalExpenses");
const balance = document.getElementById("balance");

const transactionList = document.getElementById("transactionList");
const emptyMessage = document.getElementById("emptyMessage");
const formMessage = document.getElementById("formMessage");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Set today's date
dateInput.value = new Date().toISOString().split("T")[0];

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Display Transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    let income = 0;
    let expenses = 0;

    transactions.forEach((transaction, index) => {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }

        const li = document.createElement("li");
        li.className = transaction.type;

        const details = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = transaction.description;

        const info = document.createElement("small");
        info.textContent =
            transaction.category + " | " + transaction.date;

        details.appendChild(title);
        details.appendChild(document.createElement("br"));
        details.appendChild(info);

        const amount = document.createElement("span");
        amount.className = "amount";

        amount.textContent =
            (transaction.type === "income" ? "+ ₹" : "- ₹") +
            transaction.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.width = "auto";
        deleteButton.style.padding = "8px 12px";
        deleteButton.style.background = "#e74c5b";

        deleteButton.addEventListener("click", function () {
            deleteTransaction(index);
        });

        li.appendChild(details);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);
    });

    // Update Summary
    totalIncome.textContent = "₹" + income.toFixed(2);
    totalExpenses.textContent = "₹" + expenses.toFixed(2);
    balance.textContent = "₹" + (income - expenses).toFixed(2);

    // Empty Message
    emptyMessage.style.display =
        transactions.length === 0 ? "block" : "none";
}

// Add Transaction
transactionForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    if (
        !description ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !type ||
        !category ||
        !date
    ) {
        formMessage.textContent = "Please enter valid details!";
        return;
    }

    const transaction = {
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date
    };

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();

    transactionForm.reset();
    dateInput.value = new Date().toISOString().split("T")[0];

    formMessage.textContent = "";
});

// Delete Transaction
function deleteTransaction(index) {

    transactions.splice(index, 1);

    saveTransactions();
    displayTransactions();
}

// Initial Display
displayTransactions();
