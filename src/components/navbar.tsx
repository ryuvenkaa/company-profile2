"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { HeroNodes } from "@/components/hero-nodes";
import { BentoMaterialGrid } from "@/components/bento-material-card";
import { TerminalMockup } from "@/components/terminal-mockup";
import { useAudio } from "@/components/audio-provider";
import {
  ArrowRight,
  ArrowDownRight,
  ArrowUpRight,
  Layers,
  Sparkles,
  Server,
  Compass,
  Lock,
} from "lucide-react";

export default function HomePage() {
  const { playSound } = useAudio();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Floating Island Navbar */}
      <Navbar />

      <main className="relative z-10 pt-28 sm:pt-36 pb-16">
        {/* ===================================================================
            HERO SECTION
        ==================================================================== */}
        <section
          id="beranda"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="lg:col-span-7 flex flex-col items-start"
            >
              {/* Badge Atas */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-100 dark:bg-yellow-950/60 border border-yellow-300/80 dark:border-yellow-800/60 text-yellow-900 dark:text-yellow-300 text-xs font-bold mb-6">
                <Sparkles className="w-3.5 h-3.5 text-yellow-600 dark:text-yellow-400" />
                <span>PROGRAM KEAHLIAN SMK BANJARASRI</span>
              </div>

              {/* Headline Utama */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Belajar teknologi.{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Membangun masa depan.
                </span>
              </h1>

              {/* Sub-headline */}
              <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                Ruang belajar Teknik Komputer dan Jaringan untuk menjelajahi
                pemrograman web, server Linux, jaringan, dan Mikrotik secara
                praktis dan menyenangkan.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
                <a
                  href="#materi"
                  onClick={() => playSound("materials")}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm w-full sm:w-auto"
                >
                  <span>Jelajahi materi</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <Link
                  href="/tamu"
                  onClick={() => playSound("guest")}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-yellow-400 text-slate-900 hover:bg-yellow-300 transition-colors shadow-sm w-full sm:w-auto"
                >
                  <Compass className="w-4 h-4" />
                  <span>MASUK SEBAGAI TAMU</span>
                </Link>
              </div>

              {/* Akses terpisah Portal Akademik (Siswa, Guru, Admin) */}
              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Belajar praktik, siap menghadapi dunia digital.</span>
                </div>
                <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Lock className="w-3 h-3" />
                  <span>Portal Siswa, Guru &amp; Admin</span>
                </Link>
              </div>
            </motion.div>

            {/* Hero Right Visual (TKJ Connected Tech Nodes) */}
            <div className="lg:col-span-5">
              <HeroNodes />
            </div>
          </div>
        </section>

        {/* ===================================================================
            SEKSI 01 — TENTANG PROGRAM (#tentang)
        ==================================================================== */}
        <section
          id="tentang"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28 scroll-mt-24"
        >
          <div className="glass-card rounded-3xl p-8 sm:p-12 border border-slate-200 dark:border-slate-800 relative overflow-hidden">
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 mb-3">
              <Layers className="w-4 h-4" />
              <span>01 — TENTANG PROGRAM</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  Teknologi dipahami lewat pengalaman.
                </h2>
                <p className="mt-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  Di program keahlian TKJ, siswa belajar memahami cara kerja teknologi
                  dari sisi perangkat lunak hingga jaringan yang menghubungkannya.
                  Kurikulum didesain berbasis praktik langsung di laboratorium terpadu.
                </p>

                <div className="mt-6">
                  <a
                    href="#materi"
                    onClick={() => playSound("materials")}
                    className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 group"
                  >
                    <span>Kenali bidang yang dipelajari</span>
                    <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Kartu Statistik 04 & 01 */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <motion.div
                  whileHover={{ y: -3 }}
                  className="p-5 sm:p-6 rounded-2xl bg-blue-50/70 dark:bg-slate-800/80 border border-blue-200/80 dark:border-slate-700"
                >
                  <span className="text-3xl sm:text-4xl font-black font-mono text-blue-600 dark:text-blue-400">
                    04
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 mt-2">
                    Bidang Pembelajaran
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                    Backend, Linux Server, Jaringan &amp; Mikrotik terintegrasi.
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3 }}
                  className="p-5 sm:p-6 rounded-2xl bg-emerald-50/70 dark:bg-slate-800/80 border border-emerald-200/80 dark:border-slate-700"
                >
                  <span className="text-3xl sm:text-4xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                    01
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 mt-2">
                    Langkah Awal Karier
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                    Fondasi kuat untuk Network Engineer &amp; Web Developer.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SEKSI 02 — YANG DIPELAJARI / MATERI (#materi)
        ==================================================================== */}
        <section
          id="materi"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28 scroll-mt-24"
        >
          <div className="mb-10 sm:mb-12">
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 mb-2">
              <Compass className="w-4 h-4" />
              <span>02 — YANG DIPELAJARI</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
              Empat bidang. Banyak kemungkinan.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              Kenali kompetensi inti TKJ dan coba kuis interaktif{" "}
              <span className="font-bold text-slate-800 dark:text-slate-200">
                Uji Kemampuanmu!
              </span>{" "}
              di setiap kartu materi.
            </p>
          </div>

          <BentoMaterialGrid />
        </section>

        {/* ===================================================================
            SEKSI 03 — BELAJAR DENGAN PRAKTIK / KEGIATAN (#kegiatan)
        ==================================================================== */}
        <section
          id="kegiatan"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 scroll-mt-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 mb-2">
                <Server className="w-4 h-4" />
                <span>03 — BELAJAR DENGAN PRAKTIK</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
                Dari mencoba, menjadi mampu.
              </h2>

              <p className="mt-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                Portal TKJ menjadi tempat untuk mengikuti materi, melihat kegiatan,
                dan mencoba kuis belajar secara interaktif. Pengunjung dapat
                berkunjung sebagai tamu atau masuk sesuai akun masing-masing.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/tamu"
                  onClick={() => playSound("guest")}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
                >
                  <span>MASUK SEBAGAI TAMU</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <span>Portal Akademik</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <TerminalMockup />
            </div>
          </div>
        </section>
      </main>

      {/* ===================================================================
          FOOTER WEBSITE (LOGO RESMI + LINK YAYASAN + EASTER EGG HINT #1)
      ==================================================================== */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col gap-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-yayasan.jpg"
                alt="Logo Resmi Yayasan Tri Karya Pembangunan Banjarasri"
                className="w-8 h-8 object-contain shrink-0"
              />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                TKJ SMK Banjarasri &copy; {new Date().getFullYear()} — Semua hak cipta dilindungi.
              </span>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-center gap-1.5 text-center">
              <span>
                Informasi umum sekolah tersedia di website utama Yayasan Tri karya Pembangunan Banjarasri.
              </span>
              <a
                href="https://banjarasri.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-0.5"
              >
                Kunjungi website utama <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Easter Egg Hint #1 & Akses Admin/Guru/Siswa */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400 dark:text-slate-500">
            <p className="font-mono italic text-center sm:text-left">
              &ldquo;Curiosity is the key. Some secrets are hidden in plain sight.&rdquo;
            </p>
            <Link
              href="/login"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Login Siswa / Guru / Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
