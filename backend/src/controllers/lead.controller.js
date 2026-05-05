import { Lead } from '../models/lead.model.js'

export const createLead = async (req, res) => {
    try {
        const { name, email, phoneNo } = req.body;

        if (!name || !email || !phoneNo) {
            return res.status(400).json({ error: "Name, email and phone number are required" });
        }

        const newLead = await Lead.create({
            name,
            email,
            phoneNo
        });

        return res.status(201).json(newLead);
    } catch (error) {
        console.error("Error creating lead:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}
