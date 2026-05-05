import { Router } from "express";
import { healthOfServer } from "../controllers/healtCheck.controller.js";

const router = Router();

router.route("/").get(healthOfServer);

export default router;
