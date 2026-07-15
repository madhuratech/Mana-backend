import db from "../config/db.js";

class Category {
    // CREATE
    static async create(data) {
        const [result] = await db.query(
            `INSERT INTO categories
            (section_id, name, description, image, bannerImage, products)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                data.section_id,
                data.name,
                data.description,
                data.image,
                data.bannerImage,
                data.products || 0,
            ]
        );

        return result.insertId;
    }

    // GET ALL
    static async findAll(section_id = null) {
        let query = `
            SELECT
                c.*,
                s.sectionName
            FROM categories c
            LEFT JOIN sections s
                ON c.section_id = s.id
        `;

        const params = [];

        if (section_id) {
            query += " WHERE c.section_id = ?";
            params.push(section_id);
        }

        query += " ORDER BY c.id ASC";

        const [rows] = await db.query(query, params);

        return rows;
    }

    // GET SINGLE
    static async findById(id) {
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
            [id]
        );

        return rows[0];
    }

    // UPDATE
    static async update(id, data) {
        const [result] = await db.query(
            `
            UPDATE categories
            SET
                section_id = ?,
                name = ?,
                description = ?,
                image = ?,
                bannerImage = ?,
                products = ?
            WHERE id = ?
            `,
            [
                data.section_id,
                data.name,
                data.description,
                data.image,
                data.bannerImage,
                data.products || 0,
                id,
            ]
        );

        return result;
    }

    // DELETE
    static async delete(id) {
        const [result] = await db.query(
            "DELETE FROM categories WHERE id = ?",
            [id]
        );

        return result;
    }

    // RESEQUENCE IDS
    static async resequenceIds() {
        await db.query("SET @count = 0");

        await db.query(`
            UPDATE categories
            SET id = (@count := @count + 1)
            ORDER BY id
        `);

        await db.query(
            "ALTER TABLE categories AUTO_INCREMENT = 1"
        );
    }
}

export default Category;