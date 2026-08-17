const ProductModel = require("../../DB/models/product.models")

 const createProduct = async (req, res) => {
    const { name, price, category } = req.body; 
    const productDB = new ProductModel() 
  const product = await productDB.createProduct(name, price, category )
    if (!product) {
     return res.status(400).json('fail to create user try again later')
  }
    return  res.status(201).json(product)
}
 const getProductById= async (req, res) => {
    const id = req.params.id; 
    const productDB = new ProductModel() 
  const product = await productDB.getProductById(id)
    if (!product) {
     return res.status(404).json('Not found')
  }
    return  res.status(201).json(product)
}


const updateProduct = async (req, res) => {
    const id = Number(req.params.id);
  
    const { name, price, category } = req.body;
  
    const productDB = new ProductModel();
  
    const product = await productDB.updateProduct(
      id,
      name,
      price,
      category
    );
  
    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
  
    return res.status(200).json(product);
  };
  
  
  const deleteProduct = async (req, res) => {
    const id = Number(req.params.id);
  
    const productDB = new ProductModel();
  
    const product = await productDB.deleteProduct(id);
  
    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
  
    return res.status(200).json(product);
  };
  

module.exports = {
    createProduct,
    getProductById, 
    updateProduct,
    deleteProduct

}