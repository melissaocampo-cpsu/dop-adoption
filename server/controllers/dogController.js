const Dog = require("../models/dogModel");

exports.getDogs = (req, res) => {
  Dog.getDogs((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.addDog = (req, res) => {
  Dog.addDog(req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
};

exports.adoptDog = (req, res) => {
  Dog.adoptDog(req.params.id, err => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
};