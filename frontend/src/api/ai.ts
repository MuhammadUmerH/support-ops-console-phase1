import { api } from "./axios";

export async function chatWithAI(data: {
  conversationId: string;
  message: string;
}) {
  const response = await api.post("/ai/chat", data);

  return response.data.data;
}
