import db from "../config/db.js";

export const getSections = async () => {
  const [rows] = await db.query("SELECT * FROM sections ORDER BY position ASC");
  return rows;
};

export const createSection = async (sectionName, image) => {
  const [rows] = await db.query(`
    SELECT COALESCE(MAX(position), -1) AS maxPosition
    FROM sections
  `);

  const nextPosition = rows[0].maxPosition + 1;

  const [result] = await db.query(
    `INSERT INTO sections (sectionName, image, position)
     VALUES (?, ?, ?)`,
    [sectionName, image, nextPosition]
  );

  return result.insertId;
};
 
export const reorderSection = async (id, position) => {
  await db.query(
    `UPDATE sections
     SET position = ?
     WHERE id = ?`,
    [position, id],
  );
};

export const getSectionById = async (id) => {
  const [rows] = await db.query("SELECT * FROM sections WHERE id = ?", [id]);

  return rows[0];
};

export const updateSection = async (id, sectionName, image) => {
  if (image) {
    await db.query(
      `UPDATE sections
       SET sectionName = ?, image = ?
       WHERE id = ?`,
      [sectionName, image, id],
    );
  } else {
    await db.query(
      `UPDATE sections
       SET sectionName = ?
       WHERE id = ?`,
      [sectionName, id],
    );
  }

  return getSectionById(id);
};

export const deleteSection = async (id) => {
  await db.query("DELETE FROM sections WHERE id = ?", [id]);
};
