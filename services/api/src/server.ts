import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";
import { prisma } from "./prisma.js";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT || 3000);

app.get("/api/health", async (_req: Request, res: Response) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok" });
  } catch (err) {
    res.status(500).json({ status: "error", error: String(err) });
  }
});

app.post("/api/jobs", async (req: Request, res: Response) => {
  const { title, description } = req.body as {
    title?: string;
    description?: string;
  };

  if (!title) {
    return res.status(400).json({ error: "title is required" });
  }

  const job = await prisma.job.create({
    data: {
      title,
      description: description?.trim() || null
    }
  });

  res.status(201).json(job);
});

app.get("/api/jobs", async (_req: Request, res: Response) => {
  const jobs = await prisma.job.findMany({
    orderBy: { createdAt: "desc" }
  });
  res.json(jobs);
});

// Novo endpoint: alternar status (pending <-> done)
app.patch("/api/jobs/:id/toggle", async (req: Request, res: Response) => {
  const { id } = req.params;

  const existing = await prisma.job.findUnique({ where: { id } });
  if (!existing) {
    return res.status(404).json({ error: "Job not found" });
  }

  const isPending = existing.status === "pending";

  const updated = await prisma.job.update({
    where: { id },
    data: {
      status: isPending ? "done" : "pending",
      completedAt: isPending ? new Date() : null
    }
  });

  res.json(updated);
});

app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
