const Path = require('path')
const fs = require('fs/promises')
const filePath = Path.resolve(__dirname, '../../data/data.json')
console.log(filePath);

class ProductModel {
    constructor(id, name, price, category) {
      this.id = id;
      this.name = name;
      this.price = price;
      this.category = category;
    }

    async getData() {
        let data = await fs.readFile(filePath , 'utf-8')  
        return JSON.parse(data)  
    }

    async createProduct(name, price, category){
        let products = await this.getData(filePath)
        const newProduct = {
            id: products.length + 1,
            name,
            price,
            category
        };
        products.push(newProduct)

        await fs.writeFile(filePath, JSON.stringify(products, null, 2))
        return newProduct
}
    async getProductById(id){
       console.log(id);
       
        let data = await this.getData(filePath)
        console.log(data);
        
        const Product = data.find((product) => product.id === +id)
       
        return Product
    }
    
    async updateProduct(id, name, price, category) {
        const products = await this.getData();
    
        const index = products.findIndex(product => product.id === id);
    
        if (index === -1) {
          return null;
        }
    
        products[index] = {
          id,
          name,
          price,
          category
        };
    
        await fs.writeFile(
          filePath,
          JSON.stringify(products, null, 2)
        );
    
        return products[index];
      }
    
      async deleteProduct(id) {
        const products = await this.getData();
    
        const index = products.findIndex(product => product.id === id);
    
        if (index === -1) {
          return null;
        }
    
        const deletedProduct = products.splice(index, 1)[0];
    
        await fs.writeFile(
          filePath,
          JSON.stringify(products, null, 2)
        );
    
        return deletedProduct;
      }

}
  
module.exports = ProductModel