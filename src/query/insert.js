import bcrypt from "bcrypt";
import { db } from "./init.js";

function createAdmin(username, password) {
    try {
        console.log("creating")
        const hashedPassword = bcrypt.hashSync(password, 10);
        const stmt = db.prepare(`
            INSERT INTO admin (username, password)
            VALUES (?, ?)
        `);
        
        const result = stmt.run(username, hashedPassword);
        
        return {
            success: true,
            adminId: result.lastInsertRowid,
            changes: result.changes
        };
    } catch (error) {
        // Handle unique constraint violation (duplicate username)
        if (error.code === 'SQLITE_CONSTRAINT') {
            return {
                success: false,
                error: 'Username already exists'
            };
        }
        
        // Handle other errors
        return {
            success: false,
            error: error.message
        };
    }
}

export default { createAdmin };