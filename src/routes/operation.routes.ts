import { Router } from "express";
import { authorize } from "../middlewares/authorize";

const router = Router();

router.get("/usuario", authorize, (req, res) => {
  res.json({
    message: "Endpoint usuario",
    user: req.user, 
  });
});

router.get("/admin", authorize, (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Solo admin" });
  }

  res.json({ message: "Endpoint admin" });
});

export default router;