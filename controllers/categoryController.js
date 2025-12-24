const Category = require("../models/Category");

exports.index = (req, res) => {
  Category.getAll((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.show = (req, res) => {
  Category.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
};

exports.store = (req, res) => {
  Category.create(req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Category created" });
  });
};

exports.update = (req, res) => {
  Category.update(req.params.id, req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Category updated" });
  });
};

exports.destroy = (req, res) => {
  Category.delete(req.params.id, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Category deleted" });
  });
};
