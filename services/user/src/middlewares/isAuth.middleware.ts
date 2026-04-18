import type { NextFunction, Request, Response } from "express";
import type { JwtPayload } from "jsonwebtoken";
import jwt from "jsonwebtoken"

export const isAuth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const token = req.headers.authorization?.split(" ")[1]
        if (!token) {
            res.status(401).json({
                message: "Unauthorized user"
            })
            return
        }
        const decoded = jwt.verify(token as string, process.env.JWT_SECRET as string) as JwtPayload
        if (!decoded || !decoded.id) {
            res.status(401).json({
                message: "Unauthorized user"
            })
            return
        }
        req.user = decoded.id
        next()
    } catch (error: any) {
        console.log("JWT verification error", error)
        res.status(500).json({
            message: "Invalid credentials",
            error: error.message
        })
    }
}