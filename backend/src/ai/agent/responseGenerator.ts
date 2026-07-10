export function generateResponse(toolResult: any): string {
  if (!toolResult) {
    return "I'm sorry, I couldn't find the requested information.";
  }

  if (toolResult.orderNumber) {
    return `Your order ${toolResult.orderNumber} is currently ${toolResult.status}.`;
  }

  if (toolResult.message) {
    return toolResult.message;
  }

  return "Request completed successfully.";
}
