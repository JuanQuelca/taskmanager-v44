import { Router } from "express";
import { taskController } from "../controllers/task.controller";

export const taskRouter = Router();

taskRouter.get("/", taskController.list);
taskRouter.post("/", taskController.create);
taskRouter.patch("/:id", taskController.update);
taskRouter.delete("/:id", taskController.remove);
