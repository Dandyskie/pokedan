/**
 * ==========================================
 * UTILITY HELPER: pokemonUtils.js
 * ==========================================
 * Berkas ini berisi fungsi-fungsi pembantu (helper) murni (pure functions)
 * yang tidak bergantung pada state React atau siklus hidup komponen.
 * Tujuannya adalah memisahkan logika pemrosesan data sederhana dari komponen UI,
 * sehingga komponen kita tetap bersih dan mudah dibaca (Clean Code).
 */

/**
 * Mengonversi nomor ID Pokémon menjadi format string 3 digit yang rapi.
 * Di React, visual ID yang rapi (seperti #007) lebih profesional daripada angka mentah (7).
 * 
 * CARA KERJA:
 * 1. String(id) mengonversi ID numerik menjadi bentuk teks/string.
 * 2. .padStart(3, '0') memastikan panjang string minimal 3 karakter.
 *    Jika panjang kurang dari 3, string akan diisi/ditambahkan karakter '0' di depan.
 * 
 * CONTOH:
 * - 7   -> String: "7"   -> padStart(3, '0') -> "007"
 * - 25  -> String: "25"  -> padStart(3, '0') -> "025"
 * - 150 -> String: "150" -> padStart(3, '0') -> "150"
 * 
 * @param {number|string} id - Nomor ID asli Pokémon dari PokéAPI
 * @returns {string} ID yang telah diformat (contoh: "#007")
 */
export const formatPokemonId = (id) => {
  return `#${String(id).padStart(3, '0')}`;
};

/**
 * Menentukan kelas warna styling Tailwind CSS (background, teks, dan border)
 * secara dinamis berdasarkan elemen/tipe Pokémon.
 * 
 * Pendekatan ini menghindari penulisan kondisi if-else / switch-case yang rumit
 * di dalam berkas UI/Card komponen. Kita menggunakan struktur pencarian objek (Object Lookup)
 * yang memiliki performa O(1) (sangat cepat).
 * 
 * Warna yang digunakan adalah warna pastel (slate-50/100, emerald-50, dll.)
 * agar antarmuka dashboard terlihat premium, minimalist, dan nyaman di mata.
 *
 * @param {string} type - Nama tipe Pokémon dalam bahasa Inggris (grass, fire, water, dll.)
 * @returns {object} Objek berisi string class Tailwind untuk Light Mode dan Dark Mode:
 *                   { bg, text, darkBg, darkText }
 */
export const getPokemonTypeColors = (type) => {
  // Ubah ke huruf kecil untuk menghindari error case-sensitivity
  const cleanType = type.toLowerCase();
  
  // Peta warna yang memetakan nama tipe ke utilitas Tailwind CSS
  const typeColorMap = {
    grass: {
      bg: 'bg-emerald-50', // Background hijau pastel sangat muda (Light)
      text: 'text-emerald-600 border-emerald-100', // Teks & border hijau kontras
      darkBg: 'dark:bg-emerald-950/30', // Background hijau gelap transparan (Dark)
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

  // Kembalikan kelas warna yang cocok, atau berikan warna abu-abu default (fallback)
  // jika tipe Pokémon tidak terdaftar di objek typeColorMap.
  return typeColorMap[cleanType] || {
    bg: 'bg-gray-50',
    text: 'text-gray-600 border-gray-100',
    darkBg: 'dark:bg-gray-800',
    darkText: 'dark:text-gray-300 dark:border-gray-700'
  };
};
