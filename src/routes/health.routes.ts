import { Router, Request, Response } from "express";

const router = Router();

// Public, so it says only what a load balancer needs. clientIp is the caller's
// own address as the server sees it: after deploying behind a proxy, open this
// from your phone and check it is YOUR IP, which proves TRUST_PROXY is right.
router.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
    clientIp: req.ip,
  });
});

export default router;
