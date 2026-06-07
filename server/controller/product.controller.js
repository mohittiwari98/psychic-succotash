import Product from "../models/Product.js";
import Vendor from "../models/Vendor.js";

/* ===============================
   CREATE PRODUCT
============================== */
export const createProduct = async (req, res) => {
  try {
    const { vendor, name, category, price, offerPrice, description, image, stock } = req.body;
    
    const product = await Product.create({
      vendor,
      name,
      category,
      price,
      offerPrice: offerPrice || price,
      description,
      image: image || [],
      stock: stock || 0,
      inStock: stock > 0
    });

    // Update vendor's totalProducts count
    if (vendor) {
      await Vendor.findByIdAndUpdate(vendor, {
        $inc: { totalProducts: 1 }
      });
    }

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   GET VENDOR PRODUCTS
============================== */
export const getVendorProducts = async (req, res) => {
  try {
    const products = await Product.find({ vendor: req.params.vendorId })
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   UPDATE PRODUCT
============================== */
export const updateProduct = async (req, res) => {
  try {
    const { name, category, price, offerPrice, description, image, stock } = req.body;
    
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { 
        name, 
        category, 
        price, 
        offerPrice: offerPrice || price, 
        description, 
        image, 
        stock,
        inStock: stock > 0
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Product updated",
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   DELETE PRODUCT
============================== */
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    // Update vendor's totalProducts count
    if (product.vendor) {
      await Vendor.findByIdAndUpdate(product.vendor, {
        $inc: { totalProducts: -1 }
      });
    }

    await Product.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      message: "Product deleted"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   TOGGLE STOCK
============================== */
export const toggleStock = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    product.inStock = !product.inStock;
    await product.save();

    res.status(200).json({
      success: true,
      message: "Stock status updated",
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   GET ALL PRODUCTS (for customers)
============================== */
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ inStock: true })
      .populate("vendor", "name")
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
