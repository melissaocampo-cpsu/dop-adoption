const db = require("../db");

exports.getDogs = callback => {
  db.query("SELECT * FROM dogs", callback);
};

exports.addDog = (dog, callback) => {
  const sql = `
    INSERT INTO dogs (name, gender, age, adopted)
    VALUES (?, ?, ?, 0)
  `;
  db.query(sql, [dog.name, dog.gender, dog.age], callback);
};

exports.adoptDog = (id, callback) => {
  db.query(
    "UPDATE dogs SET adopted = 1 WHERE id = ?",
    [id],
    callback
  );
};