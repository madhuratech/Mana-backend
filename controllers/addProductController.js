import Product from "../models/addproduct.js";
import fs from "fs";
import path from "path";

// ======================
// DELETE IMAGE HELPER
// ======================
const deleteImage = (imagePath) => {

  if (!imagePath) return;

  const filePath = path.join(
    process.cwd(),
    imagePath.replace(/^\//, "")
  );

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

};

// ======================
// ADD PRODUCT
// ======================
export const addProduct = async (req, res) => {
  try {

    const {
      productName,
      productCode,
      price,
      fabric,
      size,
      section_id,
      category_id,
      description,
    } = req.body;

    // Main Image
    const mainImage =
      req.files?.image?.[0]?.path || "";

    // Gallery Images
    const galleryImages =
      req.files?.gallery
        ? req.files.gallery.map(file => file.path)
        : [];

    // Image JSON
    const image = {
      main: mainImage,
      gallery: galleryImages,
    };

    // Convert size to array
    let sizes = [];

    if (size) {
      try {
        sizes =
          typeof size === "string"
            ? JSON.parse(size)
            : size;
      } catch {
        sizes = [];
      }
    }

    const productId = await Product.create({
      productName,
      productCode,
      price,
      fabric,
      size: sizes,
      description,
      section_id,
      category_id,
      image,
    });

    const product = await Product.findById(productId);

    res.status(201).json({
      success: true,
      data: product,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ======================
// GET ALL PRODUCTS
// ======================
export const getProducts = async (req, res) => {
  try {

    const products = await Product.findAll();

    res.json({
      success: true,
      data: products,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ======================
// GET SINGLE PRODUCT
// ======================
export const getSingleProduct = async (req, res) => {
  try {

    const product =
      await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      data: product,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ======================
// UPDATE PRODUCT
// ======================
export const updateProduct = async (req, res) => {
  try {

    const oldProduct =
      await Product.findById(req.params.id);

    if (!oldProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Existing image data
    let image = {
      main: oldProduct.image?.main || "",
      gallery: oldProduct.image?.gallery || [],
    };

    // ======================
    // UPDATE MAIN IMAGE
    // ======================
    if (req.files?.image?.length) {

      if (image.main) {
        deleteImage(image.main);
      }

      image.main = req.files.image[0].path;

    }

    // ======================
    // UPDATE GALLERY
    // ======================
    let existingGallery = [];

    if (req.body.existingGallery) {
      try {
        existingGallery =
          JSON.parse(req.body.existingGallery);
      } catch {
        existingGallery = [];
      }
    }

    // Delete removed gallery images
    (oldProduct.image?.gallery || []).forEach((img) => {
      if (!existingGallery.includes(img)) {
        deleteImage(img);
      }
    });

    // Newly uploaded gallery
    const newGallery =
      req.files?.gallery?.map(file => file.path) || [];

    image.gallery = [
      ...existingGallery,
      ...newGallery,
    ];

    // Convert size to array
    let sizes = [];

    if (req.body.size) {
      try {
        sizes =
          typeof req.body.size === "string"
            ? JSON.parse(req.body.size)
            : req.body.size;
      } catch {
        sizes = [];
      }
    }

    // ======================
    // UPDATE PRODUCT
    // ======================
    await Product.update(req.params.id, {
      productName: req.body.productName,
      productCode: req.body.productCode,
      price: req.body.price,
      fabric: req.body.fabric,
      size: sizes,
      description: req.body.description,
      section_id: req.body.section_id,
      category_id: req.body.category_id,
      image,
    });

    const updatedProduct =
      await Product.findById(req.params.id);

    res.json({
      success: true,
      data: updatedProduct,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ======================
// DELETE PRODUCT
// ======================
export const deleteProduct = async (req, res) => {
  try {

    const product =
      await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Delete main image
    if (product.image?.main) {
      deleteImage(product.image.main);
    }

    // Delete gallery images
    if (Array.isArray(product.image?.gallery)) {
      product.image.gallery.forEach((img) => {
        deleteImage(img);
      });
    }

    await Product.delete(req.params.id);

    res.json({
      success: true,
      message: "Product deleted successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};