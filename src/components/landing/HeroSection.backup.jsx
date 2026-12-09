import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import heroImage from "../../assets/images/pernikahan-dini.jpeg";
import logo from "../../assets/logo/simponi-logo.svg";
import iconReport from "../../assets/icons/report.svg";
import iconHeart from "../../assets/icons/heart.svg";
import iconMap from "../../assets/icons/map.svg";

function Count({ value = 0, duration = 900, className = "" }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let raf = null;
    const start = performance.now();
    const from = 0;
    const to = Number(value) || 0;
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const current = Math.floor(from + (to - from) * t);
      setCount(current);
      if (t < 1) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return <span className={className}>{count.toLocaleString()}</span>;
}

const HeroSection = () => {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-700 via-blue-600 to-cyan-500 pt-24 pb-12 sm:pt-28 sm:pb-20">
      <motion.img
        src={heroImage}
        alt="Pernikahan Dini"
        className="pointer-events-none absolute right-0 top-0 h-full w-full scale-105 object-cover opacity-20 lg:w-1/2 lg:opacity-30"
        {...(!reduce
          ? {
              animate: { x: [-12, 0, -12] },
              transition: { duration: 12, repeat: Infinity },
            }
          : {})}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-6">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <img src={logo} alt="SIMPONI" className="h-10 w-auto sm:h-12" />
          </Link>

          <div className="w-full">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/80 sm:text-sm">
              Lapor Cepat · Aman · Rahasia
            </h2>
            <h1 className="mt-2 text-2xl font-extrabold leading-tight text-white sm:mt-3 sm:text-4xl md:text-5xl lg:text-6xl">
              <span className="bg-gradient-to-r from-cyan-200 via-white to-yellow-200 bg-clip-text text-transparent">
                Sistem Informasi
              </span>
              <span className="mt-1 block text-cyan-100">
                Pelaporan dan Pelacakan Kasus
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:mt-4 sm:text-base">
              SIMPONI membantu warga melaporkan indikasi pernikahan dini dan
              menghubungkan kasus ke pendampingan yang sesuai. Tindakan cepat
              sangat membantu pendidikan, kesehatan, dan keselamatan anak.
            </p>

            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                to="/pelaporan"
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50 active:scale-[0.99] sm:w-auto sm:text-base"
              >
                Ajukan Laporan →
              </Link>
              <button
                type="button"
                className="w-full rounded-full border border-white/40 px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-white/10 active:scale-[0.99] sm:w-auto sm:text-base"
              >
                Lihat Data
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-3">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:col-span-2">
            <motion.div
              className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-xs"
              {...(!reduce
                ? {
                    whileHover: { scale: 1.03 },
                    transition: { type: "spring", stiffness: 260 },
                  }
                : {})}
            >
              <div className="flex items-center gap-3">
                <img
                  src={iconReport}
                  alt="report"
                  className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
                />
                <p className="text-xs leading-snug text-white/85 sm:text-sm">
                  Jumlah kasus terlapor (tahun berjalan)
                </p>
              </div>
              <p className="mt-2.5 text-xl font-bold text-white sm:text-2xl">
                <Count value={1250} />
              </p>
            </motion.div>

            <motion.div
              className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-xs"
              {...(!reduce
                ? {
                    whileHover: { scale: 1.03 },
                    transition: { type: "spring", stiffness: 260 },
                  }
                : {})}
            >
              <div className="flex items-center gap-3">
                <img
                  src={iconHeart}
                  alt="handled"
                  className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
                />
                <p className="text-xs leading-snug text-white/85 sm:text-sm">
                  Jumlah kasus tertangani/didampingi
                </p>
              </div>
              <p className="mt-2.5 text-xl font-bold text-white sm:text-2xl">
                <Count value={890} />
              </p>
            </motion.div>

            <motion.div
              className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-xs"
              {...(!reduce
                ? {
                    whileHover: { scale: 1.03 },
                    transition: { type: "spring", stiffness: 260 },
                  }
                : {})}
            >
              <div className="flex items-center gap-3">
                <img
                  src={iconMap}
                  alt="map"
                  className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
                />
                <p className="text-xs leading-snug text-white/85 sm:text-sm">
                  Sebaran wilayah (tertinggi)
                </p>
              </div>
              <p className="mt-2.5 text-xl font-bold text-white sm:text-2xl">
                Kab. X, Kab. Y
              </p>
            </motion.div>
          </div>

          <aside className="rounded-2xl border border-white/15 bg-white/10 p-4 text-white backdrop-blur-sm sm:p-5">
            <h3 className="text-base font-semibold">Apa itu Pernikahan Dini</h3>
            <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
              Pernikahan dini adalah pernikahan yang terjadi pada usia di bawah
              batas yang ditetapkan oleh hukum; pelaporan membantu intervensi
              dan perlindungan anak.
            </p>
            <hr className="my-3 border-white/15" />
            <h4 className="text-sm font-semibold sm:text-base">Dampak</h4>
            <ul className="ml-4 mt-2 list-disc space-y-1 text-xs text-white/85 sm:ml-5 sm:text-sm">
              <li>Kesehatan: risiko komplikasi kehamilan remaja</li>
              <li>Pendidikan: risiko putus sekolah</li>
              <li>Psikososial: tekanan dan stigma</li>
            </ul>
            <hr className="my-3 border-white/15" />
            <p className="text-[11px] leading-normal text-white/70 sm:text-xs">
              Sumber data: Dinas/Perda (contoh). Perbarui sumber pada produksi.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;