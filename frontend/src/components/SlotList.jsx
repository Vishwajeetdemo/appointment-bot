export default function SlotList({ slots, onSelect }) {
    if (!Array.isArray(slots)) {
        return <p>⏳ Loading available slots...</p>;
    }

    if (slots.length === 0) {
        return <p>❌ No slots available</p>;
    }

    return (
        <>
            <h3>🕒 Recommended Slots</h3>
            {slots.map(slot => (
                <div key={slot.id}>
                    <button onClick={() => onSelect(slot)}>
                        {slot.date} - {slot.time}
                    </button>
                </div>
            ))}
        </>
    );
}
