const express = require("express");
const { sequelize } = require("./models");

const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");
const commentRoutes = require("./routes/comment.routes");

const app = express();
app.use(express.json());

app.use("/", userRoutes);
app.use("/", postRoutes);
app.use("/", commentRoutes);

const PORT = 3000;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  } catch (err) {
    console.error("DB connection error:", err);
  }
})();