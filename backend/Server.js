import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import dns from 'dns'
import adminRouter from './routes/adminRoute.js'
import { v2 as cloudinary } from 'cloudinary';
import doctorRouter from './routes/doctorRoute.js'
import userRouter from './routes/userRoute.js'

// change dns
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// app config
const app = express()
app.set('etag', false) 
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()


// middlewares
app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended:true}))

// api endpoints
app.use('/api/admin', adminRouter)
app.use('/api/doctor', doctorRouter)
app.use('/api/user', userRouter)


app.get('/',(req,res)=>{
    res.send('API WORKING')
})

app.listen(port,()=> console.log("Server Started",port))

