import { User, Order, CreatedState, PaidState, ShippedState, DeliveredState, CancelledState } from './classes.js';

let order = new Order();
const createOrderBtn = document.getElementById('createOrderBtn')
const payBtn = document.getElementById('payBtn');
const shipBtn = document.getElementById('shipBtn');
const deliverBtn = document.getElementById('deliverBtn');
const cancelBtn = document.getElementById('cancelBtn');
const orderState = document.getElementById('orderState');

function updateStateDisplay() {
    const stateName = order.state.constructor.name.replace('State', '');
    orderState.textContent = stateName;
}

payBtn.addEventListener('click', () => {
    order.pay();
    updateStateDisplay();
});

shipBtn.addEventListener('click', () => {
    order.ship();
    updateStateDisplay();
});


deliverBtn.addEventListener('click', () => {
    order.deliver();
    updateStateDisplay();
});

cancelBtn.addEventListener('click', () => {
    order.cancel();
    updateStateDisplay();
});

createOrderBtn.addEventListener('click', () => {
    order = new Order();
    updateStateDisplay();
});

updateStateDisplay();
