/**
 * ==========================================
 * COMPONENT: ErrorState.jsx
 * ==========================================
 * Komponen yang ditampilkan jika terjadi kegagalan fetching (misal: internet putus).
 * Desainnya bersahabat bagi pengguna dengan ikon peringatan dan tombol "Coba Lagi".
 */

import React from 'react';

/**
 * ErrorState Component
 * 
 * @param {object} props
 * @param {string} props.message - Pesan kesalahan/error dari state utama
 * @param {function} props.onRetry - Fungsi callback untuk me-restart proses fetch dari awal
 */
export default function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50/50 p-8 text-center dark:border-red-950/30 dark:bg-red-950/10 max-w-md mx-auto my-8 transition-all duration-300">
      
      {/* Ikon Tanda Seru Merah (Warning Icon) */}
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
        </svg>
      </div>
      
      {/* Pesan Judul */}
      <h3 className="text-base font-semibold text-red-800 dark:text-red-400 mb-2">
        Koneksi Bermasalah
      </h3>
      
      {/* Detail Pesan Error */}
      <p className="text-sm text-red-600/80 dark:text-red-400/70 mb-5 leading-relaxed">
        {message || 'Gagal memuat data dari PokéAPI. Silakan periksa koneksi internet Anda.'}
      </p>

      {/* 
        Tombol Coba Lagi (Retry Button)
        Memicu callback `onRetry` yang diwariskan dari App.jsx
      */}
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-500 active:scale-95 transition-all duration-200 focus:outline-none"
      >
        Coba Lagi
      </button>
    </div>
  );
}
