import db from "../config/db.js";

const Media = {
  // ADD MEDIA
  create: async (data) => {
    const { title, file, type, link } = data;

    const [result] = await db.query(
      `INSERT INTO media (title, file, type, link)
       VALUES (?, ?, ?, ?)`,
      [title, file, type, link]
    );

    return result.insertId;
  },

  // GET ALL MEDIA
  getAll: async () => {
    const [rows] = await db.query(
      `SELECT *
       FROM media
       ORDER BY createdAt DESC`
    );

    return rows;
  },

  // GET MEDIA BY ID
  getById: async (id) => {
    const [rows] = await db.query(
      `SELECT *
       FROM media
       WHERE id = ?`,
      [id]
    );

    return rows[0];
  },

  // GET TOTAL COUNT
  count: async () => {
    const [rows] = await db.query(
      `SELECT COUNT(*) AS total
       FROM media`
    );

    return rows[0].total;
  },

  // UPDATE MEDIA
  update: async (id, data) => {
    const { title, file, type, link } = data;

    await db.query(
      `UPDATE media
       SET
         title = ?,
         file = ?,
         type = ?,
         link = ?
       WHERE id = ?`,
      [title, file, type, link, id]
    );
  },

  // DELETE MEDIA
  delete: async (id) => {
    await db.query(
      `DELETE FROM media
       WHERE id = ?`,
      [id]
    );
  },
};

export default Media;