import mongoose from "mongoose";
import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  try {
    console.log("MONGODB_URL = ", process.env.MONGODB_URL);

    await mongoose.connect(process.env.MONGODB_URL, {
      dbName: "auth-app",
    });

    console.log("MongoDB Atlas Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;