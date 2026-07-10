import { useParams } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import {
  useEscalation,
  useApproveEscalation,
  useRejectEscalation,
} from "../hooks/useEscalations";

export default function EscalationDetail() {
  const { id } = useParams();

  const { data, isLoading } = useEscalation(id!);

  const approveMutation = useApproveEscalation();

  const rejectMutation = useRejectEscalation();

  function handleApprove() {
    approveMutation.mutate(id!);
  }

  function handleReject() {
    rejectMutation.mutate(id!);
  }

  if (isLoading) {
    return (
      <AppLayout>
        <div>Loading...</div>
      </AppLayout>
    );
  }

  if (!data) {
    return (
      <AppLayout>
        <div>Escalation not found.</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <h1 className="mb-8 text-3xl font-bold">Escalation Review</h1>

      <div className="space-y-6">
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-semibold">Status</h2>

          <p className="mt-2">{data.status}</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-semibold">Reason</h2>

          <p className="mt-2">{data.reason}</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-semibold">Customer</h2>

          <p>{data.conversation.customer.name}</p>

          <p>{data.conversation.customer.email}</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-semibold">Order</h2>

          <p>Order #: {data.conversation.order.orderNumber}</p>

          <p>Status: {data.conversation.order.status}</p>

          <p>Total: ${data.conversation.order.total}</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">Conversation</h2>

          <div className="space-y-3">
            {data.conversation.messages.map((message: any) => (
              <div key={message.id} className="rounded border p-3">
                <p className="font-semibold">{message.sender}</p>

                <p>{message.content}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">Reviews</h2>

          {data.reviews.length === 0 ? (
            <p>No reviews yet.</p>
          ) : (
            data.reviews.map((review: any) => (
              <div key={review.id} className="mb-3 rounded border p-3">
                <p>
                  <strong>Reviewer:</strong> {review.reviewer.name}
                </p>

                <p>
                  <strong>Decision:</strong> {review.decision}
                </p>

                <p>
                  <strong>Comment:</strong> {review.comment}
                </p>
              </div>
            ))
          )}
        </div>
        <div className="flex gap-4">
          <button
            onClick={handleApprove}
            disabled={approveMutation.isPending || data.status !== "PENDING"}
            className="rounded bg-green-600 px-6 py-3 text-white disabled:opacity-50"
          >
            Approve
          </button>

          <button
            onClick={handleReject}
            disabled={rejectMutation.isPending || data.status !== "PENDING"}
            className="rounded bg-red-600 px-6 py-3 text-white disabled:opacity-50"
          >
            Reject
          </button>
        </div>
      </div>
    </AppLayout>
  );
}
