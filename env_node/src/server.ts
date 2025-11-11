// src/app.ts
import express, { Application, Request, Response } from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { db } from "./config/database";
import UserRouter from "./router/UserRouter";

class App {
  public app: Application;

  constructor() {
    this.app = express();
    this.plugins();
    this.databaseConnect();
    this.routes();
  }

  protected plugins(): void {
    const corsOptions = {
      origin: "http://localhost:8081", 
      methods: ["GET", "POST"],
      allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
      credentials: true,
    };
    this.app.use(cors(corsOptions));
    this.app.use(bodyParser.json({ limit: "50mb" }));
    this.app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));
  }

  protected async databaseConnect(): Promise<void> {
    try {
      await db.execute("SELECT 1");
      console.log("✅ Connected to PostgreSQL with Drizzle ORM");
    } catch (err) {
      console.error("❎ Database connection failed:", err);
    }
  }

  protected routes(): void {
    this.app.route("/").get((req: Request, res: Response) => {
      res.send("🌿 Welcome to Node.js with Drizzle ORM!");
    });
    this.app.use("/api/user", UserRouter);
  }
}

const app = new App().app;
const PORT = process.env.PORT || 1919;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
