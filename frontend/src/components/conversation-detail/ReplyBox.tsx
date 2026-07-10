import { useState } from "react";

interface Props {
  onSend(message: string): void;

  loading?: boolean;
}

export default function ReplyBox({ onSend, loading }: Props) {
  const [message, setMessage] = useState("");

  function handleSend() {
    if (!message.trim()) return;

    onSend(message);

    setMessage("");
  }

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Reply</h2>

      <textarea
        rows={5}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full rounded-lg border p-3"
        placeholder="Type your reply..."
      />

      <button
        onClick={handleSend}
        disabled={loading}
        className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white"
      >
        {loading ? "Sending..." : "Send Reply"}
      </button>
    </div>
  );
}
