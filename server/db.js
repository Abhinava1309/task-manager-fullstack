import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "tasks_db",
  password: "password",
  port: 5432,
});

export default pool;
