import { api } from "../api/axios";

export async function getConversations() {
  const { data } = await api.get("/conversations");

  return data.data;
}

export async function getConversation(id: string) {
  const { data } = await api.get(`/conversations/${id}`);

  return data.data;
}
