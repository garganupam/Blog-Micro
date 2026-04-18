import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
    name: String,
    email: String,
    image: String,
    instagram: String,
    facebook: String,
    linkedin: String,
    bio: String,
}

const schema: Schema<IUser> = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    image: {
        type: String,
        required: true
    },
    instagram: {
        type: String
    },
    facebook: {
        type: String
    },
    linkedin: {
        type: String
    },
    bio: {
        type: String
    }

},
    { timestamps: true }
)

const User = mongoose.model<IUser>("User", schema)

export default User