const db = require('./db.config');

const Product = {};

Product.getAll = (result) => {
  db.query("SELECT * FROM products", (err, res) => {
    if (err) return result(err, null);
    result(null, res);
  });
};

Product.getById = (id, result) => {
  db.query("SELECT * FROM products WHERE id = ?", id, (err, res) => {
    if (err) return result(err, null);
    result(null, res[0]);
  });
};

Product.create = (data, result) => {
  db.query("INSERT INTO products SET ?", data, (err, res) => {
    if (err) return result(err, null);
    result(null, res);
  });
};

Product.update = (id, data, result) => {
  db.query(
    "UPDATE products SET nama=?, deskripsi=?, harga=?, foto=? WHERE id=?",
    [data.nama, data.deskripsi, data.harga, data.foto, id],
    (err, res) => {
      if (err) return result(err, null);
      result(null, res);
    }
  );
};

Product.delete = (id, result) => {
  db.query("DELETE FROM products WHERE id = ?", id, (err, res) => {
    if (err) return result(err, null);
    result(null, res);
  });
};

module.exports = Product;
