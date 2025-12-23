import { useState } from "react";
import { api } from "../api";

export default function BookingForm({ slot }) {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        reason: ""
    });
    const [confirmation, setConfirmation] = useState(null);
    const [loading, setLoading] = useState(false);

    if (!slot) {
        return <p>⚠️ No slot selected</p>;
    }

    const submit = async (e) => {
        e.preventDefault();

        if (!form.name || !form.phone || !form.email) {
            alert("Please fill all required fields");
            return;
        }

        try {
            setLoading(true);
            const res = await  api.post("/appointments/book",
 {
                ...form,
                slot
            });
            setConfirmation(res.data.details);
        } catch (err) {
            console.error(err);
            alert("Booking failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (confirmation) {
        return (
            <>
                <h3>✅ Appointment Confirmed</h3>
                <p><strong>Date:</strong> {slot.date}</p>
                <p><strong>Time:</strong> {slot.time}</p>
                <p><strong>Meeting Link:</strong> {confirmation.meetingLink}</p>
            </>
        );
    }

    return (
        <>
            <h3>📋 Confirm Your Details</h3>

            <form onSubmit={submit}>
                <input
                    placeholder="Name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                />
                <input
                    placeholder="Phone"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                />
                <input
                    placeholder="Email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                />
                <input
                    placeholder="Reason for visit"
                    value={form.reason}
                    onChange={e => setForm({ ...form, reason: e.target.value })}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Booking..." : "Confirm Booking"}
                </button>
            </form>
        </>
    );
}
