import { Response } from "express";
import { prisma } from "../prisma";
import { Request } from "express";

interface AuthRequest extends Request {
  userId?: string;
}

export const createTask = async (req: AuthRequest, res: Response) => {
  const { title } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
      userId: req.userId!,
    },
  });

  res.json(task);
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  const tasks = await prisma.task.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "desc" },
  });

  res.json(tasks);
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  const id = req.params.id as string;
  const { status } = req.body;

  const task = await prisma.task.update({
    where: { id },
    data: { status },
  });

  res.json(task);
};
