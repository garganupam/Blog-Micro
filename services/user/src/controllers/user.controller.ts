import type { Request, Response } from 'express'
import User from '../models/user.model.js'
import jwt from 'jsonwebtoken'
import TryCatch from '../utils/TryCatch.js'
import getBuffer from '../utils/dataUri.util.js'
import { v2 as cloudinary } from 'cloudinary'

export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, name, image } = req.body

        let user = await User.findOne({
            email
        })
        if (!user) {
            user = await User.create({
                email, name, image
            })
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: "3d" })
        res.status(200).json({
            message: "User logged in successfully",
            user,
            token
        })
    } catch (error: any) {
        res.status(500).json({
            message: "Invalid credentials",
            error: error.message
        })
    }
}
export const getProfile = TryCatch(async (req, res) => {

    const user = await User.findById(req.user)
    if (!user) {
        return res.status(500).json({
            message: "User not found"
        })
    }
    return res.status(200).json({
        message: "User profile fetched successfully",
        user
    })
})
// Get another user profile
export const getUserProfile = TryCatch(async (req, res) => {
    const user = await User.findById(req.params.id)
    if (!user) {
        res.status(400).json({
            message: "User not found with this id"
        })
        return
    }
    return res.status(200).json({
        message: "User profile fetched successfully",
        user
    })
})
export const updateUser = TryCatch(async (req, res) => {
    const { name, facebook, instagram, linkedin, bio } = req.body
    const user = await User.findByIdAndUpdate(req.user, {
        facebook: facebook,
        name: name,
        instagram: instagram,
        linkedin: linkedin,
        bio: bio
    }, { returnDocument: 'after' })
    if (!user) {
        res.status(400).json({
            message: "User not found with this id"
        })
        return
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: "3d" })
    return res.status(200).json({
        message: "User profile updated successfully",
        user,
        token
    })
})
export const updateProfilePic = TryCatch(async (req, res) => {
    const file = req.file
    if (!file) {
        res.status(200).json({
            message: "No files to upload"
        })
        return
    }
    const dataUri = getBuffer(file)
    if (!dataUri || !dataUri.content) {
        res.status(400).json({
            message: "Invalid file"
        })
        return
    }
    console.log(dataUri)
    const result = await cloudinary.uploader.upload(dataUri.content, {
        folder: "blogs",
    })

    const user = await User.findByIdAndUpdate(req.user, { image: result.secure_url }, { returnDocument: 'after' })

    if (!user) {
        return res.status(400).json({
            message: "User not found with this id"
        })
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: "3d" })
    return res.status(200).json({
        message: "Profile picture updated successfully",
        user,
        token
    })

})