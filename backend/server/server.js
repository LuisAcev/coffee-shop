import express from "express";
import dotenv from "dotenv";
import { router } from "../routers/routers.js";
import { dbConnection } from "../DB/connection.js";
import cors from "cors";

dotenv.config();

export class Server {
  constructor() {
    if (!process.env.JWT_SECRET) {
      throw new Error("Falta JWT_SECRET en el archivo .env");
    }

    this.app = express();
    this.port = process.env.PORT;
    this.baseURL = "/bocatos";
    this.dataBaseConecction();
    this.middleware();
    this.rutes();
  }

  rutes() {
    this.app.use(this.baseURL, router);
  }

  middleware() {
    // CORS: solo el front puede consumir la API desde el navegador
    this.app.use(
      cors({
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
      }),
    );
    this.app.use(express.json());
  }
  dataBaseConecction() {
    dbConnection();
  }

  listen() {
    this.app.listen(this.port, () => console.log(`Port: ${this.port}`));
  }
}
