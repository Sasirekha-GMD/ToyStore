import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import LoginForm from "../../components/user/auth/LoginForm";
import RegisterForm from "../../components/user/auth/RegisterForm";

export default function AuthPage() {
  const [tab, setTab] = useState("login");
  const navigate = useNavigate();

  return (
    <div className="auth-page-root min-h-screen w-full flex flex-col md:flex-row relative overflow-x-hidden">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="fixed top-5 left-5 z-50 flex items-center gap-2 bg-white/85 backdrop-blur-sm border border-orange-100 text-orange-600 font-semibold text-sm px-4 py-2 rounded-full shadow-md hover:bg-orange-50 hover:shadow-lg transition-all duration-200"
      >
        <ArrowLeft size={15} />
        Back to Shop
      </button>

      {/* LEFT SIDE */}
      <div className="auth-left hidden md:flex md:w-[42%] flex-col items-center justify-center relative p-8 lg:p-10 overflow-hidden">
        <div className="absolute w-64 h-64 rounded-full bg-white/10 -top-16 -left-16" />
        <div className="absolute w-48 h-48 rounded-full bg-white/10 bottom-8 -right-8" />
        <div className="absolute w-32 h-32 rounded-full bg-white/10 top-1/2 -left-6" />

        <div className="relative z-10 text-center max-w-xs">
          <div className="w-32 h-32 mx-auto mb-6 bg-white/20 backdrop-blur-sm rounded-[2rem] flex items-center justify-center shadow-xl border border-white/30">
            <span className="text-6xl">🧸</span>
          </div>

          <h2
            className="text-white font-black text-3xl leading-tight mb-3"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            ToyStore
          </h2>

          <p className="text-white/85 text-sm font-medium leading-relaxed">
            Discover magical toys, games and gifts that spark joy in every
            child.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE FULL FORM */}
      <div className="flex-1 w-full bg-white flex flex-col justify-center px-6 sm:px-8 md:px-12 lg:px-20 py-10 md:py-12 min-h-screen">
        {/* Mobile Logo */}
        <div className="flex items-center gap-2 mb-7 md:hidden">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow">
            <span className="text-xl">🧸</span>
          </div>
          <span
            className="font-black text-xl text-orange-600"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            ToyStore
          </span>
        </div>

        <div className="w-full max-w-2xl mx-auto">
          <div className="mb-7">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={18} className="text-orange-400" />
              <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
                Welcome
              </span>
            </div>

            <h1
              className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              {tab === "login"
                ? "Sign in to your account"
                : "Join the ToyStore family"}
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              {tab === "login"
                ? "Access your wishlist, orders & more"
                : "Create your free account in 30 seconds"}
            </p>
          </div>

          <div className="flex bg-orange-50 rounded-2xl p-1 mb-7 border border-orange-100 w-full">
            {["login", "register"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                  tab === t
                    ? "bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-md shadow-orange-200"
                    : "text-gray-500 hover:text-orange-600"
                }`}
              >
                {t === "login" ? "🔑 Sign In" : "✨ Sign Up"}
              </button>
            ))}
          </div>

          <div className="auth-form-wrap w-full" key={tab}>
            {tab === "login" ? (
              <LoginForm onSwitch={() => setTab("register")} />
            ) : (
              <RegisterForm onSwitch={() => setTab("login")} />
            )}
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&display=swap');

        .auth-page-root {
          background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 40%, #fed7aa 100%);
        }

        .auth-left {
          background: linear-gradient(145deg, #f97316 0%, #ea580c 55%, #c2410c 100%);
        }

        .auth-input {
          width: 100%;
          padding: 0.75rem 0.9rem;
          border: 2px solid #e5e7eb;
          border-radius: 0.75rem;
          font-size: 0.875rem;
          background: #fafafa;
          transition: all 0.2s;
          outline: none;
          color: #1f2937;
          min-width: 0;
        }

        .auth-input:focus {
          border-color: #f97316;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(249,115,22,0.15);
        }

        .auth-input::placeholder {
          color: #9ca3af;
        }

        .auth-btn-primary {
          width: 100%;
          padding: 0.85rem 1.5rem;
          background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
          color: white;
          font-weight: 700;
          font-size: 0.95rem;
          border-radius: 0.9rem;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 14px rgba(249,115,22,0.35);
        }

        .auth-btn-primary:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(249,115,22,0.45);
        }

        .auth-btn-primary:active:not(:disabled) {
          transform: translateY(0);
        }

        .auth-btn-primary:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .auth-form-wrap {
          animation: formSlide 0.3s ease-out;
          width: 100%;
          overflow-x: hidden;
        }

        @keyframes formSlide {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 767px) {
          .auth-page-root {
            min-height: 100vh;
          }
        }
      `}</style>
    </div>
  );
}