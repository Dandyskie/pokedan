# Pokédex Modern & Minimalis Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun website daftar Pokémon (PokéDex) modern, responsif, minimalis, dan hemat performa dengan React, Fetch API bawaan, dan Tailwind CSS.

**Architecture:** Memisahkan data-fetching dan state management ke dalam custom hook (`usePokemon.js`), menggunakan *pure functional components* dengan props satu arah, serta memisahkan styling dinamis tipe Pokémon ke helper utilities.

**Tech Stack:** React 18+, Vite, Tailwind CSS v3+, JavaScript ES6+ (Async/Await, Promise.all, LocalStorage).

---

## Rencana File dan Tanggung Jawab

| File | Tanggung Jawab |
|---|---|
| `package.json` | Konfigurasi dependensi proyek (React, Vite, Tailwind CSS, Autoprefixer, PostCSS) |
| `vite.config.js` | Konfigurasi bundler Vite |
| `tailwind.config.js` | Konfigurasi Tailwind CSS termasuk support dark mode menggunakan class |
| `postcss.config.js` | Konfigurasi prosesor CSS |
| `index.html` | Entry HTML statis, menyertakan metadata SEO dan root element |
| `src/main.jsx` | File entry point React untuk me-render `<App />` ke DOM |
| `src/index.css` | Entry point CSS Tailwind dengan custom fonts dan dark mode smooth transitions |
| `src/utils/pokemonUtils.js` | Helper untuk format ID Pokémon (misal: `#001`) dan penentu kelas Tailwind untuk background & teks tipe Pokémon |
| `src/hooks/usePokemon.js` | Custom Hook yang mengelola Fetch API, pagination offset, local filtering search, dan states (loading, error, list) |
| `src/components/Navbar.jsx` | Header responsive dengan logo minimalis dan toggle Dark Mode |
| `src/components/SearchBox.jsx` | Input box search dengan ikon pembersih dan transisi halus |
| `src/components/LoadingSkeleton.jsx` | Animasi shimmer skeleton card untuk visual loading yang premium |
| `src/components/ErrorState.jsx` | Feedback error yang user-friendly lengkap dengan tombol "Try Again" |
| `src/components/PokemonCard.jsx` | Kartu detail Pokémon dengan hover lift-up, info tipe pastel, dan rendering artwork resolusi tinggi |
| `src/components/PokemonGrid.jsx` | Kontainer pembungkus card grid dengan layout responsif |
| `src/App.jsx` | Komposer halaman utama menyusun Navbar, SearchBox, Grid, dan tombol Load More |

---

## Detail Rencana Tugas

### Task 1: Inisialisasi Proyek & Dependency Setup

Menyiapkan berkas konfigurasi build, instalasi dependensi, dan entry HTML dasar agar proyek dapat dijalankan di localhost.

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `index.html`

- [ ] **Step 1: Buat berkas package.json**
  Buat file `package.json` yang berisi dependensi utama (React 18, Tailwind CSS, PostCSS, Autoprefixer, dan Vite).
  
  ```json
  {
    "name": "api-pokedex",
    "private": true,
    "version": "1.0.0",
    "type": "module",
    "scripts": {
      "dev": "vite",
      "build": "vite build",
      "preview": "vite preview"
    },
    "dependencies": {
      "react": "^18.3.1",
      "react-dom": "^18.3.1"
    },
    "devDependencies": {
      "@types/react": "^18.3.3",
      "@types/react-dom": "^18.3.0",
      "@vitejs/plugin-react": "^4.3.1",
      "autoprefixer": "^10.4.19",
      "postcss": "^8.4.38",
      "tailwindcss": "^3.4.4",
      "vite": "^5.3.1"
    }
  }
  ```

- [ ] **Step 2: Buat berkas konfigurasi Vite (`vite.config.js`)**
  Konfigurasikan plugin React di Vite.

  ```javascript
  import { defineConfig } from 'vite';
  import react from '@vitejs/plugin-react';

  export default defineConfig({
    plugins: [react()],
    server: {
      port: 3000,
      open: true
    }
  });
  ```

- [ ] **Step 3: Buat berkas postcss.config.js**
  Aktifkan Tailwind CSS dan Autoprefixer pada level CSS builder.

  ```javascript
  export default {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  }
  ```

- [ ] **Step 4: Buat berkas tailwind.config.js**
  Konfigurasikan jalur pencarian content utilitas dan aktifkan fitur dark mode berbasis class.

  ```javascript
  /** @type {import('tailwindcss').Config} */
  export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
      extend: {
        fontFamily: {
          sans: ['Inter', 'system-ui', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }
  ```

- [ ] **Step 5: Buat berkas index.html**
  Siapkan kerangka HTML semantik dengan font Google "Inter", meta tag responsif, title, dan root element.

  ```html
  <!doctype html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="A beautiful minimalist PokéDex built with React and Tailwind CSS." />
      <title>PokéDex — Modern Minimalist Pokémon List</title>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    </head>
    <body class="bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300 antialiased font-sans">
      <div id="root"></div>
      <script type="module" src="/src/main.jsx"></script>
    </body>
  </html>
  ```

- [ ] **Step 6: Jalankan instalasi dependensi via npm**
  Instal dependensi untuk memastikan berkas konfigurasi valid.
  Run: `npm install`
  Expected: Pemasangan selesai tanpa error.

---

### Task 2: Setup CSS Global & Entry Styling

Mengintegrasikan Tailwind CSS directives dan menambahkan rules transisi transisi halus untuk Dark Mode.

**Files:**
- Create: `src/index.css`

- [ ] **Step 1: Buat berkas `src/index.css`**
  Tulis kode directives Tailwind dasar dan tambahkan styling custom global untuk scrollbar minimalist serta global smooth transitions.

  ```css
  @tailwind base;
  @tailwind components;
  @tailwind utilities;

  @layer base {
    html {
      scroll-behavior: smooth;
    }
    
    /* Scrollbar modern minimalis */
    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      @apply bg-slate-50 dark:bg-slate-900;
    }
    ::-webkit-scrollbar-thumb {
      @apply bg-slate-200 dark:bg-slate-800 rounded-full border-2 border-transparent;
    }
    ::-webkit-scrollbar-thumb:hover {
      @apply bg-slate-300 dark:bg-slate-700;
    }
  }

  /* Micro-animation pulse skeletal */
  @keyframes shimmer {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
  }

  .shimmer-effect {
    background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }

  .dark .shimmer-effect {
    background: linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }
  ```

---

### Task 3: Helper & Utilities

Membuat helper utility untuk memformat ID Pokémon menjadi format 3 digit (misal: `#009`) dan fungsi pemetaan warna tipe Pokémon.

**Files:**
- Create: `src/utils/pokemonUtils.js`

- [ ] **Step 1: Buat berkas `src/utils/pokemonUtils.js`**
  Tulis helper untuk formatting dan style pemetaan warna agar component bebas dari if-else yang menumpuk.

  ```javascript
  /**
   * Mengonversi nomor ID Pokémon menjadi format string 3 digit.
   * Contoh: 7 -> "#007", 25 -> "#025", 150 -> "#150"
   * @param {number|string} id 
   * @returns {string}
   */
  export const formatPokemonId = (id) => {
    return `#${String(id).padStart(3, '0')}`;
  };

  /**
   * Mengembalikan kelas warna Tailwind CSS (background, teks, border)
   * berdasarkan tipe Pokémon. Menggunakan warna pastel modern.
   * @param {string} type 
   * @returns {object} { bgClass, textClass, darkBgClass, darkTextClass }
   */
  export const getPokemonTypeColors = (type) => {
    const cleanType = type.toLowerCase();
    
    const typeColorMap = {
      grass: {
        bg: 'bg-emerald-50',
        text: 'text-emerald-600 border-emerald-100',
        darkBg: 'dark:bg-emerald-950/30',
        darkText: 'dark:text-emerald-400 dark:border-emerald-900/30'
      },
      fire: {
        bg: 'bg-red-50',
        text: 'text-red-600 border-red-100',
        darkBg: 'dark:bg-red-950/30',
        darkText: 'dark:text-red-400 dark:border-red-900/30'
      },
      water: {
        bg: 'bg-blue-50',
        text: 'text-blue-600 border-blue-100',
        darkBg: 'dark:bg-blue-950/30',
        darkText: 'dark:text-blue-400 dark:border-blue-900/30'
      },
      bug: {
        bg: 'bg-lime-50',
        text: 'text-lime-600 border-lime-100',
        darkBg: 'dark:bg-lime-950/30',
        darkText: 'dark:text-lime-400 dark:border-lime-900/30'
      },
      normal: {
        bg: 'bg-slate-100',
        text: 'text-slate-600 border-slate-200',
        darkBg: 'dark:bg-slate-800',
        darkText: 'dark:text-slate-300 dark:border-slate-700'
      },
      electric: {
        bg: 'bg-amber-50',
        text: 'text-amber-600 border-amber-100',
        darkBg: 'dark:bg-amber-950/30',
        darkText: 'dark:text-amber-400 dark:border-amber-900/30'
      },
      poison: {
        bg: 'bg-purple-50',
        text: 'text-purple-600 border-purple-100',
        darkBg: 'dark:bg-purple-950/30',
        darkText: 'dark:text-purple-400 dark:border-purple-900/30'
      },
      ground: {
        bg: 'bg-orange-50',
        text: 'text-orange-600 border-orange-100',
        darkBg: 'dark:bg-orange-950/30',
        darkText: 'dark:text-orange-400 dark:border-orange-900/30'
      },
      fairy: {
        bg: 'bg-pink-50',
        text: 'text-pink-600 border-pink-100',
        darkBg: 'dark:bg-pink-950/30',
        darkText: 'dark:text-pink-400 dark:border-pink-900/30'
      },
      fighting: {
        bg: 'bg-rose-50',
        text: 'text-rose-600 border-rose-100',
        darkBg: 'dark:bg-rose-950/30',
        darkText: 'dark:text-rose-400 dark:border-rose-900/30'
      },
      psychic: {
        bg: 'bg-fuchsia-50',
        text: 'text-fuchsia-600 border-fuchsia-100',
        darkBg: 'dark:bg-fuchsia-950/30',
        darkText: 'dark:text-fuchsia-400 dark:border-fuchsia-900/30'
      },
      rock: {
        bg: 'bg-stone-100',
        text: 'text-stone-600 border-stone-200',
        darkBg: 'dark:bg-stone-800',
        darkText: 'dark:text-stone-300 dark:border-stone-700'
      },
      ghost: {
        bg: 'bg-indigo-50',
        text: 'text-indigo-600 border-indigo-100',
        darkBg: 'dark:bg-indigo-950/30',
        darkText: 'dark:text-indigo-400 dark:border-indigo-900/30'
      },
      ice: {
        bg: 'bg-cyan-50',
        text: 'text-cyan-600 border-cyan-100',
        darkBg: 'dark:bg-cyan-950/30',
        darkText: 'dark:text-cyan-400 dark:border-cyan-900/30'
      },
      dragon: {
        bg: 'bg-violet-50',
        text: 'text-violet-600 border-violet-100',
        darkBg: 'dark:bg-violet-950/30',
        darkText: 'dark:text-violet-400 dark:border-violet-900/30'
      }
    };

    return typeColorMap[cleanType] || {
      bg: 'bg-gray-50',
      text: 'text-gray-600 border-gray-100',
      darkBg: 'dark:bg-gray-800',
      darkText: 'dark:text-gray-300 dark:border-gray-700'
    };
  };
  ```

---

### Task 4: Custom React Hook (`usePokemon.js`)

Membungkus logika penarikan data secara asinkron dari PokéAPI dengan error handling, pagination offset, loading status, dan client-side searching.

**Files:**
- Create: `src/hooks/usePokemon.js`

- [ ] **Step 1: Buat berkas `src/hooks/usePokemon.js`**
  Implementasikan logika Fetch API dua tingkat dengan `Promise.all` dan penanganan query pencarian.

  ```javascript
  import { useState, useEffect, useCallback } from 'react';

  export const usePokemon = () => {
    const [pokemonList, setPokemonList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState(null);
    const [offset, setOffset] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const limit = 20;

    const fetchPokemon = useCallback(async (currentOffset, isInitial = false) => {
      if (isInitial) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);

      try {
        // TAHAP 1: Ambil daftar nama & URL Pokémon dasar
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${currentOffset}`
        );

        if (!response.ok) {
          throw new Error('Gagal mengambil data dari server PokéAPI.');
        }

        const data = await response.json();
        
        // TAHAP 2: Fetch detail masing-masing Pokémon secara paralel
        const detailPromises = data.results.map(async (item) => {
          const detailRes = await fetch(item.url);
          if (!detailRes.ok) {
            throw new Error(`Gagal mengambil detail untuk Pokémon: ${item.name}`);
          }
          const detailData = await detailRes.json();
          
          return {
            id: detailData.id,
            name: detailData.name,
            image: detailData.sprites.other['official-artwork'].front_default || detailData.sprites.front_default,
            types: detailData.types.map((t) => t.type.name),
            height: detailData.height,
            weight: detailData.weight
          };
        });

        const newPokemonDetails = await Promise.all(detailPromises);

        setPokemonList((prev) => {
          // Menghindari duplikasi data jika trigger dobel terjadi
          const existingIds = new Set(prev.map((p) => p.id));
          const uniqueNew = newPokemonDetails.filter((p) => !existingIds.has(p.id));
          return [...prev, ...uniqueNew];
        });
      } catch (err) {
        setError(err.message || 'Terjadi kesalahan saat memuat Pokémon.');
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    }, []);

    // Efek untuk memicu pengambilan data saat offset berubah
    useEffect(() => {
      fetchPokemon(offset, offset === 0);
    }, [offset, fetchPokemon]);

    // Fungsi loadMore
    const loadMore = () => {
      if (!loading && !loadingMore) {
        setOffset((prev) => prev + limit);
      }
    };

    // Fungsi retry untuk memuat ulang jika gagal
    const retry = () => {
      setOffset(0);
      setPokemonList([]);
      fetchPokemon(0, true);
    };

    // Saring list Pokémon berdasarkan input search (Client-Side Filtering)
    const filteredPokemon = pokemonList.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return {
      pokemonList,
      filteredPokemon,
      loading,
      loadingMore,
      error,
      searchTerm,
      setSearchTerm,
      loadMore,
      retry
    };
  };
  ```

---

### Task 5: Reusable UI Components (Navbar, SearchBox, LoadingSkeleton, ErrorState)

Membuat unit-unit komponen UI mandiri dengan prop satu arah yang rapi.

**Files:**
- Create: `src/components/Navbar.jsx`
- Create: `src/components/SearchBox.jsx`
- Create: `src/components/LoadingSkeleton.jsx`
- Create: `src/components/ErrorState.jsx`

- [ ] **Step 1: Buat komponen `Navbar.jsx`**
  Rancang navbar responsive yang rapi, minimalis, dan memiliki tombol switch tema gelap (dark mode).

  ```jsx
  import React from 'react';

  export default function Navbar({ isDarkMode, toggleDarkMode }) {
    return (
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/80 transition-colors duration-300">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">⚡</span>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Poké<span className="text-indigo-600 dark:text-indigo-400">Dex</span>
            </h1>
          </div>
          
          <button
            onClick={toggleDarkMode}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700/80 transition-all duration-300"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? (
              // Icon Matahari (Sun)
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 animate-pulse">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M3 12h2.25m13.5 0H21M5.757 5.757l1.591 1.591m9.193 9.193l1.591 1.591M5.757 18.243l1.591-1.591m9.193-9.193l1.591-1.591M12 18.75a6.75 6.75 0 1 0 0-13.5 6.75 6.75 0 0 0 0 13.5Z" />
              </svg>
            ) : (
              // Icon Bulan (Moon)
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
              </svg>
            )}
          </button>
        </div>
      </header>
    );
  }
  ```

- [ ] **Step 2: Buat komponen `SearchBox.jsx`**
  Rancang input pencarian minimalist dengan ikon SVG dan tombol pembersih (Clear) terintegrasi.

  ```jsx
  import React from 'react';

  export default function SearchBox({ value, onChange }) {
    return (
      <div className="relative w-full max-w-md mx-auto">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 text-slate-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.604 10.604Z" />
          </svg>
        </div>
        
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Cari Pokémon berdasarkan nama..."
          className="block w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-10 text-sm text-slate-900 placeholder-slate-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400 transition-all duration-300"
        />

        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors duration-200"
            aria-label="Clear Search"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    );
  }
  ```

- [ ] **Step 3: Buat komponen `LoadingSkeleton.jsx`**
  Membuat skeleton loader dengan layout yang identik dengan PokemonCard menggunakan efek denyut `animate-pulse` dan shimmer linear-gradient CSS.

  ```jsx
  import React from 'react';

  export default function LoadingSkeleton({ count = 8 }) {
    return (
      <>
        {Array.from({ length: count }).map((_, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-800/50"
          >
            {/* ID Skeleton */}
            <div className="self-start h-4 w-12 rounded bg-slate-100 dark:bg-slate-700/80 animate-pulse mb-4"></div>
            
            {/* Image Circle Skeleton */}
            <div className="h-32 w-32 rounded-full bg-slate-100 dark:bg-slate-700/80 animate-pulse mb-4"></div>
            
            {/* Title Skeleton */}
            <div className="h-5 w-24 rounded bg-slate-100 dark:bg-slate-700/80 animate-pulse mb-3"></div>
            
            {/* Types Pill Skeleton */}
            <div className="flex gap-2 mt-2">
              <div className="h-6 w-14 rounded-full bg-slate-100 dark:bg-slate-700/80 animate-pulse"></div>
              <div className="h-6 w-14 rounded-full bg-slate-100 dark:bg-slate-700/80 animate-pulse"></div>
            </div>
          </div>
        ))}
      </>
    );
  }
  ```

- [ ] **Step 4: Buat komponen `ErrorState.jsx`**
  Rancang visual feedback ramah jika kegagalan memuat data terjadi karena kegagalan jaringan atau server down.

  ```jsx
  import React from 'react';

  export default function ErrorState({ message, onRetry }) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50/50 p-8 text-center dark:border-red-950/30 dark:bg-red-950/10 max-w-md mx-auto my-8 transition-all duration-300">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
        </div>
        
        <h3 className="text-base font-semibold text-red-800 dark:text-red-400 mb-2">
          Koneksi Bermasalah
        </h3>
        
        <p className="text-sm text-red-600/80 dark:text-red-400/70 mb-5 leading-relaxed">
          {message || 'Gagal memuat data dari PokéAPI. Silakan periksa koneksi internet Anda.'}
        </p>

        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-500 active:scale-95 transition-all duration-200 focus:outline-none"
        >
          Coba Lagi
        </button>
      </div>
    );
  }
  ```

---

### Task 6: Pokédex Components & App Main Composer

Membuat representasi kartu Pokémon, grid penampung, file masuk App utama, dan entry point main.jsx.

**Files:**
- Create: `src/components/PokemonCard.jsx`
- Create: `src/components/PokemonGrid.jsx`
- Modify: `src/App.jsx`
- Create: `src/main.jsx`

- [ ] **Step 1: Buat komponen `PokemonCard.jsx`**
  Rancang kartu Pokémon minimalis berestetika premium modern dengan gambar bayangan, text styling yang rapi, dan badge tipe pastel dinamis.

  ```jsx
  import React from 'react';
  import { formatPokemonId, getPokemonTypeColors } from '../utils/pokemonUtils';

  export default function PokemonCard({ pokemon }) {
    return (
      <article className="group relative flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:-translate-y-1.5 hover:border-indigo-400/30 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-800/40 dark:hover:border-slate-700 dark:hover:bg-slate-800/70 transition-all duration-300 ease-out">
        {/* ID Pokémon (Monospace) */}
        <span className="self-start font-mono text-xs font-semibold tracking-wider text-slate-400 dark:text-slate-500">
          {formatPokemonId(pokemon.id)}
        </span>
        
        {/* Gambar Pokémon dengan fallback loading */}
        <div className="relative my-4 flex h-32 w-32 items-center justify-center rounded-full bg-slate-50/50 p-2 dark:bg-slate-900/30 group-hover:scale-105 transition-transform duration-300">
          {pokemon.image ? (
            <img
              src={pokemon.image}
              alt={pokemon.name}
              loading="lazy"
              className="h-full w-full object-contain drop-shadow-md"
            />
          ) : (
            <span className="text-xs text-slate-300 dark:text-slate-600">No Image</span>
          )}
        </div>
        
        {/* Nama Pokémon */}
        <h2 className="text-base font-bold capitalize tracking-tight text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
          {pokemon.name}
        </h2>
        
        {/* Tipe Pokémon (Badge Pastel) */}
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {pokemon.types.map((type) => {
            const colors = getPokemonTypeColors(type);
            return (
              <span
                key={type}
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${colors.bg} ${colors.text} ${colors.darkBg} ${colors.darkText}`}
              >
                {type}
              </span>
            );
          })}
        </div>
      </article>
    );
  }
  ```

- [ ] **Step 2: Buat komponen `PokemonGrid.jsx`**
  Rancang grid penata letak responsif.

  ```jsx
  import React from 'react';

  export default function PokemonGrid({ children }) {
    return (
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {children}
      </section>
    );
  }
  ```

- [ ] **Step 3: Edit/Buat berkas `src/App.jsx`**
  Buat layout komposer utama dengan toggle dark mode menggunakan React state tersimpan di LocalStorage, search bar filter, grid renderer, loading, error states, dan load more.

  ```jsx
  import React, { useState, useEffect } from 'react';
  import { usePokemon } from './hooks/usePokemon';
  import Navbar from './components/Navbar';
  import SearchBox from './components/SearchBox';
  import PokemonGrid from './components/PokemonGrid';
  import PokemonCard from './components/PokemonCard';
  import LoadingSkeleton from './components/LoadingSkeleton';
  import ErrorState from './components/ErrorState';

  export default function App() {
    // 1. Dark Mode state terintegrasi LocalStorage
    const [isDarkMode, setIsDarkMode] = useState(() => {
      if (typeof window !== 'undefined') {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) return savedTheme === 'dark';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
      }
      return false;
    });

    // Sinkronisasi kelas HTML saat theme berganti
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

    const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

    // 2. Gunakan Custom Hook usePokemon
    const {
      filteredPokemon,
      loading,
      loadingMore,
      error,
      searchTerm,
      setSearchTerm,
      loadMore,
      retry
    } = usePokemon();

    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 flex flex-col">
        {/* Header / Navbar */}
        <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
        
        {/* Main Content Area */}
        <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          
          {/* Dashboard Intro */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white sm:text-3xl">
              Selamat Datang di PokéDex
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Cari dan telusuri daftar resmi Pokémon lengkap dengan elemen tipe dan statistik visual.
            </p>
          </div>

          {/* Search Box */}
          <div className="mb-10">
            <SearchBox value={searchTerm} onChange={setSearchTerm} />
          </div>

          {/* Core States Handling */}
          {error ? (
            <ErrorState message={error} onRetry={retry} />
          ) : loading && filteredPokemon.length === 0 ? (
            /* First Loading Skeleton */
            <PokemonGrid>
              <LoadingSkeleton count={12} />
            </PokemonGrid>
          ) : filteredPokemon.length === 0 ? (
            /* Search Not Found State */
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
            /* Pokémon Grid rendering */
            <>
              <PokemonGrid>
                {filteredPokemon.map((pokemon) => (
                  <PokemonCard key={pokemon.id} pokemon={pokemon} />
                ))}
                
                {/* Append loadMore Loading Skeletons */}
                {loadingMore && <LoadingSkeleton count={4} />}
              </PokemonGrid>

              {/* Load More Button Section */}
              {!searchTerm && (
                <div className="mt-12 flex justify-center">
                  <button
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 active:scale-95 disabled:pointer-events-none disabled:opacity-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  >
                    {loadingMore ? (
                      <>
                        {/* Spinner icon */}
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
        
        {/* Footer statis */}
        <footer className="border-t border-slate-200/50 dark:border-slate-800/40 bg-white py-6 dark:bg-slate-900/60 transition-colors duration-300">
          <div className="mx-auto max-w-7xl px-4 text-center text-xs text-slate-400 dark:text-slate-500 sm:px-6 lg:px-8">
            <p>© 2026 PokéDex. Proyek portfolio pemula React JS & Tailwind CSS.</p>
          </div>
        </footer>
      </div>
    );
  }
  ```

- [ ] **Step 4: Buat berkas `src/main.jsx`**
  Rancang entry point me-render React DOM menggunakan `StrictMode`.

  ```jsx
  import React from 'react';
  import ReactDOM from 'react-dom/client';
  import App from './App';
  import './index.css';

  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  ```

---

### Task 7: Verifikasi Akhir & Smoke Test

Menguji kelancaran startup server local dan memastikan rendering serta pencarian berjalan lancar.

- [ ] **Step 1: Jalankan dev server lokal**
  Jalankan perintah pengujian dev server.
  Run: `npm run dev`
  Expected: Terminal menampilkan URL lokal, browser terbuka otomatis menampilkan daftar 20 Pokémon teratas dengan visual artwork yang tajam.
