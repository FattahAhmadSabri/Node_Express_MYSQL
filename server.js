const express = require("express");
const mysql = require("mysql2");
const port = 4000;
const app = express();

app.get("/", (req, res) => {
  res.status(200).json({ message: "working fine" });
});

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "@SQL321",
  database: "mytestdb",
});

connection.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("connection has created");
  const creationQuery = `create table students(
  id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20),
    email VARCHAR(20))`
 connection.execute(creationQuery,(err)=>{
    if(err){
        console.log(err)
        connection.end()
        return
    }
    console.log("table created")
 })
});

app.listen(port, () => {
  console.log("server connected successfully");
});
