import Category from "../models/Category.js";
import db from "../config/db.js";
import fs from "fs";
import path from "path";


// ADD CATEGORY
export const addCategory = async (req, res) => {
  try {
    const { name, section_id, description } = req.body;

    // CATEGORY IMAGE
    const image = req.files?.image?.[0]?.filename
      ? `${process.env.BASE_URL}/uploads/categories/${req.files.image[0].filename}`
      : "";

    // BANNER IMAGE
    const bannerImage = req.files?.bannerImage?.[0]?.filename
      ? `${process.env.BASE_URL}/uploads/categories/${req.files.bannerImage[0].filename}`
      : "";

    const [result] = await db.query(
      `INSERT INTO categories
            (section_id, name, description, image, bannerImage)
            VALUES (?, ?, ?, ?, ?)`,
      [section_id, name, description, image, bannerImage],
    );

    const [rows] = await db.query(
      `
            SELECT
                c.*,
                s.sectionName
            FROM categories c
            LEFT JOIN sections s
                ON c.section_id = s.id
            WHERE c.id = ?
            `,
      [result.insertId],
    );

    res.status(201).json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET CATEGORIES
export const getCategories = async (req, res) => {
  try {
    const { section_id } = req.query;

    let query = `
            SELECT
                c.*,
                s.sectionName
            FROM categories c
            LEFT JOIN sections s
                ON c.section_id = s.id
        `;

    const values = [];

    if (section_id) {
      query += " WHERE c.section_id = ?";
      values.push(section_id);
    }

    query += " ORDER BY c.id ASC";

    const [rows] = await db.query(query, values);

    res.status(200).json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE CATEGORY
export const deleteCategory = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM categories WHERE id = ?", [
      req.params.id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const category = rows[0];

    // DELETE CATEGORY IMAGE
    if (category.image && category.image.includes("/uploads/categories/")) {
      const filename = category.image.split("/uploads/categories/")[1];

      const filePath = path.join(process.cwd(), "uploads", filename);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // DELETE BANNER IMAGE
    if (category.bannerImage && category.bannerImage.includes("/uploads/categories/")) {
      const filename = category.bannerImage.split("/uploads/categories/")[1];

      const filePath = path.join(process.cwd(), "uploads", filename);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await db.query("DELETE FROM categories WHERE id = ?", [req.params.id]);

    // RESEQUENCE IDS
    await db.query("SET @count = 0");

    await db.query(`
            UPDATE categories
            SET id = (@count := @count + 1)
            ORDER BY id
        `);

    await db.query("ALTER TABLE categories AUTO_INCREMENT = 1");

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE CATEGORY
export const updateCategory = async (req, res) => {
  try {
    const { name, section_id, description } = req.body;

    const [rows] = await db.query("SELECT * FROM categories WHERE id = ?", [
      req.params.id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const category = rows[0];

    let image = category.image;
    let bannerImage = category.bannerImage;

    // CATEGORY IMAGE
    if (req.files?.image?.[0]) {
      if (category.image && category.image.includes("/uploads/")) {
        const oldFile = category.image.split("/uploads/")[1];

        const oldPath = path.join(process.cwd(), "uploads", oldFile);

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      image = `${process.env.BASE_URL}/uploads/categories/${req.files.image[0].filename}`;
    }

    // BANNER IMAGE
    if (req.files?.bannerImage?.[0]) {
      if (category.bannerImage && category.bannerImage.includes("/uploads/")) {
        const oldFile = category.bannerImage.split("/uploads/")[1];

        const oldPath = path.join(process.cwd(), "uploads", oldFile);

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      bannerImage = `${process.env.BASE_URL}/uploads/categories/${req.files.bannerImage[0].filename}`;
    }

    await db.query(
      `UPDATE categories
            SET
                name = ?,
                section_id = ?,
                description = ?,
                image = ?,
                bannerImage = ?
            WHERE id = ?`,
      [name, section_id, description, image, bannerImage, req.params.id],
    );

    const [updatedRows] = await db.query(
      `
            SELECT
                c.*,
                s.sectionName
            FROM categories c
            LEFT JOIN sections s
                ON c.section_id = s.id
            WHERE c.id = ?
            `,
      [req.params.id],
    );

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: updatedRows[0],
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE CATEGORY
export const getSingleCategory = async (req, res) => {
  try {
    const [rows] = await db.query(
      `
            SELECT
                c.*,
                s.sectionName
            FROM categories c
            LEFT JOIN sections s
                ON c.section_id = s.id
            WHERE c.id = ?
            `,
      [req.params.id],
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
