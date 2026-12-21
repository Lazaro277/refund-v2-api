import { Router } from "express";

import { usersRouters } from "./users-routes";
import { refundsRoutes } from "./refunds-routes";
import { sessionsRoutes } from "./sessions-routes";
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated";

const routes = Router();

routes.use("/users", usersRouters);
routes.use("/sessions", sessionsRoutes);

routes.use(ensureAuthenticated);
routes.use("/refunds", refundsRoutes);

export { routes };
