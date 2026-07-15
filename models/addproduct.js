import db from "../config/db.js";

class Product {

  // ======================
  // ADD PRODUCT
  // ======================
  static async create(productData) {

    const {
      section_id,
      category_id,
      productName,
      productCode,
      price,
      fabric,
      size,
      description,
      image,
    } = productData;

    const [result] = await db.execute(
      `
      INSERT INTO products
      (
        section_id,
        category_id,
        productName,
        productCode,
        price,
        fabric,
        size,
        description,
        image
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        section_id,
        category_id,
        productName,
        productCode,
        price,
        fabric,
        JSON.stringify(size || []),
        description,
        JSON.stringify(image),
      ]
    );

    return result.insertId;

  }

  // ======================
  // GET ALL PRODUCTS
  // ======================
  static async findAll() {

    const [rows] = await db.execute(`
      SELECT
        p.*,
        s.sectionName,
        c.name AS categoryName
      FROM products p
      LEFT JOIN sections s
        ON p.section_id = s.id
      LEFT JOIN categories c
        ON p.category_id = c.id
      ORDER BY p.id DESC
    `);

    return rows.map((product) => ({

      ...product,

      size: product.size
        ? JSON.parse(product.size)
        : [],

      image: product.image
        ? JSON.parse(product.image)
        : {
            main: "",
            gallery: [],
          },

    }));

  }

  // ======================
  // GET PRODUCT BY ID
  // ======================
  static async findById(id) {

    const [rows] = await db.execute(
      `
      SELECT
        p.*,
        s.sectionName,
        c.name AS categoryName
      FROM products p
      LEFT JOIN sections s
        ON p.section_id = s.id
      LEFT JOIN categories c
        ON p.category_id = c.id
      WHERE p.id = ?
      `,
      [id]
    );

    if (!rows.length) return null;

    const product = rows[0];

    product.size = product.size
      ? JSON.parse(product.size)
      : [];

    product.image = product.image
      ? JSON.parse(product.image)
      : {
          main: "",
          gallery: [],
        };

    return product;

  }

  // ======================
  // UPDATE PRODUCT
  // ======================
  static async update(id, productData) {

    const {
      section_id,
      category_id,
      productName,
      productCode,
      price,
      fabric,
      size,
      description,
      image,
    } = productData;

    await db.execute(
      `
      UPDATE products
      SET
        section_id = ?,
        category_id = ?,
        productName = ?,
        productCode = ?,
        price = ?,
        fabric = ?,
        size = ?,
        description = ?,
        image = ?
      WHERE id = ?
      `,
      [
        section_id,
        category_id,
        productName,
        productCode,
        price,
        fabric,
        JSON.stringify(size || []),
        description,
        JSON.stringify(image),
        id,
      ]
    );

  }

  // ======================
  // DELETE PRODUCT
  // ======================
  static async delete(id) {

    await db.execute(
      `DELETE FROM products WHERE id = ?`,
      [id]
    );

  }

}

export default Product;