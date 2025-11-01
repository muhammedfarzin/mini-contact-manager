import { Router } from "express";
import { registerUser, loginUser, getMe } from "../controllers/userController";
import { protect } from "../middleware/authMiddleware";
import validate from "../middleware/validateMiddleware";
import { loginSchema, registerSchema } from "../validation/userSchemas";

const router = Router();

router.post("/register", validate(registerSchema), registerUser);
router.post("/login", validate(loginSchema), loginUser);
router.get("/me", protect, getMe);

export { router as userRoutes };
