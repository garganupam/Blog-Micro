import mongoose from "mongoose";
import dotenv from 'dotenv'

dotenv.config()
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI as string)
        console.log("Db connected successfully")
    } catch (error) {
        console.log("DB connection error", error)
    }
}

export default connectDB