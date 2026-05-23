/**
 * ==========================================
 * COMPONENT: PokemonGrid.jsx
 * ==========================================
 * Kontainer pembungkus layout grid.
 * Berfungsi mengatur susunan letak kartu Pokémon agar responsif
 * di semua ukuran layar (Mobile, Tablet, Desktop).
 */

import React from 'react';

/**
 * PokemonGrid Component
 * 
 * @param {object} props
 * @param {React.ReactNode} props.children - Kartu-kartu Pokémon yang akan disusun di dalam grid
 */
export default function PokemonGrid({ children }) {
  return (
    /* 
      PENJELASAN RESPONSIVE LAYOUT BREAKPOINTS:
      - grid-cols-1: Di layar HP/Mobile (< 640px), grid disusun vertikal 1 kolom.
      - sm:grid-cols-2: Di layar HP Lebar/Tablet Kecil (>= 640px), grid tersusun 2 kolom.
      - md:grid-cols-3: Di layar Tablet/Desktop Kecil (>= 768px), grid tersusun 3 kolom.
      - lg:grid-cols-4: Di layar Monitor Desktop/Laptop (>= 1024px), grid tersusun 4 kolom.
      - gap-6: Jarak pemisah antar kartu adalah 24px (gap-6) agar desain terasa memiliki ruang bernapas.
    */
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {children}
    </section>
  );
}
