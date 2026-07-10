import { Router } from "express";
import { toolRegistry } from "../ai/agent/toolRegistry";

const router = Router();

router.get("/order/:orderNumber", async (req, res) => {
  const result = await toolRegistry.find_order.execute({
    orderNumber: req.params.orderNumber,
  });

  res.json(result);
});

export default router;
