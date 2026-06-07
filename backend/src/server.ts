import dotenv from "dotenv";
import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import bodyParser from "body-parser";
import morgan from "morgan";
import { fromNodeHeaders, toNodeHandler } from "better-auth/node";
import { createServer } from "http";
import { serve } from "inngest/express";

import { auth } from "./lib/auth";
import categoryRouter from "./routes/category";
import activitiesLogRouter from "./routes/activities-log";
import menuItemRouter from "./routes/menu";
import tableRouter from "./routes/table";
import reservationRouter from "./routes/reservation";
import { edgestoreHandler } from "./lib/edgestore";
import orderRouter from "./routes/order";
import { getIO, initSocket } from "./lib/socket";
import { inngest } from "./inngest";
import {
  aiMenuFeedbackAnalyzer,
  aiMenuItemGenerator,
} from "./inngest/function";
import dashboardRouter from "./routes/dashboard";

dotenv.config();
const app: Application = express();
const PORT = process.env.PORT || 5000;
// Create HTTP Server
const httpServer = createServer(app);

//  Initialize Socket.IO globally 👈
initSocket(httpServer);

// Make 'io' accessible in Express req.app.get("io") for backwards compatibility
app.set("io", getIO());

// Middleware => security, parsing, etc.
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);

// better-auth
app.all("/api/auth/*splat", toNodeHandler(auth));

// parsing
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.json());

// logging
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Routes
// set the get and post routes for the edgestore router
app.get("/edgestore/*splat", edgestoreHandler);
app.post("/edgestore/*splat", edgestoreHandler);

app.use("/api/dashboard", dashboardRouter);
app.use("/api/category", categoryRouter);
app.use("/api/activities-log", activitiesLogRouter);
app.use("/api/menu", menuItemRouter);
app.use("/api/tables", tableRouter);
app.use("/api/reservations", reservationRouter);
app.use("/api/orders", orderRouter);
app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions: [aiMenuFeedbackAnalyzer, aiMenuItemGenerator],
  }),
);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from the backend!");
});

// test better-auth route
app.get("/api/me", async (req, res) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
  res.status(200).json({ session });
});

// global error handler
app.use((err: any, req: Request, res: Response, next: any) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.status(500).json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

// Start the server
httpServer.listen(PORT, () => {
  console.log(`⚡Server is running on http://localhost:${PORT}`);
});
