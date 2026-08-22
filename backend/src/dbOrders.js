import Order from './models/Order.js';
import { nextSequence } from './models/Counter.js';

export async function listOrders() {
  const docs = await Order.find().sort({ createdAt: -1 });
  return docs.map((d) => d.toJSON());
}

export async function listOrdersByUser(userId) {
  const docs = await Order.find({ userId }).sort({ createdAt: -1 });
  return docs.map((d) => d.toJSON());
}

export async function findOrderById(id) {
  try {
    const doc = await Order.findById(id);
    return doc ? doc.toJSON() : null;
  } catch {
    return null;
  }
}

export async function createOrder({ userId, customerName, customerEmail, items, total }) {
  const seq = await nextSequence('orderNumber');
  const doc = await Order.create({
    number: `#${16830 + seq}`,
    userId,
    customerName,
    customerEmail,
    items,
    total,
    status: 'yangi',
  });
  return doc.toJSON();
}

export async function updateOrderStatus(id, status) {
  try {
    const doc = await Order.findByIdAndUpdate(id, { status }, { new: true });
    return doc ? doc.toJSON() : null;
  } catch {
    return null;
  }
}
