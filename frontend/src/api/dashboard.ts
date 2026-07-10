import { api } from "./axios";

export async function getDashboardStats() {
  const [orders, customers, conversations, escalations] = await Promise.all([
    api.get("/orders"),
    api.get("/customers"),
    api.get("/conversations"),
    api.get("/escalations/pending"),
  ]);

  return {
    orders: orders.data.data.length,
    customers: customers.data.data.length,
    conversations: conversations.data.data.length,
    escalations: escalations.data.data.length,
  };
}
