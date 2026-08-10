import sqlite3 from 'sqlite3';

const db = new sqlite3.Database(
    'backend/inventory.db',
    (error) => {
        if (error) {
            console.error(
                'Database connection error:',
                error
            );
        } else {
            console.log(
                'Connected to SQLite database'
            );
        }
    }
);

db.run(`
    CREATE TABLE IF NOT EXISTS saved_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        object_id TEXT NOT NULL,
        object_name TEXT NOT NULL,
        source TEXT NOT NULL
    )
`);

export default db;