import slots from "../data/slots.js";
import { createCalendlyEvent } from "../services/calendlyService.js";

const getAvailableSlots = (req, res) => {
    res.json({
        message: "Recommended slots based on your preference",
        slots: slots.slice(0, 5)
    });
};

const bookAppointment = async (req, res) => {
    const { name, phone, email, reason, slot } = req.body;

    if (!name || !phone || !email || !slot) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const calendlyResponse = await createCalendlyEvent(req.body);

    res.json({
        success: true,
        message: "Appointment booked successfully",
        details: {
            name,
            phone,
            email,
            reason,
            slot,
            meetingLink: calendlyResponse.meetingUrl
        }
    });
};

export default {
    getAvailableSlots,
    bookAppointment
};
