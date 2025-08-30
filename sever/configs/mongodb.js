import mongoose from "mongoose";

// connect to the Mongodb database
const connectDB = async () => {
    mongoose.connection.on('connected', ()=> console.log('Database Connected'))

    await mongoose.connect(`${process.env.MONGODB_URL}/edumy`)
}

export default connectDB;