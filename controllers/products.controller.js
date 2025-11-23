const Product = require('../models/products.model');

exports.getAll = (req, res) => {
  Product.getAll((err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
};

exports.getById = (req, res) => {
  Product.getById(req.params.id, (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
};

exports.create = (req, res) => {
  const data = req.body;
  Product.create(data, (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
};

exports.update = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  Product.update(id, data, (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
};

exports.delete = (req, res) => {
  Product.delete(req.params.id, (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
};
