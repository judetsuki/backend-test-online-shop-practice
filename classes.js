class User {
  constructor(id, name, balance) {
    this.id = id;
    this.name = name;
    this.balance = balance;
  }
}

class Order {
  constructor(id, userId, state, history, price) {
    this.id = id;
    this.userId = userId;
    this.state = new CreatedState();
    this.history = history || [];
    this.price = 100;
  }
  setState(s) {
    this.state = s;
  }
  logAction(action) {
    const state = this.state.constructor.name.replace('State', '');
    const timestamp = new Date().toISOString().slice(0,16).replace('T',' ');
    const entry = { state: state, action: action, timestamp: timestamp };
    this.history.push(entry);
    console.log(entry);
  }
  pay() {
    this.state.pay(this);
  }

  ship() {
    this.state.ship(this);
  }

  deliver() {
    this.state.deliver(this);
  }
  cancel() {
    this.state.cancel(this);
  }
}

class CreatedState {
  pay(order) {
    console.log("Заказ оплачен");
    order.setState(new PaidState());
    order.logAction("pay");
  }
  ship(order) {
    console.log("Нельзя отправить. Заказ еще не оплачен");
    order.logAction("ship");
  }
  deliver(order) {
    console.log("Нельзя доставить. Заказ еще не оплачен");
    order.logAction("deliver");
  }
  cancel(order) {
    console.log("заказ Отменен");
    order.setState(new CancelledState());
    order.logAction("cancel");
  }
}

class PaidState {
  pay(order) {
    console.log("Заказ уже оплачен");
    order.logAction("pay");
  }

  ship(order) {
    console.log("заказ отправлен");
    order.setState(new ShippedState());
    order.logAction("ship");
  }
  deliver(order) {
    console.log("Нельзя доставить. Заказ еще не отправлен");
    order.logAction("deliver");
  }
  cancel(order) {
    console.log("заказ Отменен");
    order.setState(new CancelledState());
    order.logAction("cancel");
  }
}

class ShippedState {
  pay(order) {
    console.log("Заказ уже оплачен");
    order.logAction("pay");
  }
  ship(order) {
    console.log("Уже отправлен");
    order.logAction("ship");
  }
  deliver(order) {
    console.log("заказ доставлен");
    order.setState(new DeliveredState());
    order.logAction("deliver");
  }
  cancel(order){
    console.log("заказ нельзя отменить");
    order.logAction("cancel");
  }
}

class DeliveredState {
  pay(order) {
    console.log("Заказ уже оплачен");
    order.logAction("pay");
  }
  ship(order) {
    console.log("Уже отправлен");
    order.logAction("ship");
  }
  deliver(order) {
    console.log("заказ уже доставлен");
    order.logAction("deliver");
  }
  cancel(order){
    console.log("заказ нельзя отменить");
    order.logAction("cancel");
  }
}

class CancelledState {
  pay(order) {
    console.log("Заказ отменен");
    order.logAction("pay");
  }
  ship(order) {
    console.log("Заказ отменен");
    order.logAction("ship");
  }
  deliver(order) {
    console.log("Заказ отменен");
    order.logAction("deliver");
  }
  cancel(order) {
    console.log("Заказ уже отменен");
    order.logAction("cancel");
  }
}

export { User, Order, CreatedState, PaidState, ShippedState, DeliveredState, CancelledState };
