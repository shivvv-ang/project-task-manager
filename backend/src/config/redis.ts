  import { createClient } from "redis";

  export const redis = createClient({
    url: process.env.REDIS_URL || "redis://127.0.0.1:6379",
  });

  redis.on("connect", () => console.log("Redis connected"));
  redis.on("error", (err) => console.error("Redis error", err));

  export const connectRedis = async () => {
    if (!redis.isOpen) {
      await redis.connect();
    }
  };