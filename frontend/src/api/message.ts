import { api } from "./axios";

export async function createMessage(data: {
  conversationId: string;
  sender: "CUSTOMER" | "HUMAN" | "AI";
  content: string;
}) {
  const response = await api.post("/messages", data);

  return response.data.data;
}
