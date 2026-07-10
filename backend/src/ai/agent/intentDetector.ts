export interface IntentResult {
  tool: string | null;
  params: Record<string, any>;
}

export function detectIntent(message: string): IntentResult {
  const lower = message.toLowerCase();

  // Find order by order number (e.g. ORD-1001)
  const orderMatch = message.match(/ORD-\d+/i);

  if (lower.includes("where") && orderMatch) {
    return {
      tool: "find_order",
      params: {
        orderNumber: orderMatch[0].toUpperCase(),
      },
    };
  }

  if (lower.includes("refund")) {
    return {
      tool: "request_refund",
      params: {
        reason: "Customer requested a refund",
      },
    };
  }

  if (lower.includes("cancel")) {
    return {
      tool: "cancel_order",
      params: {},
    };
  }

  return {
    tool: null,
    params: {},
  };
}
