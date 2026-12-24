import express from "express";
import dotenv from "dotenv";
import { router } from "../routers/routers.js";
import { dbConnection } from "../DB/connection.js";
import cors from "cors";


dotenv.config();

export class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT;
    this.baseURL = "/bocatos";
    this.dataBaseConecction();
    // this.middleware();
    this.rutes();
  }

  rutes() {
    this.app.use(this.baseURL,router);
  }

  //   }
  //   middleware() {

  //     this.app.use((req, res, next) => {
  //       res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  //       res.setHeader("Cross-Origin-Embedder-Policy", "require-corp"); // Solo si es necesario
  //       next();
  //     });
  //     //CORS para proteger las rutas

  //     // this.app.use(cors({
  //     //   origin: 'http://localhost:3000',
  //     //   credentials: true
  //     // }));
  //     this.app.use(cors());
  //     this.app.use(express.json());
  //   }
    dataBaseConecction() {
      dbConnection();
    }


  listen() {
    this.app.listen(this.port, () => console.log(`Port: ${this.port}`));
  }
}
