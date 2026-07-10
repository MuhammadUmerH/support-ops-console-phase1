export interface CreateMessageDto {
  conversationId: string;
  sender: "CUSTOMER" | "AI" | "HUMAN";
  content: string;
}
