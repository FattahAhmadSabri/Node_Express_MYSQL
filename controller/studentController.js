const connection = require("../utils/dbConfig");
const addStudent = (req, res) => {
  const { name, email } = req.body;
  const insertQuery = `INSERT INTO students (email,name) VALUE (?,?)`;
  connection.execute(insertQuery, [name, email], (err) => {
    if (err) {
      console.log(err);
      res.status(500).json({ message: err.message });
      connection.end();
    }
    res.status(201).json({ message: true, data: insertQuery });
    console.log("data added");
  });
};

const updateEntry = (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  const updateQuery = `UPDATE students SET name = ?, email = ? WHERE id = ?`;
  connection.execute(updateQuery, [name, email, id], (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json({ message: err.message });
      return;
    }
    if (result.affectedRows === 0) {
      res.status(200).send("not found");
      return;
    }
    res
      .status(200)
      .json({ success: true, message: `${name} has been updated` });
  });
};

const deletedata =(req,res)=>{
    const {id}= req.params
    const deleteQuery = `DELETE FROM students WHERE id = ?`
    connection.execute(deleteQuery,[id],(err,result)=>{
        if(err){
            console.log(err)
            res.status(500).json({ message: err.message });
      return;
        }
         if(result.affectedRows === 0) {
      res.status(500).send("not found");
      return;
    }
    res.status(200).json({success : true, message: `data deleted`})
    })
}

module.exports = { addStudent, updateEntry,deletedata };
