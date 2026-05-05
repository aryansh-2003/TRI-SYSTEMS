import { Router } from "express";
import { loginAdmin, getAllLeads, deleteLead } from "../controllers/admin.controller.js";

const router = Router();

router.route("/login").post(loginAdmin);
router.route("/leads").get(getAllLeads);
router.route("/leads/:id").delete(deleteLead);

export default router;
