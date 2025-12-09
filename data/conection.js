const { MongoClient } = require("mongodb");

let db;

async function connectDB() {
  const client = new MongoClient("mongodb://localhost:27017");
  await client.connect();
  db = client.db("Mini-biblioteka");
  console.log("Połączono z bazą danych!");
}

function getDB() {
  if (!db) {
    throw new Error("Baza danych nie jest połączona!");
  }
  return db;
}

module.exports = { connectDB, getDB };
