import { disconnectDB } from "./db.js";

export function registerGracefulShutdown() {
  
  const shutdown = async (signal) => {
    console.log(`\n⚠️  Received ${signal}. Shutting down gracefully...`);

    try {
      await disconnectDB(signal);
      process.exit(0);
    } catch (err) {
      console.error("❌ Shutdown error:", err);
      process.exit(1);
    }
  };

  // Nodemon / terminal
  ["SIGINT", "SIGTERM", "SIGUSR2"].forEach((sig) => {
    process.on(sig, shutdown);
  });

  // Unhandled failures
  process.on("uncaughtException", async (err) => {
    console.error("💥 Uncaught Exception:", err);
    await shutdown("uncaughtException");
  });

  process.on("unhandledRejection", async (reason) => {
    console.error("💥 Unhandled Rejection:", reason);
    await shutdown("unhandledRejection");
  });
}
