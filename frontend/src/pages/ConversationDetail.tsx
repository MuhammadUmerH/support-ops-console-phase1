import { useParams } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import CustomerCard from "../components/conversation-detail/CustomerCard";
import OrderCard from "../components/conversation-detail/OrderCard";
import MessageList from "../components/conversation-detail/MessageList";
import ReplyBox from "../components/conversation-detail/ReplyBox";
import EscalateButton from "../components/conversation-detail/EscalateButton";

import { useConversation } from "../hooks/useConversations";
import { useCreateMessage } from "../hooks/useMessages";
import { useAI } from "../hooks/useAI";
import { useCreateEscalation } from "../hooks/useEscalations";

export default function ConversationDetail() {
  const { id } = useParams();

  const { data, isLoading } = useConversation(id!);

  const mutation = useCreateMessage();

  const aiMutation = useAI();

  const escalationMutation = useCreateEscalation();

  function handleEscalate() {
    escalationMutation.mutate(
      {
        conversationId: id!,
        reason: "Escalated by support agent",
      },
      {
        onSuccess: () => {
          alert("Escalation created successfully.");
        },

        onError: (error: any) => {
          alert(
            error?.response?.data?.message ??
              "Conversation has already been escalated.",
          );
        },
      },
    );
  }

  async function handleSend(content: string) {
    try {
      // 1. Save the human message
      await mutation.mutateAsync({
        conversationId: id!,
        sender: "HUMAN",
        content,
      });

      // 2. Ask the AI
      const ai = await aiMutation.mutateAsync({
        conversationId: id!,
        message: content,
      });

      // 3. Save the AI reply
      await mutation.mutateAsync({
        conversationId: id!,
        sender: "AI",
        content: ai.reply,
      });
    } catch (error) {
      console.error(error);
    }
  }

  if (isLoading) {
    return (
      <AppLayout>
        <div className="text-lg">Loading conversation...</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <h1 className="mb-6 text-3xl font-bold">Conversation Detail</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <CustomerCard customer={data?.customer} />

        <OrderCard order={data?.order} />
      </div>

      <div className="mt-6">
        <MessageList messages={data?.messages} />
      </div>

      <div className="mt-6">
        <ReplyBox onSend={handleSend} loading={aiMutation.isPending} />
      </div>

      <div className="mt-6">
        <EscalateButton
          onEscalate={handleEscalate}
          loading={escalationMutation.isPending}
        />
      </div>
    </AppLayout>
  );
}
