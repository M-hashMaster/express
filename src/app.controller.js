const productController = require('./modules/products/productController')
const bootStrap = () => {
    const express = require('express')
    const PORT = 3000
    const app = express()
    
    app.use(express.json())

    app.use('/products', productController)
    return app.listen(PORT, () => { console.log(`Server is running on port : ${PORT}`) })
}

module.exports = bootStrap