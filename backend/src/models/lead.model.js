import mongoose, { Schema } from 'mongoose'

const leadSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    phoneNo: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
})

export const Lead = mongoose.model("Lead", leadSchema)
