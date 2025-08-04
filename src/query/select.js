import { db } from "./init.js";
import bcrypt from 'bcrypt';

function verifyAdmin(username, password) {
    const stmt = db.prepare(`
      SELECT id, password FROM admin 
      WHERE username = ?
    `);
    const admin = stmt.get(username);
    
    if (!admin) return {
        success: false,
        message: "Username does not exists"
    };
    
    // Compare with hashed password (if using bcrypt)
    const isMatch = bcrypt.compareSync(password, admin.password);
    return {
        success: isMatch,
        message: isMatch ? "Login successful" : "Invalid password"
    };
}

export default { verifyAdmin }