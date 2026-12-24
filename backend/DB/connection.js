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

export const dbConnection = async () => {
  try {
    await sql.connect(dbConfig);
    console.log( "SQL Server- Connected");
  } catch (err) {
    console.error("Connection ERROR: ", err);
  }
};

export { sql };
