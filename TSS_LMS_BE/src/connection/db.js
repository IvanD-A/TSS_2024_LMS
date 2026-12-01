import "dotenv/config";
import { createPool } from "mysql2/promise";

const connection = createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  user: process.env.DB_USER || "tss_lms",
  database: process.env.DB_NAME || "tss_lms",
  port: Number(process.env.DB_PORT || 3307),
  password: process.env.DB_PASSWORD || "",
  allowPublicKeyRetrieval:
    process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === "true",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default connection;
