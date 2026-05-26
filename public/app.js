const API = 'http://localhost:3000';

async function loadTransactions() {
  const res = await fetch(`${API}/transactions`);
  const transactions = await res.json();
  renderTransactions(transactions);
}

function renderTransactions(transactions) {
  const list = document.getElementById('transaction-list');
  list.innerHTML = '';

  let totalIncome = 0;
  let totalExpenses = 0;

  transactions.forEach(t => {
    if (t.type === 'income') {
      totalIncome += t.amount;
    } else {
      totalExpenses += t.amount;
    }

    const item = document.createElement('li');
    item.className = 'transaction-item';
    item.innerHTML = `
      <div class="transaction-left">
        <div class="dot ${t.type}"></div>
        <div>
          <p class="transaction-name">${t.description}</p>
          <p class="transaction-category">${t.category}</p>
        </div>
      </div>
      <div class="transaction-right">
        <p class="transaction-amount ${t.type}">
          ${t.type === 'income' ? '+' : '-'}₹${t.amount}
        </p>
        <button class="delete-btn" onclick="deleteTransaction(${t.id})">×</button>
      </div>
    `;

    list.appendChild(item);
  });

  document.getElementById('total-income').textContent = `₹${totalIncome}`;
  document.getElementById('total-expenses').textContent = `₹${totalExpenses}`;
  document.getElementById('balance').textContent = `₹${totalIncome - totalExpenses}`;
}

async function addTransaction() {
  const description = document.getElementById('description').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const type = document.getElementById('type').value;
  const category = document.getElementById('category').value;

  if (!description || isNaN(amount) || amount <= 0) {
    alert('Please fill in a description and a valid amount.');
    return;
  }

  await fetch(`${API}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ description, amount, type, category })
  });

  document.getElementById('description').value = '';
  document.getElementById('amount').value = '';

  loadTransactions();
}

async function deleteTransaction(id) {
  await fetch(`${API}/transactions/${id}`, {
    method: 'DELETE'
  });
  loadTransactions();
}

document.getElementById('add-btn').addEventListener('click', addTransaction);

loadTransactions();