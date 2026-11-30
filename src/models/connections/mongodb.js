import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const DEFAULT_URI =
  process.env.MONGO_URI ||
  `mongodb+srv://${process.env.USER}:${process.env.PASS}@cluster0.fieay6q.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

class MongoConnection {
  static client = new MongoClient(DEFAULT_URI);
  static db = MongoConnection.client.db(process.env.DB_NAME);

  static async connection() {
    if (!MongoConnection.client.topology || !MongoConnection.client.topology.isConnected()) {
      await MongoConnection.client.connect();
    }
  }
}

export default MongoConnection;