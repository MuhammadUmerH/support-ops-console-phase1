import type { Conversation } from "../../types/conversation";

interface Props {
  conversation: Conversation;
  onClick: () => void;
}

export default function ConversationCard({ conversation, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50"
    >
      <h3 className="font-semibold">{conversation.customer.name}</h3>

      <p className="text-sm text-gray-500">{conversation.customer.email}</p>

      <span className="text-xs">{conversation.status}</span>
    </div>
  );
}
