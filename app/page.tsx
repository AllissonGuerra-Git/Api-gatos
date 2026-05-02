"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [cat, setCat] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // ESSENCIAL: Adiciona ou remove a classe "dark" na tag <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  async function buscarGatos() {
    setLoading(true);
    try {
      const response = await fetch("https://api.thecatapi.com/v1/images/search");
      
      if (!response.ok) {
        throw new Error("Erro na requisição");
      }

      const data = await response.json();
      setCat(data[0].url);

    } catch (error) {
      console.error("Erro ao buscar gatinho:", error);
      // O catch impede que o erro "Failed to fetch" trave seu app
    } finally {
      setLoading(false);
    }
  }

  return (
    // bg-background garante que a cor mude conforme o tema
    <main className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground transition-colors duration-300 relative p-4">
      
      {/* Botão de Alternar Tema */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-5 right-5 p-2 border rounded-lg hover:bg-zinc-200 dark:hover:bg-grey-200 transition shadow-sm"
      >
        {darkMode ? "☀️ Modo Claro" : "🌙 Modo Escuro"}
      </button>

      <h1 className="text-3xl font-bold mb-6 text-center">API Gatos Fofinhos</h1>
      
      <button
        onClick={buscarGatos}
        disabled={loading}
        className="bg-green-700 text-black px-8 py-3 rounded-full hover:bg-green-600 transition-all disabled:opacity-50 active:scale-95 shadow-md"
      >
        {loading ? "Buscando..." : "Buscar Gatinho"}
      </button>

      {cat && (
        <div className="mt-8 animate-in fade-in zoom-in duration-500">
          <img
            src={cat}
            alt="Um gato aleatório"
            className="w-80 h-80 object-cover rounded-2xl shadow-2xl border-4 border-green-500 dark:borde-emerald-500"
          />
        </div>
      )}
    </main>
  );
}