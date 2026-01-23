import { redis } from "../config/redis.js";

export const getCache = async <T>(key: string): Promise<T | null> => {
  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
};

export const setCache = async (
  key: string,
  value: unknown,
  ttlSeconds = 60,
) => {
  await redis.set(key, JSON.stringify(value), {
    EX: ttlSeconds,
  });
};

export const deleteCache = async (key: string) => {
  await redis.del(key);
};
