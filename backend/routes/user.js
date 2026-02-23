import express from "express";
import "dotenv/config";
import authMiddleware from "../middleware/authMiddleware.js";
import pool from "../config/database.js";
const router = express.Router();

/**
 * Endpoint to get user info from database to be displayed on user page
 */
router.get("/get-user-info", authMiddleware, async (req, res) => {
    const user = req.user.username;
    console.log("Fetching info for user: ", user);

    try{

        // query for getting email, username, and time account created matching on username from request
        const rows = await pool.execute(
            "SELECT email, username, created_at FROM users WHERE username = ?",
            [user]
        );

        if(!rows.length > 0){
            return res.status(404).json({message: "User not found"});
        }

        return res.json(rows[0]);
    }catch(err){
        console.log(err);
    }
});


export default router;