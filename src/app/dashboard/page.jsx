


"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function Dashboard() {
  const [company, setCompany] = useState(null);
  const [rooms, setRooms] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const data = localStorage.getItem("company");
    if (data) setCompany(JSON.parse(data));

    const savedRooms = JSON.parse(localStorage.getItem("rooms") || "[]");
    setRooms(savedRooms);
  }, []);

  return (
    <section className="flex min-h-screen flex-col items-center justify-start bg-white dark:bg-black text-black dark:text-white pt-20 px-4 transition-colors duration-500">
      <ThemeToggle />

      <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent mb-2">
        {company?.company || "Company Dashboard"}
      </h1>

      <p className="text-gray-500 dark:text-gray-400 mb-6">
        Welcome, {company?.email || "Admin"} 👋
      </p>

      <button
        onClick={() => router.push("/room/create")}
        className="mb-8 py-3 px-6 rounded-2xl font-semibold bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-700 shadow-lg shadow-purple-800/40 hover:scale-105 transition"
      >
        ➕ Create Room
      </button>

      {/* Список комнат */}
      <div className="w-full max-w-md space-y-3">
        {rooms.length > 0 ? (
          rooms.map((room) => (
            <div
              key={room.id}
              onClick={() => router.push(`/room/${room.id}`)} // 🔥 Переход в комнату
              className="p-4 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 hover:shadow-lg hover:scale-[1.02] transition cursor-pointer"
            >
              <h3 className="font-semibold text-lg">{room.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Capacity: {room.capacity}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm text-center">No rooms yet.</p>
        )}
      </div>
    </section>
  );
}
