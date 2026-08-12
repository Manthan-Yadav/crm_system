const express = require("express");
const AuthRouter = require("./routers/user.route");
const UpdateUserRouter = require("./routers/updateProfile.route");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { connect} = require('./broker/broker');
const listener = require('./broker/listener');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use(cookieParser());

connect().then(() => {
    listener();
})
app.use("/api", (req, res) => {
  res.status(200).json({ message: "API is working!" });
});
app.use("/api/auth", AuthRouter);
app.use("/api/user", UpdateUserRouter);

module.exports = app;