import jwt from "jsonwebtoken";
import Company from "../models/Company.js";
import { verifyToken } from "@clerk/backend";

export const protectCompany = async (req, res, next) => {
    
    const token = req.headers.token;

    if (!token) {
        return res.json({success:false, message: "Not authorized, Login Again"})
    }

    try {
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.company = await Company.findById(decoded.id).select("-password");

        next();

    } catch (error) {
        res.json({success:false, message: error})
    }

}

// Clerk authentication middleware for user routes  
export const protectUser = async (req, res, next) => {
    try {
        // Check if Clerk middleware already populated req.auth (from cookies)
        if (req.auth?.userId) {
            console.log("✓ Auth via cookies/session - User:", req.auth.userId);
            return next();
        }

        // If not, check for Bearer token in Authorization header
        const authHeader = req.headers.authorization;
        
        if (!authHeader) {
            console.log("✗ No auth header found");
            return res.json({ success: false, message: "Not authorized, please login" });
        }

        if (!authHeader.startsWith("Bearer ")) {
            console.log("✗ Invalid auth header format");
            return res.json({ success: false, message: "Not authorized, please login" });
        }

        const token = authHeader.substring(7); // Remove "Bearer " prefix
        console.log("Bearer token found, verifying with Clerk...");

        try {
            // Verify the token using Clerk's verifyToken function
            const decoded = await verifyToken(token, {
                secretKey: process.env.CLERK_SECRET_KEY,
            });
            
            const userId = decoded.sub;
            
            if (!userId) {
                console.log("✗ Token decoded but no sub (userId) found");
                return res.json({ success: false, message: "Not authorized, please login" });
            }

            req.auth = { userId };
            console.log("✓ Auth via Bearer token - User:", userId);
            next();

        } catch (verifyError) {
            console.log("✗ Clerk token verification failed:", verifyError.message);
            return res.json({ success: false, message: "Not authorized, please login" });
        }

    } catch (error) {
        console.error("Auth error:", error.message);
        return res.json({ success: false, message: "Not authorized, please login" });
    }
};