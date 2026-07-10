import ConversationList from "../components/conversations/ConversationList";

export default function Conversations() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Conversations</h1>

      <ConversationList />
    </div>
  );
}
