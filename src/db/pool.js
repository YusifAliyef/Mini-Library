const sql = require("mssql/msnodesqlv8");

const config = {
  connectionString:
    "Driver={SQL Server};Server=.;Database=BookSystemDb;Trusted_Connection=Yes;",
};

let pool;

async function getPool() {
  if (!pool) {
    try {
      pool = await sql.connect(config);
      console.log(" MSSQL-ə uğurla qoşuldu (Windows Auth)");
    } catch (err) {
      console.error(" MSSQL Connection Error:", err);
    }
  }
  return pool;
}

module.exports = { getPool, sql };
