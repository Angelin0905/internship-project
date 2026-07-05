const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

const databaseFile = path.resolve(__dirname, 'data.db');
let db;

async function initializeDatabase() {
  db = await open({
    filename: databaseFile,
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.exec(`
    CREATE TRIGGER IF NOT EXISTS update_items_updated_at
    AFTER UPDATE ON items
    FOR EACH ROW
    BEGIN
      UPDATE items SET updated_at = CURRENT_TIMESTAMP WHERE id = OLD.id;
    END;
  `);
}

async function getAllItems() {
  return db.all('SELECT id, title, description, created_at, updated_at FROM items ORDER BY created_at DESC');
}

async function getItemById(id) {
  return db.get('SELECT id, title, description, created_at, updated_at FROM items WHERE id = ?', id);
}

async function createItem({ title, description }) {
  const result = await db.run(
    'INSERT INTO items (title, description) VALUES (?, ?)',
    title,
    description
  );
  return getItemById(result.lastID);
}

async function updateItem(id, { title, description }) {
  const result = await db.run(
    'UPDATE items SET title = ?, description = ? WHERE id = ?',
    title,
    description,
    id
  );
  if (result.changes === 0) {
    return null;
  }
  return getItemById(id);
}

async function deleteItem(id) {
  const result = await db.run('DELETE FROM items WHERE id = ?', id);
  return result.changes > 0;
}

module.exports = {
  initializeDatabase,
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};
