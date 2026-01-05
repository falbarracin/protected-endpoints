import express from "express";

import authRoutes from "./auth/auth.routes";
import mathRoutes from "./routes/operation.routes";

const app = express();

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/api", mathRoutes);

export default app;