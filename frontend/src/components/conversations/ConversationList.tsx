import { useNavigate } from "react-router-dom";
import { useConversations } from "../../hooks/useConversations";
import ConversationCard from "./ConversationCard";

export default function ConversationList() {
  const { data, isLoading } = useConversations();

  const navigate = useNavigate();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="space-y-4">
      {data?.map((conversation: any) => (
        <ConversationCard
          key={conversation.id}
          conversation={conversation}
          onClick={() => navigate(`/conversations/${conversation.id}`)}
        />
      ))}
    </div>
  );
}
