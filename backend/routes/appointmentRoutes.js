import express from "express";
import controller from "../controllers/appointmentController.js";

const router = express.Router();

router.get("/slots", controller.getAvailableSlots);
router.post("/book", controller.bookAppointment);

export default router;
