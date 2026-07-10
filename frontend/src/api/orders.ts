import { api } from "./axios";

export async function getOrders() {
  const response = await api.get("/orders");

  return response.data.data;
}
