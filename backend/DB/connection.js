import sql from "mssql";
import dotenv from "dotenv";

dotenv.config();

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

// Pool de conexiones
let pool;

export const dbConnection = async () => {
  try {
    pool = await sql.connect(dbConfig);
    console.log("SQL Server - Conectado");
  } catch (err) {
    console.error("Error de conexión:", err);
    throw err;
  }
};

export const getPool = () => pool;

export { sql };