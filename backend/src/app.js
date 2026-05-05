import express from "express"
import cors from 'cors'



const app = express()

app.use(cors({
    origin: ["http://localhost:5173","https://yolo-virid-six.vercel.app","https://uptime.betterstack.com","https://buildwithai-five.vercel.app"], 
    credentials: true
}))
app.use(express.json({limit:"16kb"}))

import leadRouter from './routes/lead.routes.js'
import adminRouter from './routes/admin.routes.js'
import healthcheckRouter from './routes/healthcheck.routes.js'



app.use("/api/v1/lead",leadRouter)
app.use("/api/v1/admin",adminRouter)
app.use("/api/v1/healthcheck",healthcheckRouter)


export default app;