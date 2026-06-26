const express = require("express");
const mysql = require("mysql2");
// const connection = require("./utils/dbConfig")
const studentRoutes = require("./routes/studentRoutes")
const port = 4000;
const app = express();

 app.use(express.json())
app.get("/", (req, res) => {
  res.status(200).json({ message: "working fine" });
});

app.use("/students", studentRoutes)

app.listen(port, () => {
  console.log("server connected successfully");
});
