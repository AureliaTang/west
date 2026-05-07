import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get("/api/requests", async (_req, res) => {
  const requests = await prisma.supportRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  res.json(requests);
});

app.post("/api/requests", async (req, res) => {
  const { customerName, email, category, message } = req.body;

  if (!customerName || !email || !category || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const request = await prisma.supportRequest.create({
    data: {
      customerName,
      email,
      category,
      message,
    },
  });

  res.status(201).json(request);
});

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});