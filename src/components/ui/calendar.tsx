interface calendarProps {
  mode: "single" | "range";
  selected: Date | null;
  onSelect: (date: Date) => void;
  className?: string;
}

export function Calendar({
  mode,
  selected,
  onSelect,
  className,
}: calendarProps) {
  const handClick = () => {
    if (mode === "single") {
      // กำหนดวันเดียว
      const newDate = new Date();
      onSelect(newDate);
    } else if (mode === "range") {
      // กำหนดวันที่สองวัน (ตัวอย่าง)
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      onSelect(tomorrow);
    }
  };
  return (
    <div className={className}>
      <p>
        Selected Date:{" "}
        {selected ? selected.toLocaleDateString() : "No date selected"}
      </p>
      <button onClick={handClick}>Select Today</button>
    </div>
  );
}
