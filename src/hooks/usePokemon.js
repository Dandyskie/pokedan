/**
 * ==========================================
 * CUSTOM REACT HOOK: usePokemon.js
 * ==========================================
 * Berkas ini adalah pusat state dan logika penarikan data (Data-Fetching) dari API.
 * 
 * MENGAPA MENGGUNAKAN CUSTOM HOOK?
 * 1. Separation of Concerns: Logika bisnis dan pemanggilan API dipisahkan dari tampilan UI.
 *    UI (App.jsx) menjadi sangat bersih, deklaratif, dan hanya bertanggung jawab menyusun tata letak.
 * 2. Reusability: Jika kelak kita membuat halaman baru yang membutuhkan data Pokémon,
 *    kita tinggal memanggil `usePokemon()` tanpa menulis ulang logika fetch API.
 */

import { useState, useEffect, useCallback } from 'react';

export const usePokemon = () => {
  // ----------------------------------------------------
  // 1. STATE DEFINITIONS (Definisi Memori Lokal Komponen)
  // ----------------------------------------------------
  
  // pokemonList: Menyimpan array seluruh Pokémon beserta detailnya yang berhasil dimuat.
  const [pokemonList, setPokemonList] = useState([]);
  
  // loading: Menandakan pemuatan pertama kali (awal) aplikasi sedang berlangsung.
  const [loading, setLoading] = useState(true);
  
  // loadingMore: Menandakan pemuatan halaman tambahan (pagination) sedang berlangsung.
  const [loadingMore, setLoadingMore] = useState(false);
  
  // error: Menyimpan string pesan kesalahan jika proses fetch gagal (misal: koneksi putus).
  const [error, setError] = useState(null);
  
  // offset: Penunjuk angka mulai pengambilan data dari PokéAPI (bertambah 20 setiap Load More).
  const [offset, setOffset] = useState(0);
  
  // searchTerm: String kata kunci pencarian yang dimasukkan pengguna pada Search Box.
  const [searchTerm, setSearchTerm] = useState('');
  
  // limit: Jumlah data Pokémon yang ditarik per halaman/batch.
  const limit = 20;

  // ----------------------------------------------------
  // 2. FETCH DATA FUNCTION (Logika Fetching Dua Tahap)
  // ----------------------------------------------------
  
  /**
   * Fungsi untuk mengambil data dari PokéAPI. Dibungkus dengan `useCallback`
   * untuk memoisasi (menghemat memori) fungsi agar tidak dibuat ulang pada setiap render ulang React,
   * kecuali jika dependensi di dalamnya berubah.
   * 
   * @param {number} currentOffset - Indeks offset pengambilan data Pokémon.
   * @param {boolean} isInitial - Status apakah ini pengambilan data pertama kali.
   */
  const fetchPokemon = useCallback(async (currentOffset, isInitial = false) => {
    // Tentukan status loading mana yang harus diaktifkan
    if (isInitial) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }
    setError(null); // Reset pesan error sebelum melakukan request baru

    try {
      // ----------------------------------------------------
      // TAHAP 1: Ambil daftar dasar nama & URL Pokémon
      // ----------------------------------------------------
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${currentOffset}`
      );

      // Cek apakah HTTP status OK (200-299), jika tidak lempar Error
      if (!response.ok) {
        throw new Error('Gagal mengambil data dari server PokéAPI.');
      }

      const data = await response.json();
      
      // ----------------------------------------------------
      // TAHAP 2: Fetch detail masing-masing Pokémon secara paralel
      // ----------------------------------------------------
      // data.results berisi array of { name, url }. Kita memetakan (map) data tersebut
      // menjadi sebuah array of Promises. Kita menggunakan Promise.all() untuk mengeksekusi
      // semua fetch detail secara paralel (bersamaan) untuk performa optimal.
      const detailPromises = data.results.map(async (item) => {
        const detailRes = await fetch(item.url);
        if (!detailRes.ok) {
          throw new Error(`Gagal mengambil detail untuk Pokémon: ${item.name}`);
        }
        const detailData = await detailRes.json();
        
        // Destrukturisasi dan ambil data spesifik yang kita butuhkan untuk UI
        return {
          id: detailData.id, // Nomor ID unik Pokémon
          name: detailData.name, // Nama Pokémon
          // Ambil artwork resolusi tinggi dari official-artwork (fallback ke front_default jika kosong)
          image: detailData.sprites.other['official-artwork'].front_default || detailData.sprites.front_default,
          types: detailData.types.map((t) => t.type.name), // Array tipe (misal: ['grass', 'poison'])
          height: detailData.height, // Tinggi Pokémon
          weight: detailData.weight  // Berat Pokémon
        };
      });

      // Menunggu semua Promise di dalam array selesai diselesaikan secara bersamaan
      const newPokemonDetails = await Promise.all(detailPromises);

      // Gabungkan hasil detail Pokémon baru ke dalam state pokemonList
      setPokemonList((prev) => {
        // Gunakan struktur data Set untuk memastikan tidak ada ID duplikat
        const existingIds = new Set(prev.map((p) => p.id));
        const uniqueNew = newPokemonDetails.filter((p) => !existingIds.has(p.id));
        return [...prev, ...uniqueNew]; // Penggabungan array ES6 spread operator
      });
    } catch (err) {
      // Tangkap error jika offline atau server gagal merespons, dan pasang ke state error
      setError(err.message || 'Terjadi kesalahan saat memuat Pokémon.');
    } finally {
      // Selalu matikan status loading saat proses selesai (baik sukses maupun gagal)
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  // ----------------------------------------------------
  // 3. REACT SIDE EFFECTS (Efek Samping React)
  // ----------------------------------------------------
  
  // Efek samping ini otomatis berjalan saat pertama kali dimuat
  // dan setiap kali nilai `offset` atau fungsi `fetchPokemon` mengalami perubahan.
  useEffect(() => {
    fetchPokemon(offset, offset === 0);
  }, [offset, fetchPokemon]);

  // ----------------------------------------------------
  // 4. ACTION FUNCTIONS (Fungsi Aksi untuk UI)
  // ----------------------------------------------------
  
  /**
   * Meningkatkan nilai offset untuk memicu pemuatan data halaman berikutnya
   * (Diaktifkan saat pengguna mengklik tombol "Load More").
   */
  const loadMore = () => {
    if (!loading && !loadingMore) {
      setOffset((prev) => prev + limit);
    }
  };

  /**
   * Menyetel ulang seluruh state ke awal dan memicu pemuatan ulang dari indeks nol.
   * Sangat berguna sebagai aksi "Coba Lagi" saat terjadi kegagalan jaringan.
   */
  const retry = () => {
    setOffset(0);
    setPokemonList([]);
    fetchPokemon(0, true);
  };

  // ----------------------------------------------------
  // 5. CLIENT-SIDE SEARCHING (Derived State / State Turunan)
  // ----------------------------------------------------
  
  // Daripada memicu fetch API baru ke server setiap ketikan huruf, kita menyaring data
  // yang saat ini sudah dimuat di memori browser secara instan menggunakan `.filter()`.
  const filteredPokemon = pokemonList.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Ekspos state dan metode yang dibutuhkan oleh pembungkus luar (App.jsx)
  return {
    pokemonList,
    filteredPokemon, // Gunakan ini untuk me-render list karena sudah tersaring pencarian
    loading,
    loadingMore,
    error,
    searchTerm,
    setSearchTerm,
    loadMore,
    retry
  };
};
