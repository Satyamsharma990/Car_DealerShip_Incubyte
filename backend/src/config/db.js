import mongoose from 'mongoose';

const connectDB = async (mongoURI = process.env.MONGO_URI) => {
  try {
    await mongoose.connect(mongoURI);

    console.log('MongoDB Connected');
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDB;