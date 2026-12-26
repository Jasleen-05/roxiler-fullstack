const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { sequelize } = require("./models");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/user", require("./routes/user"));
app.use("/api/owner", require("./routes/owner"));

// ✅ Root route
app.get("/", (req, res) => {
  res.send("🚀 Roxiler API is running!");
});

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  sequelize.sync().then(() => app.listen(PORT));
}
module.exports = app;
