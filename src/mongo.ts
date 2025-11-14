import { MongoClient, Db } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

let db: Db;

export async function connectToDB() {
  const client = new MongoClient("mongodb+srv://albacruces:5st4v5Q5@cluster30102025.1sno0lq.mongodb.net/?appName=Cluster30102025");

  await client.connect();

  db = client.db();
  console.log(" MongoDB conectado correctamente");
}

export function getDB() {
  return db;
}
