const Product = require("../models/Product");

exports.index = (req, res) => {
  Product.getAll((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.show = (req, res) => {
  Product.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
};

exports.store = (req, res) => {
  Product.create(req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Product created" });
  });
};

exports.update = (req, res) => {
  Product.update(req.params.id, req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Product updated" });
  });
};

exports.destroy = (req, res) => {
  Product.delete(req.params.id, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Product deleted" });
  });
};
