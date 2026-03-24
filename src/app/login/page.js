"use client";
import { useState } from "react";

export default function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin@hermandad.com" && password === "123456") {
      
      // 1. Creamos la cookie (para el Middleware/Servidor)
      document.cookie = "userAuth=true; path=/; max-age=86400; SameSite=Lax";
      
      // 2. Creamos el localStorage (para que el Navbar lo vea al instante)
      localStorage.setItem("userAuth", "true");
      
      // 3. RECARGA TOTAL: Esto sincroniza todo y te manda al inicio
      window.location.href = "/"; 
      
    } else {
      setError("Credenciales incorrectas");
    }
  };

  return (
    <div className="text-left p-2">
      <h2 className="text-2xl font-black text-[#1a0633] mb-6 text-center uppercase tracking-tighter">
        Acceso <span className="text-purple-600">Privado</span>
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100 font-bold text-center animate-bounce">
          {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Correo electrónico"
          className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:border-purple-500 text-slate-900 transition-all shadow-sm"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:border-purple-500 text-slate-900 transition-all shadow-sm"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button 
          type="submit"
          className="w-full bg-[#1a0633] text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-purple-900 transition-all uppercase text-xs tracking-[0.2em] active:scale-95 border border-purple-500/20"
        >
          Entrar al Sistema
        </button>
      </form>
    </div>
  );
}