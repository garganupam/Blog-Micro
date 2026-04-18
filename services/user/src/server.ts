import express from "express"
import dotenv from 'dotenv'
import connectDB from "./utils/db.js"
import userRoutes from "./routes/user.route.js"
import { v2 as cloudinary } from 'cloudinary';


dotenv.config()

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME as string,
    api_key: process.env.CLOUDINARY_API_KEY as string,
    api_secret: process.env.CLOUDINARY_API_SECRET as string // Click 'View API Keys' above to copy your API secret
});

const app = express()
app.use(express.json())
app.use("/api/user", userRoutes)

connectDB()

const port = process.env.PORT

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
