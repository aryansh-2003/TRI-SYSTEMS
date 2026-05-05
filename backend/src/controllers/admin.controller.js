import { Admin } from '../models/admin.model.js';
import { Lead } from '../models/lead.model.js';

export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required" });
        }

        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.status(404).json({ error: "Admin not found" });
        }

        // Plain text password comparison for now
        if (admin.password !== password) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        return res.status(200).json({ message: "Login successful", admin: { id: admin._id, email: admin.email } });
    } catch (error) {
        console.error("Error logging in admin:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getAllLeads = async (req, res) => {
    try {
        const leads = await Lead.find().sort({ createdAt: -1 });
        return res.status(200).json(leads);
    } catch (error) {
        console.error("Error fetching leads:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteLead = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ error: "Lead ID is required" });
        }

        const deletedLead = await Lead.findByIdAndDelete(id);

        if (!deletedLead) {
            return res.status(404).json({ error: "Lead not found" });
        }

        return res.status(200).json({ message: "Lead deleted successfully", lead: deletedLead });
    } catch (error) {
        console.error("Error deleting lead:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};
