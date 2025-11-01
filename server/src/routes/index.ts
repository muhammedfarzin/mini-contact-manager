import { Router } from "express";
import { userRoutes } from "./userRoutes";
import { contactRoutes } from "./contactRoutes";
import { errorHandler } from "../middleware/errorMiddleware";

const routes = Router();

routes.use("/api/users", userRoutes);
routes.use("/api/contacts", contactRoutes);

routes.all(/.*/, (req, res) => {
  res.status(404);
  throw new Error(`Route '${req.originalUrl}' not found`);
});

routes.use(errorHandler);

export default routes;
