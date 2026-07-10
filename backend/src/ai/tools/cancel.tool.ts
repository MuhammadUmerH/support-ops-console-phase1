import { Tool } from "../types/tool";

export class CancelTool implements Tool {
  name = "cancel_order";

  description = "Cancel an existing order";

  async execute(_: unknown) {
    return {
      success: true,
      message: "Cancellation workflow coming soon",
    };
  }
}
