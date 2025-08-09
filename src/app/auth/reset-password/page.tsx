"use client";

import type React from "react";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  Shield,
  Eye,
  EyeOff,
} from "lucide-react";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const router = useRouter();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      return setMessage("Passwords do not match");
    }
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE}/auth/reset-password`,
        {
          token,
          newPassword: password,
        }
      );
      setMessage(res.data.message);
      setIsSuccess(true);
      setTimeout(() => router.push("/auth/login"), 2000);
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Reset failed");
      setIsSuccess(false);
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
            Reset
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              Password
            </span>
          </h2>

          <p className="text-gray-600 mb-6">
            Create a new secure password for your account.
          </p>

          <div className="inline-flex items-center bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/50 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold">
            <Shield className="w-4 h-4 mr-2" />
            Secure & Protected
          </div>
        </div>

        <form onSubmit={handleReset} className="space-y-6 relative z-10">
          {/* New Password Field */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-6 py-4 pr-12 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-emerald-600 transition-colors"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Confirm Password Field */}
          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm new password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-6 py-4 pr-12 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-emerald-600 transition-colors"
            >
              {showConfirm ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Password Strength Indicator */}
          {password && (
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Password strength:</div>
              <div className="flex space-x-1">
                <div
                  className={`h-2 flex-1 rounded-full ${
                    password.length >= 8 ? "bg-emerald-500" : "bg-gray-200"
                  }`}
                ></div>
                <div
                  className={`h-2 flex-1 rounded-full ${
                    password.length >= 8 && /[A-Z]/.test(password)
                      ? "bg-emerald-500"
                      : "bg-gray-200"
                  }`}
                ></div>
                <div
                  className={`h-2 flex-1 rounded-full ${
                    password.length >= 8 &&
                    /[A-Z]/.test(password) &&
                    /[0-9]/.test(password)
                      ? "bg-emerald-500"
                      : "bg-gray-200"
                  }`}
                ></div>
                <div
                  className={`h-2 flex-1 rounded-full ${
                    password.length >= 8 &&
                    /[A-Z]/.test(password) &&
                    /[0-9]/.test(password) &&
                    /[^A-Za-z0-9]/.test(password)
                      ? "bg-emerald-500"
                      : "bg-gray-200"
                  }`}
                ></div>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="group relative w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white py-4 rounded-xl text-lg font-bold hover:shadow-2xl hover:shadow-emerald-500/25 transition-all duration-500 transform hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center justify-center">
              <Sparkles className="mr-3 h-5 w-5 group-hover:rotate-12 transition-transform" />
              Reset Password
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </form>

        {message && (
          <div className="mt-6 relative z-10">
            <div
              className={`rounded-xl p-4 border ${
                isSuccess
                  ? "bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200/50"
                  : "bg-gradient-to-r from-red-50 to-pink-50 border-red-200/50"
              }`}
            >
              <p
                className={`text-center text-sm font-medium ${
                  isSuccess ? "text-emerald-800" : "text-red-800"
                }`}
              >
                {message}
              </p>
              {isSuccess && (
                <div className="flex items-center justify-center mt-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-emerald-600"></div>
                  <span className="ml-2 text-xs text-emerald-600">
                    Redirecting to login...
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Password Requirements */}
        <div className="mt-6 relative z-10">
          <div className="bg-gray-50/50 rounded-xl p-4 border border-gray-100">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">
              Password Requirements:
            </h4>
            <ul className="text-xs text-gray-600 space-y-1">
              <li className="flex items-center">
                <div
                  className={`w-2 h-2 rounded-full mr-2 ${
                    password.length >= 8 ? "bg-emerald-500" : "bg-gray-300"
                  }`}
                ></div>
                At least 8 characters
              </li>
              <li className="flex items-center">
                <div
                  className={`w-2 h-2 rounded-full mr-2 ${
                    /[A-Z]/.test(password) ? "bg-emerald-500" : "bg-gray-300"
                  }`}
                ></div>
                One uppercase letter
              </li>
              <li className="flex items-center">
                <div
                  className={`w-2 h-2 rounded-full mr-2 ${
                    /[0-9]/.test(password) ? "bg-emerald-500" : "bg-gray-300"
                  }`}
                ></div>
                One number
              </li>
              <li className="flex items-center">
                <div
                  className={`w-2 h-2 rounded-full mr-2 ${
                    /[^A-Za-z0-9]/.test(password)
                      ? "bg-emerald-500"
                      : "bg-gray-300"
                  }`}
                ></div>
                One special character
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
