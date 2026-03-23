import { Router, Request, Response } from "express";

const router = Router();

// Example: Product routes placeholder
router.get("/products", (_req: Request, res: Response) => {
  res.json({
    data: [],
    message: "Products endpoint ready",
  });
});

export default router;
