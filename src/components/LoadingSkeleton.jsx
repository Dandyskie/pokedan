/**
 * ==========================================
 * COMPONENT: LoadingSkeleton.jsx
 * ==========================================
 * Komponen penampil kartu tiruan (skeleton) saat data sedang dimuat.
 * Memberikan visual feedback yang interaktif berupa efek denyut (pulse shimmer).
 * Desain kartu tiruan dibuat persis menyerupai PokemonCard asli agar tidak terjadi lonjakan tata letak.
 */

import React from 'react';

/**
 * LoadingSkeleton Component
 * 
 * @param {object} props
 * @param {number} props.count - Jumlah kartu tiruan yang ingin di-render ke layar (default: 8)
 */
export default function LoadingSkeleton({ count = 8 }) {
  return (
    <>
      {/* 
        Membuat array tiruan sebanyak `count` untuk di-render menjadi list skeleton.
        Array.from({ length: count }) membuat array kosong yang bisa di-loop menggunakan `.map()`.
      */}
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-800/50"
        >
          {/* ID Placeholder: garis abu-abu mini */}
          <div className="self-start h-4 w-12 rounded bg-slate-100 dark:bg-slate-700/80 animate-pulse mb-4"></div>
          
          {/* Image Circle Placeholder: lingkaran abu-abu besar */}
          <div className="h-32 w-32 rounded-full bg-slate-100 dark:bg-slate-700/80 animate-pulse mb-4"></div>
          
          {/* Title Placeholder: kotak panjang sedang */}
          <div className="h-5 w-24 rounded bg-slate-100 dark:bg-slate-700/80 animate-pulse mb-3"></div>
          
          {/* Types Pill Placeholder: dua kapsul mini menyamping */}
          <div className="flex gap-2 mt-2">
            <div className="h-6 w-14 rounded-full bg-slate-100 dark:bg-slate-700/80 animate-pulse"></div>
            <div className="h-6 w-14 rounded-full bg-slate-100 dark:bg-slate-700/80 animate-pulse"></div>
          </div>
        </div>
      ))}
    </>
  );
}
