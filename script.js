document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("expense-form");
  const expenseList = document.getElementById("expense-list");
  const totalDisplay = document.getElementById("total");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("title").value;
      const amount = parseFloat(document.getElementById("amount").value);
      const category = document.getElementById("category").value;

      const expense = { title, amount, category };
      const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
      expenses.push(expense);
      localStorage.setItem("expenses", JSON.stringify(expenses));
      form.reset();
      alert("Expense Added Successfully!");
    });
  }

  if (expenseList) {
    const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
    let total = 0;
    expenseList.innerHTML = "";

    const icons = {
      "Food": "🍔",
      "Travel": "🚗",
      "Shopping": "🛍️",
      "Bills": "💡",
      "Other": "🧾"
    };

    if (expenses.length === 0) {
      expenseList.innerHTML = `<p class="empty-msg">No expenses added yet ✨</p>`;
    } else {
      expenses.forEach((exp, index) => {
        total += exp.amount;

        const div = document.createElement("div");
        div.classList.add("expense-card");
        div.innerHTML = `
          <div class="left">
            <span class="icon">${icons[exp.category] || "💰"}</span>
            <div class="details">
              <h4>${exp.title}</h4>
              <p>${exp.category}</p>
            </div>
          </div>
          <div class="right">
            <span class="amount">₹${exp.amount}</span>
            <button class="delete-btn" data-index="${index}">✖</button>
          </div>
        `;
        expenseList.appendChild(div);
      });
    }

    totalDisplay.innerHTML = `Total Spent: <span>₹${total}</span>`;

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const index = e.target.getAttribute("data-index");
        expenses.splice(index, 1);
        localStorage.setItem("expenses", JSON.stringify(expenses));
        location.reload();
      });
    });
  }
});
