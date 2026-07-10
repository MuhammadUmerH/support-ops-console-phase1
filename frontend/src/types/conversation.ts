export interface Customer {
  id: string;
  name: string;
  email: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: string;
}

export interface Message {
  id: string;
  sender: "CUSTOMER" | "AI" | "HUMAN";
  content: string;
  createdAt: string;
}

export interface Conversation {
  id: string;

  status: string;

  customer: Customer;

  order?: Order;

  messages: Message[];
}
