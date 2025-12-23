import { useState, useEffect } from "react";
import { api } from "../api";
import SlotList from "./SlotList";
import BookingForm from "./BookingForm";

export default function ChatBot() {
    const [phase, setPhase] = useState(1);
    const [slots, setSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState(null);

    useEffect(() => {
        if (phase === 2) {
            api.get("/appointments/slots") 

                .then(res => {
                    console.log("API response:", res.data);
                    setSlots(res.data.slots || res.data || []);
                })
                .catch(err => {
                    console.error("API error:", err);
                });
        }
    }, [phase]);


    return (
        <>
            {phase === 1 && (
                <>
                    <p>👋 Hello! How can I help you today?</p>
                    <button onClick={() => setPhase(2)}>
                        Book Appointment
                    </button>
                </>
            )}

            {phase === 2 && (
                <SlotList
                    slots={slots}
                    onSelect={(slot) => {
                        console.log("Selected slot:", slot);
                        setSelectedSlot(slot);
                        setPhase(3);
                    }}
                />
            )}

            {phase === 3 && selectedSlot && (
                <BookingForm slot={selectedSlot} />
            )}
        </>
    );
}
