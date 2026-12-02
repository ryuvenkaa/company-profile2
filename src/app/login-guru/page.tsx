"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/utils/supabase/client";
import {
  Briefcase,
  ArrowRight,
  ArrowLeft,
  Lock,
  Mail,
  AlertCircle,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

export default function LoginGuruPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLoginGuru = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      // 1. Autentikasi email dan kata sandi ke Supabase Auth
      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (authError) {
        throw new Error(
          authError.message === "Invalid login credentials"
            ? "Email atau kata sandi salah. Silakan periksa kembali."
            : authError.message
        );
      }

      if (!authData.user) {
        throw new Error("Gagal mengambil data akun guru.");
      }

      // 2. Validasi khusus agar hanya akun dengan peran 'guru' yang bisa masuk
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role, full_name")
        .eq("id", authData.user.id)
        .single();

      const userRole =
        profile?.role || (authData.user.user_metadata?.role as string);

      if (profileError && !userRole) {
        await supabase.auth.signOut();
        throw new Error("Data profil akun tidak ditemukan di database.");
      }

      if (userRole !== "guru") {
        await supabase.auth.signOut();
        throw new Error(
          `Akses ditolak: Halaman ini khusus untuk GURU. Akun Anda terdaftar sebagai '${(
            userRole || "siswa"
          ).toUpperCase()}'.`
        );
      }

      // 3. Berhasil masuk -> arahkan ke Dashboard
      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      setErrorMessage(err.message || "Terjadi kesalahan saat masuk.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-slate-100">
      {/* SISI KIRI: FORM LOGIN KHUSUS GURU */}
      <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-10 lg:p-16">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda</span>
          </Link>

          <div className="flex items-center gap-2.5 mb-2">
            <div className="flex flex-col justify-between items-center w-6 h-7 bg-amber-500 text-white rounded p-0.5 text-[6px] font-black">
              <span>T</span>
              <span>K</span>
              <span>J</span>
            </div>
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-amber-600 dark:text-amber-400">
              PORTAL KHUSUS GURU / INSTRUKTUR
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            Masuk Ruang Guru.
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Gunakan akun guru TKJ SMK Banjarasri untuk mengelola modul dan materi praktik.
          </p>
        </div>

        {/* Form */}
        <div className="my-8 max-w-md w-full">
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2.5 mb-6"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </motion.div>
          )}

          <form onSubmit={handleLoginGuru} className="space-y-4">
            {/* Badge Peran Terkunci: Guru */}
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 text-xs font-semibold">
              <Briefcase className="w-4 h-4 shrink-0" />
              <span>Mode Login: Guru & Instruktur TKJ</span>
            </div>

            {/* Email Guru */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Email Guru
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="guru.tkj@smkbanjarasri.sch.id"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-all flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <span>Memverifikasi akun guru...</span>
              ) : (
                <>
                  <span>Masuk sebagai Guru</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-500">
            Bukan akun guru?{" "}
            <Link
              href="/login"
              className="font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              Masuk lewat portal umum (Siswa / Admin)
            </Link>
          </div>
        </div>

        <div className="text-[11px] text-slate-400">
          Dilindungi oleh Supabase Authentication & Row Level Security (RLS).
        </div>
      </div>

      {/* SISI KANAN: INFORMASI HAK AKSES GURU */}
      <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/60 text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/20 text-amber-300 text-xs font-mono font-semibold mb-6">
            <BookOpen className="w-3.5 h-3.5" />
            <span>AKSES INSTRUKTUR TKJ</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
            Kelola materi & praktik siswa.
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
            Halaman ini tervalidasi khusus untuk akun dengan peran Guru di database Supabase.
          </p>

          <div className="mt-8 space-y-3">
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300">
                Menyusun & memperbarui materi 4 bidang inti (Backend, Linux, Jaringan Dasar, Mikrotik).
              </p>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300">
                Memantau agenda praktikum laboratorium dan silabus pembelajaran siswa.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
          <span>TKJ SMK Banjarasri</span>
          <span className="text-amber-400 font-mono">Role: GURU</span>
        </div>
      </div>
    </div>
  );
}
