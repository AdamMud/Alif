


"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

export default function RoomPage() {
  const { id } = useParams();
  const router = useRouter();
  const [room, setRoom] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [selectedTime, setSelectedTime] = useState(null);

  // Слоты времени
  const timeSlots = [
    "09:00", "10:00", "11:00", "12:00",
    "13:00", "14:00", "15:00", "16:00",
    "17:00", "18:00"
  ];

  useEffect(() => {
    const rooms = JSON.parse(localStorage.getItem("rooms") || "[]");
    const found = rooms.find((r) => r.id === Number(id));
    setRoom(found);

    const roomBookings = JSON.parse(localStorage.getItem(`bookings_${id}`) || "[]");
    setBookings(roomBookings);
  }, [id]);

  const handleBooking = (time) => {
    const updated = [...bookings, { time }];
    setBookings(updated);
    localStorage.setItem(`bookings_${id}`, JSON.stringify(updated));
    setSelectedTime(time);
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-start bg-white dark:bg-black text-black dark:text-white transition-colors duration-500 px-4 py-10 sm:hidden">
      <ThemeToggle />

      <div className="absolute inset-0 bg-gradient-to-br from-blue-200/40 via-purple-200/30 to-pink-200/40 dark:from-purple-700/40 dark:via-blue-600/30 dark:to-pink-600/30 blur-3xl animate-pulse" />

      <div className="relative z-10 w-full max-w-md bg-gradient-to-b from-gray-100/70 to-white/70 dark:from-gray-900/80 dark:to-black/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_0_40px_-10px_rgba(128,0,255,0.4)] border border-gray-300 dark:border-gray-800">
        <button
          onClick={() => router.push("/dashboard")}
          className="text-sm text-gray-400 hover:text-purple-400 mb-4 transition"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent mb-2">
          {room?.name || "Room"}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Capacity: {room?.capacity}
        </p>

        <div className="grid grid-cols-2 gap-4">
          {timeSlots.map((time) => {
            const isBooked = bookings.some((b) => b.time === time);
            const isSelected = selectedTime === time;

            return (
              <button
                key={time}
                onClick={() => !isBooked && handleBooking(time)}
                disabled={isBooked}
                className={`py-3 rounded-xl font-semibold text-sm transition-all ${
                  isBooked
                    ? "bg-gray-300 dark:bg-gray-800 text-gray-500 cursor-not-allowed"
                    : isSelected
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white scale-105"
                    : "bg-gradient-to-r from-pink-500 to-orange-400 hover:scale-105 text-white"
                }`}
              >
                {time}
              </button>
            );
          })}
        </div>

        <p className="mt-8 text-center text-gray-500 text-sm">
          Tap on a free slot to book your time 🕒
        </p>
      </div>
    </section>
  );
}
