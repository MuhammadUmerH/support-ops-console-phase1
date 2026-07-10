import { OrderTool } from "../tools/order.tool";
import { CustomerTool } from "../tools/customer.tool";
import { RefundTool } from "../tools/refund.tool";
import { CancelTool } from "../tools/cancel.tool";
import { EscalationTool } from "../tools/escalation.tool";

export const toolRegistry = {
  find_order: new OrderTool(),

  find_customer: new CustomerTool(),

  request_refund: new RefundTool(),

  cancel_order: new CancelTool(),

  create_escalation: new EscalationTool(),
};
