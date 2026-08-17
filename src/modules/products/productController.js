const { Router } = require('express')
const { createProduct, getProductById, updateProduct, deleteProduct } = require('./productService')
const router = Router()

router.post('/', createProduct)
router.get('/:id', getProductById)

router.put("/:id", updateProduct);

router.delete("/:id", deleteProduct);

module.exports = router