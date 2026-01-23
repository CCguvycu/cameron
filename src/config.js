const path = require("path");

const rootTokenEnv = process.env.ROOT_TOKEN;
const rootTokenConfigured =
  typeof rootTokenEnv === "string" && rootTokenEnv.trim() !== "";

const config = {
  env: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 3000,
  rootToken: rootTokenConfigured ? rootTokenEnv : "root-ward",
  rootTokenConfigured,
  dataDir: path.join(__dirname, "..", "data"),
  staticDir: path.join(__dirname, "..", "public"),
  viewsDir: path.join(__dirname, "..", "views")
};

module.exports = config;
