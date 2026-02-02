import express from "express";
import send_reservation from "../controller/reservation.js";
import { getReservations, deleteReservation, updateReservation } from "../controller/reservation.js";

const router = express.Router();

router.post("/send", send_reservation);
router.get("/all", getReservations);
router.delete("/:id", deleteReservation);
router.put("/:id", updateReservation);

export default router;
