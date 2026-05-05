const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

let dbPromise;

async function getDb() {
  if (!dbPromise) {
    dbPromise = open({
      filename: path.join(__dirname, '../../database.sqlite'),
      driver: sqlite3.Database
    });
  }
  return dbPromise;
}

// Wrapper to make it compatible with mysql2 syntax used in controllers
const pool = {
  query: async (sql, params = []) => {
    const db = await getDb();
    const isSelect = sql.trim().toUpperCase().startsWith('SELECT');
    
    // Convert ? to ? in sqlite, it's the same!
    try {
      if (isSelect) {
        const rows = await db.all(sql, params);
        return [rows, []];
      } else {
        const result = await db.run(sql, params);
        // mysql2 returns { insertId, affectedRows }
        return [{ insertId: result.lastID, affectedRows: result.changes }, []];
      }
    } catch (err) {
      console.error('Database query error:', err, 'SQL:', sql, 'Params:', params);
      throw err;
    }
  }
};

module.exports = pool;
