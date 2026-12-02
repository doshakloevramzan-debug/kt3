import { Router } from "express";
import UserController from "../controllers/UserController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.post("/register", UserController.register);
router.post("/login", UserController.login);
router.get("/profile", auth.authUser, UserController.getMe);
router.patch("/profile", auth.authUser, UserController.updateUser);

export default router;