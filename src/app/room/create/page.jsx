"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function RoomCreate() {
  const [roomName, setRoomName] = useState("");
  const [capacity, setCapacity] = useState("");
  const router = useRouter();

  const handleCreate = (e) => {
    e.preventDefault();

    const existingRooms = JSON.parse(localStorage.getItem("rooms") || "[]");
    const newRoom = { id: Date.now(), name: roomName, capacity };
    localStorage.setItem("rooms", JSON.stringify([...existingRooms, newRoom]));

    router.push("/dashboard");
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-white dark:bg-black text-black dark:text-white overflow-hidden sm:hidden transition-colors duration-500">
      <ThemeToggle />

      <div className="absolute inset-0 bg-gradient-to-br from-blue-200/40 via-purple-200/30 to-pink-200/40 dark:from-purple-700/40 dark:via-blue-600/30 dark:to-pink-600/30 blur-3xl animate-pulse" />

      <div className="relative z-10 flex flex-col items-center justify-center w-96 min-h-[420px] bg-gradient-to-b from-gray-100/70 to-white/70 dark:from-gray-900/80 dark:to-black/80 backdrop-blur-xl rounded-[2rem] p-10 shadow-[0_0_50px_-10px_rgba(128,0,255,0.4)] border border-gray-300 dark:border-gray-800 transition-all duration-700">
        <h1 className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-10">
          CREATE ROOM
        </h1>

        <form onSubmit={handleCreate} className="w-full space-y-4">
          <input
            type="text"
            placeholder="Room name"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-200/60 dark:bg-gray-800/60 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm transition"
          />
          <input
            type="number"
            placeholder="Capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-200/60 dark:bg-gray-800/60 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm transition"
          />

          <button
            type="submit"
            className="w-full mt-6 py-3 rounded-2xl font-semibold text-lg bg-gradient-to-r from-blue-400 to-purple-500 hover:from-blue-500 hover:to-purple-600 dark:from-blue-500 dark:to-purple-600 dark:hover:from-blue-600 dark:hover:to-purple-700 transition-all duration-300 shadow-lg shadow-purple-500/30 dark:shadow-purple-800/40 hover:scale-105"
          >
            Create Room
          </button>
        </form>
      </div>
    </section>
  );
}
