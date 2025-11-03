

"use client";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function Login() {
  const router = useRouter();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-white dark:bg-black text-black dark:text-white overflow-hidden sm:hidden transition-colors duration-500">
      <ThemeToggle />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-200 via-blue-200 to-pink-200 dark:from-purple-700/40 dark:via-blue-600/30 dark:to-pink-600/30 blur-3xl animate-pulse" />

      <div className="relative z-10 flex flex-col items-center justify-center w-96 bg-gradient-to-b from-gray-100/70 to-white/70 dark:from-gray-900/80 dark:to-black/80 backdrop-blur-xl rounded-[2rem] p-10 shadow-[0_0_40px_-10px_rgba(128,0,255,0.4)] border border-gray-300 dark:border-gray-800">
        <h1 className="text-4xl font-extrabold tracking-wide bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent mb-8">
          WELCOME
        </h1>

        <p className="text-gray-400 mb-6 text-sm text-center">
          Step into your colorful world ✨
        </p>

        <div className="w-full space-y-4">
          <button
            onClick={() => router.push("/dashboard")}
            className="w-full py-3 rounded-2xl font-semibold bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-700 shadow-lg shadow-purple-800/40 hover:scale-105 transition"
          >
            Enter
          </button>

          <button
            onClick={() => router.push("/create")}
            className="w-full py-3 rounded-2xl font-semibold bg-gradient-to-r from-pink-500 to-orange-400 hover:from-pink-600 hover:to-orange-500 shadow-lg shadow-pink-800/40 hover:scale-105 transition"
          >
            Create
          </button>
        </div>
      </div>
    </section>
  );
}
