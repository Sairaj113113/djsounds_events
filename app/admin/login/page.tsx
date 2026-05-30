"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "@/firebase/config";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      router.push("/admin/dashboard");
    } catch (err) {
      setError(
        "Invalid email or password."
      );
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#FAF7F2] flex items-center justify-center px-6">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">

          <img
            src="/logo.png"
            alt="Kalyan DJ Sounds & Events"
            className="w-24 h-24 mx-auto mb-4"
          />

          <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-2">
            Admin Panel
          </p>

          <h1 className="text-4xl font-serif text-gray-900 mb-3">
            Welcome Back
          </h1>

          <p className="text-gray-600">
            Login to manage decorations and DJ setups.
          </p>

        </div>

        {/* Login Card */}
        <div className="bg-white rounded-[32px] shadow-sm p-8">

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >

            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="admin@kalyandj.com"
                className="
                  w-full
                  border
                  border-gray-200
                  rounded-xl
                  px-4
                  py-3
                  bg-white
                  text-black
                  placeholder:text-gray-400
                  outline-none
                  focus:border-[#D4AF37]
                "
                required
              />

            </div>

            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="••••••••"
                className="
                  w-full
                  border
                  border-gray-200
                  rounded-xl
                  px-4
                  py-3
                  bg-white
                  text-black
                  placeholder:text-gray-400
                  outline-none
                  focus:border-[#D4AF37]
                "
                required
              />

            </div>

            {error && (
              <div
                className="
                  bg-red-50
                  border
                  border-red-200
                  text-red-600
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                "
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                bg-[#D4AF37]
                text-white
                py-4
                rounded-xl
                font-medium
                hover:opacity-90
                transition
                disabled:opacity-50
              "
            >
              {loading
                ? "Logging In..."
                : "Login"}
            </button>

          </form>

        </div>

      </div>

    </main>
  );
}