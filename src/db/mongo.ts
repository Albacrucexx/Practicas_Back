import mongoose from "mongoose";
import * as dotenv from "dotenv";

dotenv.config();

export const connectToMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL!);
    console.log("Estás conectadísima al mondongo, cosa guapa!");
  } catch (error) {
    console.error("Error conectando al mondongo:", error);
  }
};
