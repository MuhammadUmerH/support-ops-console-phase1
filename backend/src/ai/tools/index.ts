import { GetOrderTool } from "./getOrder.tool";
import { GetCustomerTool } from "./getCustomer.tool";
import { ShipmentStatusTool } from "./shipmentStatus.tool";
import { RefundEligibilityTool } from "./refundEligibility.tool";
import { EscalateTool } from "./escalate.tool";

export const toolRegistry = [
  new GetOrderTool(),
  new GetCustomerTool(),
  new ShipmentStatusTool(),
  new RefundEligibilityTool(),
  new EscalateTool(),
];
