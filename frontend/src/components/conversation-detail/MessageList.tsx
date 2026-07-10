interface Message {
  id: string;
  sender: string;
  content: string;
  createdAt?: string;
}

interface Props {
  messages?: Message[];
}

export default function MessageList({ messages = [] }: Props) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold">Conversation</h2>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <p className="text-gray-500">No messages yet.</p>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`max-w-xl rounded-lg p-4 ${
                message.sender === "CUSTOMER"
                  ? "bg-blue-100"
                  : message.sender === "AI"
                    ? "bg-gray-100"
                    : "bg-green-100"
              }`}
            >
              <p className="mb-2 text-sm font-semibold">{message.sender}</p>

              <p>{message.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
