// import validator from 'validator'
// import bcrypt from 'bcrypt'
// import { v2 as cloudinary } from "cloudinary"
// import doctorModel from "../models/doctorModel.js"


// cloudinary.config({
//     cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//     api_key: process.env.CLOUDINARY_API_KEY,
//     api_secret: process.env.CLOUDINARY_API_SECRET
// });

// //API for adding doctor
// const addDoctor = async (req,res)=>{

//     try{
//         const{name, email, password, speciality, degree, experience, about, fees, address } = req.body
//         const imageFile = req.file

//         //checking for all data to add doctor
//         if(!name || !email || !password || !speciality ||  !degree || !experience || !about || !fees || !address ){
//            return res.json({success: false , message:"Missing details"})
//         }

//         // //validation email formate
//         if(!validator.isEmail(email)){
//           return res.json({success: false , message:"Please enter a valid email"})
//         }
        
//         // // validation of password
//         if(password.length < 8){
//            return res.json({success: false , message:"Please enter a strong password"}) 
//         }

//         // hasing doctor password
//         const salt = await bcrypt.genSalt(10)
//         const hashedPassword = await bcrypt.hash(password, salt)

//         //upload image to cloudinary     

//          const imageUpload = await cloudinary.uploader.upload(imageFile.path, {resource_type:"image"})
//          const imageUrl = imageUpload.secure_url
        

//         const doctorData  ={
//             name,
//             email,
//             image:imageUrl,
//             password: hashedPassword,
//             speciality,
//             degree,
//             experience,
//             about,
//             fees,
//             address:JSON.parse(address),
//             date:Date.now()
//         }

//         const newDoctor = new doctorModel(doctorData)
//         await newDoctor.save()

//         res.json({success:true, message:"Doctor Added"})

//     }catch(error){
//        console.log(error);
//        res.json({success:false, message:error.message})

//     }
// }

// export {addDoctor}

import validator from 'validator';
import bcrypt from 'bcrypt';
import { v2 as cloudinary } from "cloudinary";
import doctorModel from "../models/doctorModel.js";
import { json } from 'express';


const addDoctor = async (req, res) => {
    try {

        const { name, email, password, speciality, degree, experience, about, fees, address } = req.body;
        const imageFile = req.file;

        // console.log("Body:", req.body);
        // console.log("File:", req.file);
        console.log(process.env.CLOUDINARY_NAME);

        if (!imageFile) {
            return res.json({ success: false, message: "Image not uploaded" });
        }

        // 2. Validate email
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" });
        }

        // 3. Validate password
        if (!password || password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" });
        }

        // 4. Hashing password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 5. Upload to Cloudinary
        console.log("TEST 1:", process.env.CLOUDINARY_CLOUD_NAME); 
        console.log("TEST 2:", cloudinary.config().cloud_name);
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, {resource_type: "image"});
        const imageUrl = imageUpload.secure_url;

        // 6. Address parsing logic (Safe way)
        let parsedAddress;
        try {
            parsedAddress = typeof address === 'string' ? JSON.parse(address) : address;
        } catch (e) {
            return res.json({ success: false, message: "Invalid address format. Must be JSON string." });
        }

        const doctorData = {
            name,
            email,
            image: imageUrl,
            password: hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees: Number(fees),
            address: parsedAddress,
            date: Date.now()
        };

        const newDoctor = new doctorModel(doctorData);
        await newDoctor.save();

        res.json({ success: true, message: "Doctor Added Successfully" });

    } catch (error) {
        console.log("Full Error Log:", error); // Ye terminal mein check karein
        res.json({ success: false, message: error.message });
    }
};

export { addDoctor };