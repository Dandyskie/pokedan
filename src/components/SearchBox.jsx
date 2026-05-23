/**
 * ==========================================
 * COMPONENT: SearchBox.jsx
 * ==========================================
 * Input box pencarian Pokémon minimalis.
 * Menerapkan pola "Controlled Input" (input yang dikendalikan oleh state React).
 */

import React from 'react';

/**
 * SearchBox Component
 * 
 * @param {object} props
 * @param {string} props.value - Kata kunci pencarian saat ini dari parent state
 * @param {function} props.onChange - Fungsi callback untuk meng-update state pencarian saat user mengetik
 */
export default function SearchBox({ value, onChange }) {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Ikon Kaca Pembesar (Search Icon) - Diposisikan absolut di sisi kiri input */}
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 text-slate-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.604 10.604Z" />
        </svg>
      </div>
      
      {/* Input Pencarian */}
      <input
        type="text"
        value={value}
        // e.target.value mengambil karakter terbaru yang diketik pengguna
        onChange={(e) => onChange(e.target.value)}
        placeholder="Cari Pokémon berdasarkan nama..."
        className="block w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-10 text-sm text-slate-900 placeholder-slate-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400 transition-all duration-300"
      />

      {/* 
        Tombol Hapus Pencarian (Clear Button)
        Hanya tampil jika ada kata kunci pencarian yang terisi (Conditional Rendering).
      */}
      {value && (
        <button
          onClick={() => onChange('')} // Kosongkan input saat diklik
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors duration-200"
          aria-label="Clear Search"
        >
          {/* Ikon Silang (X Icon) */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
