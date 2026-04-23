import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import dns from 'dns'
import adminRouter from './routes/adminRoute.js'

// change dns
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// app config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()


// middlewares
app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended:true}))

// api endpoints
app.use('/api/admin', adminRouter)


app.get('/',(req,res)=>{
    res.send('API WORKING')
})

app.listen(port,()=> console.log("Server Started",port))

//connectDB ko async banayein ya try-catch mein rakhein
