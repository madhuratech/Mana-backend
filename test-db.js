import db from "./config/db.js";

async function testConnection() {
  try {
    const [rows] = await db.query("SELECT NOW() AS currentTime");

    console.log("✅ MySQL Connected Successfully");
    console.log(rows);
  } catch (err) {
    console.error("❌ Connection Failed");
    console.error(err);
  }
}

testConnection();