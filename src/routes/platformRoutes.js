import { Router } from "express";
import PlatformController from "../controllers/PlatformController.js"; 
import auth from "../middleware/auth.js";

const router = Router();

router.get("/episodes", PlatformController.GetAll);
router.get("/episodes/:id", PlatformController.GetOne); 
router.post("/episodes", auth.authUser, PlatformController.Create);
router.patch("/episodes/:id", auth.authUser, PlatformController.Path);
router.delete("/episodes/:id", auth.authUser, PlatformController.DeletePlatform);

export default router;