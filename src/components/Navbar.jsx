/**
 * ==========================================
 * COMPONENT: Navbar.jsx
 * ==========================================
 * Komponen pembungkus navigasi atas (Header).
 * Bersifat responsif, sticky (menempel di atas saat discroll),
 * dan menyediakan interaksi untuk mengubah tema gelap/terang.
 */

import React from 'react';

/**
 * Navbar Component
 * 
 * @param {object} props - Properti yang dikirim oleh App.jsx
 * @param {boolean} props.isDarkMode - State penunjuk apakah tema gelap sedang aktif
 * @param {function} props.toggleDarkMode - Fungsi callback untuk mengubah state tema gelap
 */
export default function Navbar({ isDarkMode, toggleDarkMode }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/80 transition-colors duration-300">
      {/* 
        Container dengan pembatasan lebar maksimal (max-w-7xl) dan padding responsif.
        Ini memastikan header sejajar dengan isi konten grid di bawahnya.
      */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Sisi Kiri: Identitas Proyek / Logo */}
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">⚡</span>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Poké<span className="text-indigo-600 dark:text-indigo-400">Dan</span>
          </h1>
        </div>
        
        {/* Sisi Kanan: Tombol Pengubah Tema (Dark Mode Switcher) */}
        <button
          onClick={toggleDarkMode}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700/80 transition-all duration-300"
          aria-label="Toggle Dark Mode"
        >
          {isDarkMode ? (
            // Ikon Matahari (Tampil saat Dark Mode Aktif)
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 animate-pulse">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M3 12h2.25m13.5 0H21M5.757 5.757l1.591 1.591m9.193 9.193l1.591 1.591M5.757 18.243l1.591-1.591m9.193-9.193l1.591-1.591M12 18.75a6.75 6.75 0 1 0 0-13.5 6.75 6.75 0 0 0 0 13.5Z" />
            </svg>
          ) : (
            // Ikon Bulan (Tampil saat Light Mode Aktif)
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
