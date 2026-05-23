/**
 * ==========================================
 * MAIN APPLICATION: App.jsx
 * ==========================================
 * Berkas ini bertindak sebagai komposer/penyusun utama tata letak halaman dashboard.
 * Semua komponen UI disatukan di sini.
 * 
 * PEMBELAJARAN REACT UTAMA DI FILE INI:
 * 1. Sinkronisasi Dark Mode dengan LocalStorage via `useEffect`.
 * 2. Konsumsi data & aksi dari Custom Hook `usePokemon`.
 * 3. Conditional Rendering (Rendering Bersyarat) berdasarkan status data (Loading, Error, Sukses, Kosong).
 */

import React, { useState, useEffect } from 'react';
import { usePokemon } from './hooks/usePokemon';
import Navbar from './components/Navbar';
import SearchBox from './components/SearchBox';
import PokemonGrid from './components/PokemonGrid';
import PokemonCard from './components/PokemonCard';
import LoadingSkeleton from './components/LoadingSkeleton';
import ErrorState from './components/ErrorState';

export default function App() {
  // ----------------------------------------------------
  // 1. DARK MODE STATE & LOCAL STORAGE SYNC
  // ----------------------------------------------------
  
  // Menginisialisasi state dark mode.
  // Kita menggunakan fungsi inisialisasi malas (Lazy State Initialization)
  // untuk memeriksa preferensi tema yang tersimpan di LocalStorage saat aplikasi pertama kali dimuat.
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) return savedTheme === 'dark';
      // Fallback ke preferensi sistem operasi pengguna
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Sinkronisasi kelas HTML utama setiap kali status `isDarkMode` berubah.
  // Tailwind CSS menggunakan kelas `dark` pada tag `<html>` untuk mendeteksi Dark Mode.
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Handler fungsi untuk membalikkan nilai true/false pada dark mode state
  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  // ----------------------------------------------------
  // 2. KONSUMSI CUSTOM HOOK (usePokemon)
  // ----------------------------------------------------
  
  // Mengambil state dan fungsi yang diekspos oleh hook usePokemon
  const {
    filteredPokemon, // Daftar Pokémon yang telah disaring pencarian
    loading,         // Status muatan awal
    loadingMore,     // Status muatan load more
    error,           // Keterangan error
    searchTerm,      // Kata kunci pencarian
    setSearchTerm,   // Pengubah kata kunci pencarian
    loadMore,        // Pemicu pemuatan data tambahan
    retry            // Pemicu muat ulang dari awal
  } = usePokemon();

  return (
    // Background utama yang otomatis bertransisi mulus jika dark mode diaktifkan
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 flex flex-col">
      
      {/* 
        Header / Navbar
        Meneruskan isDarkMode & toggleDarkMode ke Navbar via PROPS
      */}
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      
      {/* Konten Utama Halaman */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Dashboard Intro */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white sm:text-3xl">
            Selamat Datang di PokéDan By Dandyskie 
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Cari dan telusuri daftar resmi Pokémon lengkap dengan elemen tipe dan statistik visual.
          </p>
        </div>

        {/* Search Box / Bar pencarian */}
        <div className="mb-10">
          <SearchBox value={searchTerm} onChange={setSearchTerm} />
        </div>

        {/* ----------------------------------------------------
          3. CONDITIONAL RENDERING HANDLERS (Rendering Bersyarat)
        ---------------------------------------------------- */}
        
        {/* KONDISI A: Terjadi Error Jaringan */}
        {error ? (
          <ErrorState message={error} onRetry={retry} />
        ) : 
        
        /* KONDISI B: Pemuatan Data Awal (First Load) sedang berjalan */
        loading && filteredPokemon.length === 0 ? (
          <PokemonGrid>
            {/* Tampilkan 12 skeleton card tiruan */}
            <LoadingSkeleton count={12} />
          </PokemonGrid>
        ) : 
        
        /* KONDISI C: Pencarian Pokémon Tidak Membuahkan Hasil (Search Not Found) */
        filteredPokemon.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-4xl">🔍</span>
            <h3 className="mt-4 text-base font-semibold text-slate-700 dark:text-slate-300">
              Pokémon Tidak Ditemukan
            </h3>
            <p className="mt-1.5 text-sm text-slate-400 dark:text-slate-500 max-w-xs mx-auto">
              Kami tidak menemukan Pokémon dengan kata kunci "{searchTerm}". Coba kata kunci lainnya!
            </p>
          </div>
        ) : (
          
          /* KONDISI D: Sukses Memuat Data Pokémon */
          <>
            {/* Grid Layout Penata Letak Kartu */}
            <PokemonGrid>
              {/* Iterasi array hasil pencarian dan render komponen kartu individual */}
              {filteredPokemon.map((pokemon) => (
                <PokemonCard key={pokemon.id} pokemon={pokemon} />
              ))}
              
              {/* 
                Pemuatan Tambahan (Load More):
                Jika tombol Load More ditekan, data tambahan sedang di-fetch.
                Kita render 4 loading skeleton tambahan di akhir grid untuk visual transisi premium.
              */}
              {loadingMore && <LoadingSkeleton count={4} />}
            </PokemonGrid>

            {/* 
              Tampilkan Tombol "Load More" Hanya Jika Pengguna TIDAK Sedang Melakukan Pencarian.
              Hal ini menyederhanakan alur navigasi dan menghindari kerancuan data.
            */}
            {!searchTerm && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={loadMore}
                  disabled={loadingMore} // Matikan tombol saat request sedang berlangsung
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 active:scale-95 disabled:pointer-events-none disabled:opacity-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                >
                  {loadingMore ? (
                    <>
                      {/* Animasi Ikon Putar (Spinner) */}
                      <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Memuat Lebih Banyak...
                    </>
                  ) : (
                    'Muat Lebih Banyak Pokémon'
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </main>
      
      {/* Footer Statis */}
      <footer className="border-t border-slate-200/50 dark:border-slate-800/40 bg-white py-6 dark:bg-slate-900/60 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 text-center text-xs text-slate-400 dark:text-slate-500 sm:px-6 lg:px-8">
          <p>© 2026 PokéDex. Proyek portfolio pemula React JS & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
