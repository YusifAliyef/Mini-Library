const { getPool, sql } = require("../db/pool");

const getAll = async (req, res, next) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query("SELECT * FROM Books");
    res.json(result.recordset);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query("SELECT * FROM Books WHERE Id=@id");

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json({ message: "Invalid input" });
  }

  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input("title", sql.NVarChar, title)
      .input("author", sql.NVarChar, author)
      .input("year", sql.Int, year)
      .query(
        "INSERT INTO Books (Title, Author, Year) OUTPUT INSERTED.* VALUES (@title, @author, @year)"
      );

    res.status(201).json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  const { title, author, year } = req.body;

  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .input("title", sql.NVarChar, title)
      .input("author", sql.NVarChar, author)
      .input("year", sql.Int, year)
      .query(
        "UPDATE Books SET Title=@title, Author=@author, Year=@year OUTPUT INSERTED.* WHERE Id=@id"
      );

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query("DELETE FROM Books WHERE Id=@id");

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
const sql = require("mssql/msnodesqlv8");

const config = {
  connectionString:
    "Driver={SQL Server};Server=.;Database=MiniLibrary;Trusted_Connection=Yes;",
};

async function connectDB() {
  try {
    let pool = await sql.connect(config);
    console.log("MSSQL-ə uğurla qoşuldu");

    const result = await pool.request().query("SELECT GETDATE() AS ServerTime");
    console.log("Server vaxtı:", result.recordset);
  } catch (err) {
    console.error("Xəta:", err);
  }
}

connectDB();
