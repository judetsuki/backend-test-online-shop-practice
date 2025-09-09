import express from 'express';
import cors from 'cors';
import {User, Order, CreatedState, PaidState, ShippedState, DeliveredState, CancelledState } from '../classes.js'


const app = express();
app.use(express.json());
app.use(cors());

let users = [new User(1, 'Jane Doe', 200)];
let orders = [];

// sdelat zakaz
app.post('/orders', (req, res) => {
  const { userId } = req.body;
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  const orderId = orders.length + 1;
  const newOrder = new Order(orderId, userId);
  orders.push(newOrder);
  res.status(201).json({ message: 'Order created', orderId });
});


//zaplatit
app.post('/orders/:id/pay', (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  const user = users.find(u => u.id === order.userId);
  if (user.balance < order.price) {
    return res.status(400).json({ error: 'Insufficient balance' });
  }
  user.balance -= order.price;
  order.pay();
  res.json({ message: 'Order paid successfully' });
});

//otpravit'
app.post('/orders/:id/ship', (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  order.ship();
  res.json({ message: 'Order shipped successfully' });
});

//dostavit
app.post('/orders/:id/deliver', (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  order.deliver();
  res.json({ message: 'Order delivered successfully' });
});

//otmena
app.post('/orders/:id/cancel', (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  order.cancel();
  res.json({ message: 'Order cancelled successfully' });
});

//posmotret istoriy
app.get('/orders/:id/history', (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json({ history: order.history });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
