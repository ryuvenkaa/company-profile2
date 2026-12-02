"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Trophy,
  RotateCcw,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
  Gamepad2,
} from "lucide-react";
import { MaterialQuiz } from "@/data/quizzes";
import { useAudio } from "./audio-provider";

interface QuizModalProps {
  quiz: MaterialQuiz | null;
  onClose: () => void;
}

export function QuizModal({ quiz, onClose }: QuizModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const { playSound } = useAudio();

  useEffect(() => {
    if (quiz) {
      setCurrentIndex(0);
      setSelectedOption(null);
      setScore(0);
      setFinished(false);
    }
  }, [quiz]);

  if (!quiz) return null;

  const totalQuestions = quiz.questions.length;
  const currentQuestion = quiz.questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = isAnswered && selectedOption === currentQuestion.correctIndex;
  const progressPercent = finished
    ? 100
    : Math.round(((currentIndex + (isAnswered ? 1 : 0)) / totalQuestions) * 100);

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
      playSound("quizCorrect");
    } else {
      playSound("quizWrong");
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      playSound("guest");
    }
  };

  const handleRestart = () => {
    playSound("quizStart");
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const finalPercent = Math.round((score / totalQuestions) * 100);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Kuis ${quiz.materialTitle}`}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Tutup kuis"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-2 mb-2 pr-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-950/60 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-800/50">
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>Uji Kemampuanmu!</span>
            </span>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              {quiz.categoryLabel}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white pr-6">
            {quiz.materialTitle}
          </h3>

          {/* Progress Bar */}
          <div className="mt-4 mb-6">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              <span>
                {finished
                  ? "Kuis Selesai!"
                  : `Soal ${currentIndex + 1} dari ${totalQuestions}`}
              </span>
              <span className="font-mono text-blue-600 dark:text-blue-400">
                Skor: {score}/{totalQuestions}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {!finished ? (
            <div className="space-y-4">
              {/* Pertanyaan */}
              <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
                {currentQuestion.question}
              </p>

              {/* Opsi Jawaban */}
              <div className="space-y-2.5">
                {currentQuestion.options.map((option, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQuestion.correctIndex;

                  let btnStyle =
                    "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200";

                  if (isAnswered) {
                    if (isThisCorrect) {
                      btnStyle =
                        "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200";
                    } else if (isThisSelected && !isThisCorrect) {
                      btnStyle =
                        "bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200";
                    } else {
                      btnStyle =
                        "bg-slate-50/50 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800 text-slate-400 dark:text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                          {letter}
                        </span>
                        <span>{option}</span>
                      </div>

                      {isAnswered && isThisCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      )}
                      {isAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Penjelasan setelah menjawab */}
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-1.5 ${
                    isCorrect
                      ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200"
                      : "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200"
                  }`}
                >
                  <p className="font-bold">
                    {isCorrect
                      ? "Nice! Jawabanmu benar!"
                      : "Ups, belum tepat. Coba pahami konsepnya sekali lagi!"}
                  </p>
                  <p className="text-xs leading-relaxed opacity-90">
                    {currentQuestion.explanation}
                  </p>
                </motion.div>
              )}

              {/* Tombol Lanjut */}
              {isAnswered && (
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    <span>
                      {currentIndex + 1 < totalQuestions
                        ? "Soal Berikutnya"
                        : "Lihat Hasil Akhir"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Halaman Hasil Akhir */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4 space-y-5"
            >
              <div className="w-16 h-16 rounded-2xl bg-yellow-100 dark:bg-yellow-950/60 text-yellow-600 dark:text-yellow-400 flex items-center justify-center mx-auto border border-yellow-200 dark:border-yellow-800">
                <Trophy className="w-8 h-8" />
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Skor Akhir Kamu
                </p>
                <p className="text-4xl font-black text-blue-600 dark:text-blue-400 mt-1">
                  {finalPercent}%
                </p>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-1">
                  Benar {score} dari {totalQuestions} soal
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <Sparkles className="w-4 h-4 text-emerald-500 inline mr-1.5" />
                {finalPercent >= 75
                  ? "Keren! Kamu sudah menguasai konsep dasar materi ini dengan sangat baik!"
                  : "Bagus sudah mencoba! Yuk baca ringkasan materinya sebentar lalu ulangi kuisnya."}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ulangi Kuis</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
