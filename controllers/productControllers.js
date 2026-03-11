import Product from '../models/products.model.js';
import mongoose from "mongoose";


export const getProducts =  async (req, res) => {
  try {
    const products = await product.get({})
    res.status(200).send({success:true, data:products})
  } catch (error) {
    console.error("Error fetching this product")
    res.status(500).json({success:false, message:"Server Error"})
  }
};


export const createProducts = async (req, res) => {
  const Product = req.body
  if(!productSchema.name || !productSchema.price || !productSchema.image)
    return res.status(400).json({success:false, message: "Please provide All informations"})
const newProduct = new Product(Product);
try {
  await newProduct.save();
  res.status(201).json({success:true, data:newProduct});
} catch (error) {
  console.error("Error in creating product", error.message)
  res.status(500).json({success:false, message:"Server Error"})
}
};

export const updateProducts = async (req,res) => {
    const {id} = req.params;

    const product = req.body;

    if(!mongoose.type.objectId.isValid(id)) {
      return res.status(404).jdon({success:true, message:"Invalid Product id"});
    }

    try {
      const upDatedProduct = await Product.findByIdAndUpdate(id, product, {new:true});
      res.status(200).json({success:true, data:upDatedProduct});
    } catch (error) {
      console.error("Error deleting this product", error);
      res.status(500).json({success:false, message:"Server Error"});
    }
  };


 export const deleteProducts = async (req,res) => {
    const {id} = req.params;

     if(!mongoose.type.objectId.isValid(id)) {
     return res.status(404).jdon({success:true, message:"Invalid Product id"});
     };

    try {
      await product.findByIdAndDelete(id);
      res.status(200).json({success:true, message: "Product has been deleted successfully"})
    } catch (error) {
      console.error("Error deleting this product", error);
      res.status(500).json({success:false, message:"Server Error"})
    }
  };

