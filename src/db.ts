import mongoose from "mongoose";

let isConnected = false;

export async function connectDB(uri: string) {
  if (isConnected) return;

  try {
    await mongoose.connect(uri, {
      autoIndex: false,
      dbName: "permaas",
    });
    isConnected = true;
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
}

export async function disconnectDB(signal: string = "app") {
  if (!isConnected) return;

  try {
    await mongoose.connection.close(false);
    console.log(`🔌 MongoDB disconnected (${signal})`);
    isConnected = false;
  } catch (err) {
    console.error("❌ Error while disconnecting MongoDB:", err);
  }
}
