import doctorModel from "../models/doctorModel.js";
import bcrypt from "bcrypt";
import validator from "validator";

// API to add doctor
const addDoctor = async (req, res) => {
    try {
        const { name, email, password, speciality, degree, experience, about, fees, address } = req.body;
        const imageFile = req.file; // Assuming you use multer for image uploads

        // Checking for all required fields
        // if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address) {
        //     return res.json({ success: false, message: "Missing Details" });
        // }

        // Validating email format
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" });
        }

        // Validating strong password
        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" });
        }

        // Hashing doctor password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Prepare data for saving
        const doctorData = {
            name,
            email,
            password: hashedPassword,
            image: imageFile ? imageFile.path : "", // Path from your storage (Cloudinary/Local)
            speciality,
            degree,
            experience,
            about,
            fees,
            address: JSON.parse(address), // Address usually comes as a string from FormData
            date: Date.now(),
        };

        const newDoctor = new doctorModel(doctorData);
        await newDoctor.save();

        res.json({ success: true, message: "Doctor Added Successfully" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to get all doctors list
const allDoctors = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select("-password"); // Exclude password for security
        res.json({ success: true, doctors });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to change availability
const changeAvailability = async (req, res) => {
    try {
        const { docId } = req.body;
        const docData = await doctorModel.findById(docId);
        await doctorModel.findByIdAndUpdate(docId, { available: !docData.available });
        res.json({ success: true, message: "Availability Changed" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export { addDoctor, allDoctors, changeAvailability };