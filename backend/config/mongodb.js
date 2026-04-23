import mongoose from "mongoose";

const connectDB = async () => {
    mongoose.connection.on('connected', () => {
        console.log("Database Connected");
    });

    await mongoose.connect(`${process.env.MONGODB_URI}/Prescripto`);
};

// YEH LINE SABSE ZAROORI HAI
export default connectDB;