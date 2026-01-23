import "dotenv/config";
import app from "./app.js";
import { connectRedis } from "./config/redis.js";
const PORT = process.env.PORT || 8000;

import "./worker/export.worker.js";

const startServer = async () => {
  await connectRedis();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();