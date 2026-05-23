/**
 * ==========================================
 * COMPONENT: PokemonCard.jsx
 * ==========================================
 * Kartu representasi visual individual Pokémon.
 * Menerima properti berupa objek Pokémon tunggal hasil fetch API.
 * Menampilkan gambar, ID berformat 3 digit, Nama, dan tipe elemen pastel.
 */

import React from 'react';
import { formatPokemonId, getPokemonTypeColors } from '../utils/pokemonUtils';

/**
 * PokemonCard Component
 * 
 * @param {object} props
 * @param {object} props.pokemon - Data detail Pokémon
 * @param {number} props.pokemon.id - Nomor ID Pokémon
 * @param {string} props.pokemon.name - Nama Pokémon
 * @param {string} props.pokemon.image - URL Gambar official artwork Pokémon
 * @param {string[]} props.pokemon.types - Array jenis tipe elemen Pokémon
 */
export default function PokemonCard({ pokemon }) {
  return (
    <article className="group relative flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:-translate-y-1.5 hover:border-indigo-400/30 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-800/40 dark:hover:border-slate-700 dark:hover:bg-slate-800/70 transition-all duration-300 ease-out">
      {/* 
        Sisi Atas Kartu: Nomor ID Pokémon Berformat Monospace
        formatPokemonId memformat angka 1 menjadi "#001"
      */}
      <span className="self-start font-mono text-xs font-semibold tracking-wider text-slate-400 dark:text-slate-500">
        {formatPokemonId(pokemon.id)}
      </span>
      
      {/* 
        Tengah Kartu: Gambar Pokémon
        - `loading="lazy"` memberitahu browser untuk hanya me-load gambar jika kartu masuk ke viewport pengguna (optimasi performa).
        - `group-hover:scale-105` memperbesar gambar sedikit saat kartu di-hover (efek interaktif).
      */}
      <div className="relative my-4 flex h-32 w-32 items-center justify-center rounded-full bg-slate-50/50 p-2 dark:bg-slate-900/30 group-hover:scale-105 transition-transform duration-300">
        {pokemon.image ? (
          <img
            src={pokemon.image}
            alt={pokemon.name}
            loading="lazy"
            className="h-full w-full object-contain drop-shadow-md"
          />
        ) : (
          <span className="text-xs text-slate-300 dark:text-slate-600">Gambar Kosong</span>
        )}
      </div>
      
      {/* 
        Nama Pokémon: 
        - `capitalize` mengubah huruf pertama kata menjadi kapital di sisi CSS.
        - `group-hover:text-indigo-600` mengubah warna teks nama menjadi Indigo saat dihover.
      */}
      <h2 className="text-base font-bold capitalize tracking-tight text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
        {pokemon.name}
      </h2>
      
      {/* 
        Bawah Kartu: Badge Tipe Elemen
        Me-render list tipe Pokémon menggunakan metode `.map()`
        Setiap item tipe dilewatkan ke `getPokemonTypeColors` untuk mendapatkan warna pastel dinamis.
      */}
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
