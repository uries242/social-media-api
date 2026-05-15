const express = require("express");
const app = express();
require("dotenv").config();
const { MongoClient } = require("mongodb");
const PORT = process.env.PORT || 1738; // Local Env
const uri = process.env.MONGODB_URI;