const express = require("express");
const { getPool } = require("./db/pool");

const app = express();
app.use(express.json());


app.get("/time", async (req, res) => {
  try {
    const pool = await getPool();
    if (!pool) return res.status(500).json({ message: "DB connection failed" });

    const result = await pool.request().query("SELECT GETDATE() AS ServerTime");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


app.get("/books", async (req, res) => {
  try {
    const pool = await getPool();
    if (!pool) return res.status(500).json({ message: "DB connection failed" });

    const result = await pool
      .request()
      .query("SELECT BookName, Price FROM Book");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/api/health", async (req, res) => {
  try {
    const pool = await getPool();
    if (!pool)
      return res.status(500).json({ db: "fail", serverTime: new Date() });

    await pool.request().query("SELECT 1");
    res.json({ db: "ok", serverTime: new Date() });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ db: "fail", error: err.message, serverTime: new Date() });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
