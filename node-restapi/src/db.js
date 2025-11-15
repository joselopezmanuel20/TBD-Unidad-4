import pg from "pg";
import { config } from "dotenv";

import {
  DB_DATABASE,
  DB_HOST,
  DB_PASSWORD,
  DB_PORT,
  DB_USER,
} from "./config.js";

config(); // Carga las variables de entorno desde el archivo .env

export const pool = new pg.Pool({
  user: "postgres",
  host: "localhost",
  password: "postgres",
  database: "nodepg",
  port: "5432" 
})
