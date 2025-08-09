"use client";

import type React from "react";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, Sparkles, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE}/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (res.ok && data.token) {
        alert("Login successful");
        localStorage.setItem("token", data.token);
        // Redirect user if needed, e.g.:
        // router.push("/dashboard");
      } else {
        alert(data.message || "Login failed");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
      console.error("Login error:", error);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-emerald-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-emerald-100/10 to-teal-100/10 rounded-full blur-3xl"></div>

        {/* Floating Elements */}
        <div className="absolute top-32 right-1/4 w-4 h-4 bg-emerald-400 rounded-full opacity-60 animate-bounce delay-300"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-teal-400 rounded-full opacity-60 animate-bounce delay-700"></div>
        <div className="absolute top-1/2 right-20 w-2 h-2 bg-purple-400 rounded-full opacity-60 animate-bounce delay-1000"></div>
      </div>

      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100/50 p-12 w-full max-w-md relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-r from-emerald-200/30 to-teal-200/30 rounded-full blur-xl"></div>
        <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-lg"></div>

        {/* Header */}
        <div className="text-center mb-8 relative z-10">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                <Sparkles className="h-2.5 w-2.5 text-white" />
              </div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Bloggini
            </span>
          </div>

          <h2 className="text-4xl font-black text-gray-900 mb-4">
            Welcome
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              Back
            </span>
          </h2>

          <div className="inline-flex items-center bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/50 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Continue Your Story
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg"
            required
          />
          <button
            type="submit"
            className="group relative w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white py-4 rounded-xl text-lg font-bold hover:shadow-2xl hover:shadow-emerald-500/25 transition-all duration-500 transform hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center justify-center">
              <Sparkles className="mr-3 h-5 w-5 group-hover:rotate-12 transition-transform" />
              Login
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </form>

        <div className="text-sm text-gray-600 mt-8 flex justify-between items-center relative z-10">
          <Link
            href="/auth/forgot-password"
            className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300"
          >
            Forgot password?
          </Link>
          <Link
            href="/auth/register"
            className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300"
          >
            Create account
          </Link>
        </div>
      </div>
    </main>
  );
}
