"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, Compass, Lock, MapPin, ShieldCheck } from "lucide-react";
import { BentoMaterialGrid } from "@/components/bento-material-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { AudioControls } from "@/components/audio-controls";
import { useAudio } from "@/components/audio-provider";

const publicActivities = [
  {
    id: "pub-1",
    title: "Praktikum Topologi Jaringan & Subnetting IPv4",
    description:
      "Pengujian konektivitas antarlab dengan pembagian subnet IP statis dan analisis paket.",
    date: "Senin, Lab TKJ 1",
    category: "Praktik Lab",
    location: "Lab TKJ 1 - SMK Banjarasri",
  },
  {
    id: "pub-2",
    title: "Workshop Konfigurasi RouterOS MikroTik",
    description:
      "Pengenalan RouterBOARD, konfigurasi hotspot login page sekolah, dan manajemen bandwidth.",
    date: "Rabu, Lab Jaringan",
    category: "Workshop",
    location: "Lab Jaringan & Server",
  },
  {
    id: "pub-3",
    title: "Deploy Web Application & Nginx di Ubuntu Server",
    description:
      "Implementasi aplikasi web sekolah pada server lokal Linux dengan konfigurasi reverse proxy.",
    date: "Jumat, Lab Utama",
    category: "Proyek Siswa",
    location: "Lab Komputer Utama",
  },
];

export default function TamuPage() {
  const { playSound } = useAudio();

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100">
      {/* Header Portal Tamu */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              onClick={() => playSound("home")}
              className="flex items-center gap-2.5"
            >
              <img
                src="/images/logo-yayasan.jpg"
                alt="Logo Resmi Yayasan Tri Karya Pembangunan Banjarasri"
                className="w-8 h-8 object-contain shrink-0"
              />
              <span className="text-sm font-extrabold tracking-tight hidden sm:inline">
                TKJ BANJARASRI
              </span>
            </Link>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-yellow-100 dark:bg-yellow-950/60 text-yellow-900 dark:text-yellow-300 border border-yellow-300/70 dark:border-yellow-800">
              <Compass className="w-3 h-3" />
              <span>Mode Pengunjung Tamu</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <AudioControls />
            <ThemeToggle />
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Portal Siswa / Guru</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* Banner Selamat Datang Tamu */}
        <section className="rounded-3xl p-6 sm:p-8 bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <Link
              href="/"
              onClick={() => playSound("home")}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Beranda</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Selamat Datang di Ruang Belajar Tamu!
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              Sebagai pengunjung tamu, kamu bebas menjelajahi 4 bidang kompetensi TKJ,
              mencoba kuis interaktif <span className="font-bold">Uji Kemampuanmu!</span>,
              dan melihat jadwal kegiatan lab secara terbuka.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Akses Publik Aman — Tanpa Hak Administrator</span>
            </div>
          </div>

          <Link
            href="/login"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-slate-900 text-white dark:bg-blue-600 hover:opacity-90 transition-opacity"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Login Siswa / Guru / Admin</span>
          </Link>
        </section>

        {/* Seksi Materi & Kuis */}
        <section>
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Materi &amp; Kuis Pembelajaran TKJ
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Klik tombol &ldquo;Uji Kemampuanmu!&rdquo; pada kartu mana saja untuk mulai bermain sambil belajar.
            </p>
          </div>
          <BentoMaterialGrid />
        </section>

        {/* Seksi Agenda Lab Publik */}
        <section>
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Agenda Praktikum Laboratorium
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Gambaran kegiatan praktik rutin siswa jurusan TKJ SMK Banjarasri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {publicActivities.map((act) => (
              <div
                key={act.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                      {act.category}
                    </span>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {act.date}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {act.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {act.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>{act.location}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
