

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreatePage() {
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem(
      "company",
      JSON.stringify({ company, email, password })
    );
    router.push("/dashboard");
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-white dark:bg-black text-black dark:text-white overflow-hidden sm:hidden transition-colors duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200/40 via-blue-200/30 to-purple-200/40 dark:from-purple-700/40 dark:via-blue-600/30 dark:to-pink-600/30 blur-3xl animate-pulse" />

      <div className="relative z-10 flex flex-col items-center justify-center w-96 min-h-[520px] bg-gradient-to-b from-gray-100/70 to-white/70 dark:from-gray-900/80 dark:to-black/80 backdrop-blur-xl rounded-[2rem] p-10 shadow-[0_0_50px_-10px_rgba(128,0,255,0.4)] border border-gray-300 dark:border-gray-800 transition-all duration-700">
        <h1 className="text-4xl font-extrabold tracking-wide bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg mb-10">
          CREATE
        </h1>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <input
            type="text"
            placeholder="Company name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-200/60 dark:bg-gray-800/60 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm transition"
          />
          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-200/60 dark:bg-gray-800/60 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm transition"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-200/60 dark:bg-gray-800/60 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm transition"
          />

          <button
            type="submit"
            className="w-full mt-6 py-3 rounded-2xl font-semibold text-lg bg-gradient-to-r from-blue-400 to-purple-500 hover:from-blue-500 hover:to-purple-600 dark:from-blue-500 dark:to-purple-600 dark:hover:from-blue-600 dark:hover:to-purple-700 transition-all duration-300 shadow-lg shadow-purple-500/30 dark:shadow-purple-800/40 hover:scale-105"
          >
            Create
          </button>
        </form>
      </div>
    </section>
  );
}
