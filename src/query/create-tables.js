import { db } from "./init.js";

function createAdminTable() {
    db.exec(`
        CREATE TABLE IF NOT EXISTS admin (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL
        );
    `);
}


export default { createAdminTable };  