import { api } from "../api/axios";

export async function getConversations() {
  const res = await api.get("/conversations");
  return res.data.data;
}

export async function getConversation(id: string) {
  const res = await api.get(`/conversations/${id}`);
  return res.data.data;
}
