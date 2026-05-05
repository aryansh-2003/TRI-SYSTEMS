import axios from 'axios'

export class LeadService {
    constructor() {
        this.instance = axios.create({
            baseURL: 'https://tri-systems.onrender.com/api/v1/lead'
        })
    }

    async createLead(name, email, phoneNo) {
        try {
            const result = await this.instance.post('/', { name, email, phoneNo }, { withCredentials: true })
            return result;
        } catch (error) {
            console.log(error)
            throw error;
        }
    }
}

const service = new LeadService()

export default service
