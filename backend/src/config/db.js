require("dotenv").config();
const { Sequelize } = require("sequelize");

module.exports = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  dialectModule: require("pg"),
  dialectOptions: { ssl: { require: true } },
  logging: false,
});
