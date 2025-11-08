class Expense {
  constructor(title, amount, type) {
    this.id = Date.now();
    this.title = title;
    this.amount = parseFloat(amount);
    this.type = type;
    this.timestamp = new Date().toLocaleString('en-IN');
  }
}

class ExpenseTracker {
  constructor() {
    this.expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    this.transactionList = document.getElementById('transactionList');
    this.totalExpenseEl = document.getElementById('totalExpense');
    this.loadExpenses();
    this.updateTotal();
  }

  addExpense(title, amount, type) {
    if (!title || !amount || !type) {
      alert('Please fill all fields.');
      return;
    }
    const expense = new Expense(title, amount, type);
    this.expenses.push(expense);
    this.saveExpenses();
    this.appendExpense(expense);
    this.updateTotal();
  }

  deleteExpense(id) {
    this.expenses = this.expenses.filter(exp => exp.id !== id);
    this.saveExpenses();
    this.loadExpenses();
    this.updateTotal();
  }

  clearAll() {
    if (confirm('Delete all expenses?')) {
      this.expenses = [];
      this.saveExpenses();
      this.loadExpenses();
      this.updateTotal();
    }
  }

  saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(this.expenses));
  }

  loadExpenses() {
    this.transactionList.innerHTML = '';
    this.expenses.forEach(exp => this.appendExpense(exp));
  }

  appendExpense(exp) {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="info">
        [${exp.timestamp}] ${exp.title}:
        <strong>₹${exp.amount.toFixed(2)}</strong>
        <p>(${exp.type})</p>
        <span class="del">
        <button class="del-btn">Delete</button>
      </span>
      </span>

    `;
    li.querySelector('.del-btn').onclick = () => this.deleteExpense(exp.id);
    this.transactionList.appendChild(li);
  }

  updateTotal() {
    const total = this.expenses.reduce((sum, exp) => sum + exp.amount, 0);
    this.totalExpenseEl.textContent = `₹${total.toFixed(2)}`;
  }
}

// -- App Control --
const tracker = new ExpenseTracker();

document.getElementById('addTransaction').onclick = () => {
  const title = document.getElementById('title').value.trim();
  const amount = document.getElementById('amount').value.trim();
  const type = document.getElementById('type').value;

  tracker.addExpense(title, amount, type);

  // Clear fields after add
  document.getElementById('title').value = '';
  document.getElementById('amount').value = '';
  document.getElementById('type').selectedIndex = 0;
};

document.getElementById('clearAll').onclick = () => tracker.clearAll();
