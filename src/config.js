const path = require("path");

const config = {
  env: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 3000,
  rootToken: process.env.ROOT_TOKEN || "root-ward",
  dataDir: path.join(__dirname, "..", "data"),
  staticDir: path.join(__dirname, "..", "public"),
  viewsDir: path.join(__dirname, "..", "views")
};

module.exports = config;
