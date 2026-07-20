"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/actions/auth";
import { Loader2 } from "lucide-react";

const initialState: LoginState = { error: null };

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, initialState);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <span className="font-black text-2xl tracking-[0.2em] uppercase text-white">MIG</span>
          <p className="text-gray-500 text-sm mt-2 uppercase tracking-widest">Admin Dashboard</p>
        </div>

        <div className="border border-white/10 bg-white/[0.03] rounded-xl p-8">
          <h1 className="text-white text-lg font-bold mb-6 uppercase tracking-wider">Sign In</h1>

          <form action={action} className="space-y-4">
            {state.error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg">
                {state.error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg outline-none focus:border-white/30 transition-colors text-sm placeholder:text-gray-600"
                placeholder="admin@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg outline-none focus:border-white/30 transition-colors text-sm placeholder:text-gray-600"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={pending}
              className="w-full py-3 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {pending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
