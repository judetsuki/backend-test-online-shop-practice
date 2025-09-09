let currentOrderId = null;

const createOrderBtn = document.getElementById('createOrderBtn');
const payBtn = document.getElementById('payBtn');
const shipBtn = document.getElementById('shipBtn');
const deliverBtn = document.getElementById('deliverBtn');
const cancelBtn = document.getElementById('cancelBtn');
const orderState = document.getElementById('orderState');

async function sendRequest(url, method = 'POST', body = null) {
  const options = { method };
  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  try {
    const response = await fetch(url, options);
    const text = await response.text();
    console.log('Response status:', response.status);
    console.log('Response text:', text);
    return JSON.parse(text);
  } catch (error) {
    console.error('Fetch error:', error);
    throw error;
  }
}

function updateStateDisplay(state) {
  orderState.textContent = state;
}

createOrderBtn.addEventListener('click', async () => {
  const result = await sendRequest('http://127.0.0.1:3000/orders', 'POST', { userId: 1 });
  if (result.orderId) {
    currentOrderId = result.orderId;
    updateStateDisplay('Created');
  } else {
    alert(result.error);
  }
});

payBtn.addEventListener('click', async () => {
  if (!currentOrderId) return alert('Create an order first');
  const result = await sendRequest(`http://127.0.0.1:3000/orders/${currentOrderId}/pay`);
  if (result.message) {
    updateStateDisplay('Paid');
  } else {
    alert(result.error);
  }
});

shipBtn.addEventListener('click', async () => {
  if (!currentOrderId) return alert('Create an order first');
  const result = await sendRequest(`http://127.0.0.1:3000/orders/${currentOrderId}/ship`);
  if (result.message) {
    updateStateDisplay('Shipped');
  } else {
    alert(result.error);
  }
});

deliverBtn.addEventListener('click', async () => {
  if (!currentOrderId) return alert('Create an order first');
  const result = await sendRequest(`http://127.0.0.1:3000/orders/${currentOrderId}/deliver`);
  if (result.message) {
    updateStateDisplay('Delivered');
  } else {
    alert(result.error);
  }
});

cancelBtn.addEventListener('click', async () => {
  if (!currentOrderId) return alert('Create an order first');
  const result = await sendRequest(`http://127.0.0.1:3000/orders/${currentOrderId}/cancel`);
  if (result.message) {
    updateStateDisplay('Cancelled');
  } else {
    alert(result.error);
  }
});
