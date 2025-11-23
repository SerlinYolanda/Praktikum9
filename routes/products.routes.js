const express = require('express');
const router = express.Router();
const productController = require('../controllers/products.controller');
const { authBearer } = require('../middlewares/auth.middleware');

router.get('/', productController.getAll);
router.get('/:id', productController.getById);

router.post('/', authBearer, productController.create);
router.put('/:id', authBearer, productController.update);
router.delete('/:id', authBearer, productController.delete);

module.exports = router;
