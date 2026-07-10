interface Props {
  onEscalate(): void;
  loading?: boolean;
}

export default function EscalateButton({ onEscalate, loading }: Props) {
  return (
    <button
      onClick={onEscalate}
      disabled={loading}
      className="rounded-lg bg-red-600 px-6 py-3 text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {loading ? "Escalating..." : "Escalate"}
    </button>
  );
}
