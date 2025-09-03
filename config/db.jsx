import mysql from "mysql2/promise"

// mysql.createConnection();
export const db= mysql.createPool({
    host: process.env.SERVER_host ,
    user: process.env.SERVER_user,
    password: process.env.SERVER_password ,
    database: process.env.SERVER_database
})
try {
    const connection= await db.getConnection();
    console.log("database connected...");
    connection.release()
} catch (error) {
    console.error("db not connected");
    process.exit(1)
}