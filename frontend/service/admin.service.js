import axios from 'axios';

export class AdminService {
    constructor() {
        this.instance = axios.create({
            baseURL: 'https://tri-systems.onrender.com/api/v1/admin'
        });
    }

    async login(email, password) {
        try {
            const result = await this.instance.post('/login', { email, password }, { withCredentials: true });
            if (result && result.data && result.data.admin) {
                localStorage.setItem("adminData", JSON.stringify(result.data.admin));
            }
            return result.data;
        } catch (error) {
            console.error("Login Error:", error);
            throw error;
        }
    }

    async getLeads() {
        try {
            const result = await this.instance.get('/leads', { withCredentials: true });
            return result.data;
        } catch (error) {
            console.error("Get Leads Error:", error);
            throw error;
        }
    }

    async deleteLead(id) {
        try {
            const result = await this.instance.delete(`/leads/${id}`, { withCredentials: true });
            return result.data;
        } catch (error) {
            console.error("Delete Lead Error:", error);
            throw error;
        }
    }

    logout() {
        localStorage.removeItem("adminData");
    }
}

const service = new AdminService();
export default service;
