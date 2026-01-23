import { Worker } from "bullmq";

export const exportWorker = new Worker(
  "exportQueue",
  async (job) => {
    console.log("📦 Processing job:", job.id, job.data);

    await new Promise((res) => setTimeout(res, 2000));

    return {
      status: "DONE",
      processedAt: new Date(),
    };
  },
  {
    connection: {
      host: process.env.REDIS_HOST || "127.0.0.1",
      port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT) : 6379,
    },
  },
);

exportWorker.on("completed", (job) => {
  console.log(`✅ Job ${job.id} completed`);
});

exportWorker.on("failed", (job, err) => {
  console.error(`❌ Job ${job?.id} failed`, err);
});
