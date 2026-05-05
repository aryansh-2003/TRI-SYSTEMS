import mongoose, { Schema } from 'mongoose';

const adminSchema = new Schema({
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

export const Admin = mongoose.model("Admin", adminSchema);
