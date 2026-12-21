import { Router } from "express";

import { UserController } from "@/controllers/users-controller";

const usersRouters = Router();
const usersController = new UserController();

usersRouters.post("/", usersController.create);

export { usersRouters };
