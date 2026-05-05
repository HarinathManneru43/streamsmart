const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const fs = require('fs');
const path = require('path');

async function setupDb() {
  try {
    const dbPath = path.join(__dirname, '../database.sqlite');
    
    // Remove old DB file if it exists to start fresh
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }

    const db = await open({
      filename: dbPath,
      driver: sqlite3.Database
    });

    console.log('Connected to SQLite database.');

    const schemaPath = path.resolve(__dirname, '../../db/schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');

    console.log('Executing schema...');
    // exec runs multiple statements
    await db.exec(schemaSql);

    console.log('Database and tables created successfully with sample data!');
    process.exit(0);
  } catch (error) {
    console.error('Error setting up database:', error);
    process.exit(1);
  }
}

setupDb();
