// import mongoose from "mongoose";

// const doctorSchema = new mongoose.Schema({
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
//     image: { type: String, required: true },
//     speciality: { type: String, required: true },
//     degree: { type: String, required: true },
//     experience: { type: String, required: true },
//     about: { type: String, required: true },
//     available: { type: Boolean, default: true },
//     fees: { type: Number, required: true },
//     address: { type: Object, required: true },
//     date: { type: Number, required: true },
//     slots_booked: { type: Object, default: {} }
// }, { minimize: false })

// const doctorModel = mongoose.models.doctor || mongoose.model('doctor', doctorSchema)

// export default doctorModel

import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    image: { type: String, required: true }, // Stores the Cloudinary secure_url
    speciality: { type: String, required: true },
    degree: { type: String, required: true },
    experience: { type: String, required: true },
    about: { type: String, required: true },
    available: { type: Boolean, default: true },
    fees: { type: Number, required: true },
    address: { type: Object, required: true }, // Stores the parsed JSON object
    date: { type: Number, required: true },    // Stores Date.now() timestamp
    slots_booked: { type: Object, default: {} } 
}, { minimize: false });

const doctorModel = mongoose.models.doctor || mongoose.model('doctor', doctorSchema);

export default doctorModel;