import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "mysqldb",
  user: process.env.DB_USER || "empuser",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "empdb",
  ssl: { rejectUnauthorized: false },
  allowPublicKeyRetrieval: true,
  waitForConnections: true,
  connectionLimit: 5,
});

// Create the table when the server starts. Retry until MySQL is ready.
for (let i = 0; i < 30; i++) {
  try {
    await pool.query(
      "CREATE TABLE IF NOT EXISTS records (" +
        "id INT AUTO_INCREMENT PRIMARY KEY, " +
        "name VARCHAR(100) NOT NULL, " +
        "position VARCHAR(100) NOT NULL, " +
        "level VARCHAR(20) NOT NULL)"
    );
    console.log("Connected to MySQL. Table records is ready.");
    break;
  } catch (err) {
    console.log("Waiting for MySQL...", err.code);
    await new Promise((r) => setTimeout(r, 2000));
  }
}

export default pool;
