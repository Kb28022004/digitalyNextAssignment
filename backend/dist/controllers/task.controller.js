"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTask = exports.getTasks = exports.createTask = void 0;
const prisma_1 = require("../prisma");
const createTask = async (req, res) => {
    const { title } = req.body;
    const task = await prisma_1.prisma.task.create({
        data: {
            title,
            userId: req.userId,
        },
    });
    res.json(task);
};
exports.createTask = createTask;
const getTasks = async (req, res) => {
    const tasks = await prisma_1.prisma.task.findMany({
        where: { userId: req.userId },
        orderBy: { createdAt: "desc" },
    });
    res.json(tasks);
};
exports.getTasks = getTasks;
const updateTask = async (req, res) => {
    const id = req.params.id;
    const { status } = req.body;
    const task = await prisma_1.prisma.task.update({
        where: { id },
        data: { status },
    });
    res.json(task);
};
exports.updateTask = updateTask;
