import { api } from "./axios";

export async function getPendingEscalations() {
  const response = await api.get("/escalations/pending");

  return response.data.data;
}

export async function getEscalations() {
  const response = await api.get("/escalations");

  return response.data.data;
}

export async function getEscalation(id: string) {
  const response = await api.get(`/escalations/${id}`);

  return response.data.data;
}

export async function createEscalation(data: {
  conversationId: string;
  reason: string;
}) {
  const response = await api.post("/escalations", data);

  return response.data.data;
}

export async function approveEscalation(id: string) {
  const response = await api.post(`/escalations/${id}/approve`);

  return response.data.data;
}

export async function rejectEscalation(id: string) {
  const response = await api.post(`/escalations/${id}/reject`);

  return response.data.data;
}
