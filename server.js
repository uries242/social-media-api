const express = require("express");
const app = express();
require("dotenv").config();
const { MongoClient } = require("mongodb");
const PORT = process.env.PORT || 1738; // Local Env
const uri = process.env.MONGODB_URI;

// --------------------------------------------------- MDW ---------------------------------------------------
const client = new MongoClient(uri);

// --------------------------------------------------- ROUTES ---------------------------------------------------
app.get("/", (req, res) => {
    async function mongoDbConnection() {
    try {
        await client.connect();
      res
        .status(200)
        .json({ message: "Successfully connected to the database!" });
    } catch (error) {
      res
      .status(500)
      .json({ message: "Failed to connect to the database" });
    } finally {
      await client.close();
    }
  }

  mongoDbConnection();
});

// --------------------------------------------------- PORTS ---------------------------------------------------
app.listen(PORT, () => {
  console.log(`Listening on Port: ${PORT}`);
});
