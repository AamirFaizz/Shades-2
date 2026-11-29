
import mongoose from "mongoose";

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log('Connect to MongoDB'))
        .catch((error) => console.log('MongoDb not Connected', error))
}

export default connectDB