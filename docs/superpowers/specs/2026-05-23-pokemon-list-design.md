# Spesifikasi Desain: Website Pokémon List Modern & Minimalis

Dokumen spesifikasi ini menjelaskan arsitektur, struktur folder, desain komponen, manajemen state, dan detail implementasi untuk aplikasi Pokémon List. Aplikasi ini dibangun menggunakan React JS, Tailwind CSS, dan PokéAPI resmi dengan menggunakan Fetch API bawaan. Proyek ini dirancang agar bersih, modern, dan ramah bagi pemula untuk dipelajari (*beginner-friendly*).

---

## 1. Tujuan Proyek
* **Media Belajar:** Membantu pemula memahami cara me-fetch data dari REST API luar (PokéAPI) menggunakan Fetch API bawaan JavaScript (`async/await`, `Promise.all`).
* **Pemahaman React:** Mendemonstrasikan penggunaan state dasar, hooks (`useState`, `useEffect`, `useCallback`), custom hook, reusable component, dan aliran data satu arah (*props*).
* **Desain UI/UX:** Menyajikan antarmuka modern, responsif, minimalis berestetika premium ala *dashboard dashboard* modern dengan dukungan Dark Mode.

---

## 2. Struktur Folder Proyek (`Folder Structure`)
Struktur folder dirancang secara modular dan bersih untuk memisahkan logika dari presentasi UI:

```text
api-pokedex/
├── docs/
│   └── superpowers/
│       └── specs/
│           └── 2026-05-23-pokemon-list-design.md  # Dokumen Spesifikasi Desain ini
├── public/
│   └── favicon.svg                                # Ikon tab browser
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                             # Header & tombol toggle Dark Mode
│   │   ├── SearchBox.jsx                          # Input teks pencarian dengan ikon
│   │   ├── PokemonCard.jsx                        # Komponen visual kartu Pokémon
│   │   ├── PokemonGrid.jsx                        # Grid grid pembungkus kartu Pokémon
│   │   ├── LoadingSkeleton.jsx                    # Animasi shimmer loading card
│   │   └── ErrorState.jsx                         # Komponen feedback error + tombol retry
│   ├── hooks/
│   │   └── usePokemon.js                          # Custom Hook utama untuk logika & fetching
│   ├── utils/
│   │   └── pokemonUtils.js                        # Helper format ID, label warna tipe
│   ├── App.jsx                                    # Layout utama & komposer komponen
│   ├── index.css                                  # Konfigurasi entry Tailwind CSS
│   └── main.jsx                                   # Entry point aplikasi React
├── index.html                                     # Entry HTML
├── package.json                                   # Konfigurasi dependensi npm
├── tailwind.config.js                             # File konfigurasi Tailwind CSS (class-based dark mode)
└── vite.config.js                                 # File konfigurasi build Vite
```

---

## 3. Strategi Fetch API & Endpoint
Kita akan meminimalkan query berulang ke API luar dengan skema 2-tahap:

1. **Tahap 1 - Fetch List Pokémon:**
   Mengambil data daftar Pokémon dari endpoint utama dengan parameter pagination:
   * **URL:** `https://pokeapi.co/api/v2/pokemon?limit=20&offset={offset}`
   * Respons dari URL ini hanya berupa nama Pokémon (`name`) dan URL detail Pokémon (`url`).

2. **Tahap 2 - Fetch Detail Pokémon Secara Paralel (`Promise.all`):**
   Untuk setiap item dalam daftar dasar Pokémon, kita perlu melakukan fetch ke URL detailnya untuk mendapatkan info lengkap (nomor, tipe, sprite gambar):
   * **URL Detail:** `https://pokeapi.co/api/v2/pokemon/{name}`
   * **Strategi Efisien:** Kita menggunakan `Promise.all` untuk menembak semua detail URL Pokémon secara paralel guna menghindari *request waterfall* yang lambat.
   * **Gambar Sprite:** Kita akan menggunakan visual resolusi tinggi dari properti: `sprites.other['official-artwork'].front_default`.

3. **Client-side Search Filter:**
   Untuk menyederhanakan pencarian tanpa membebani server PokéAPI dengan request berlebih, pencarian akan dilakukan di sisi client (*client-side filtering*) menyaring daftar Pokémon yang saat ini dimuat berdasarkan kata kunci pencarian.

---

## 4. Desain Komponen & Props Interface

### A. Komponen `Navbar.jsx`
Menampilkan header minimalis modern di bagian atas.
* **Props:**
  * `isDarkMode` (boolean): Status apakah tema gelap aktif.
  * `toggleDarkMode` (function): Fungsi untuk mengubah status tema gelap.
* **Fitur Visual:** Logo "PokéDex." di sisi kiri, tombol toggle Sun/Moon dengan micro-animation di sisi kanan.

### B. Komponen `SearchBox.jsx`
Input pencarian modern untuk menyaring Pokémon.
* **Props:**
  * `value` (string): Query pencarian saat ini.
  * `onChange` (function): Handler mendeteksi perubahan input teks.
* **Fitur Visual:** Menggunakan ikon pencarian bawaan SVG, tombol reset (X) jika input memiliki nilai.

### C. Komponen `PokemonCard.jsx`
Menyajikan informasi Pokémon dalam bentuk kartu modern berdesain dashboard minimalis.
* **Props:**
  * `pokemon` (object): Berisi `id`, `name`, `types` (array), `image` (url).
* **Fitur Visual:** 
  * Layout kartu bersih dengan border tipis dan bayangan lembut.
  * ID Pokémon dengan format monospace (contoh: `#007`).
  * Nama Pokémon dengan kapitalisasi yang rapi (contoh: `Squirtle`).
  * Badge tipe Pokémon dengan warna pastel dinamis sesuai tipe elemennya.
  * Hover: Terangkat ke atas (`translate-y`), border menyala indigo tipis, transisi super halus (`duration-300`).

### D. Komponen `PokemonGrid.jsx`
Grid responsif pembungkus koleksi Pokémon Card.
* **Props:**
  * `children` (React Node)
* **Fitur Visual:** Grid dinamis: `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6`.

### E. Komponen `LoadingSkeleton.jsx`
Placeholder visual saat data sedang dimuat pertama kali.
* **Props:**
  * `count` (number): Jumlah kartu kosong yang ingin ditampilkan.
* **Fitur Visual:** Kartu abu-abu dengan efek denyut animasi halus (`animate-pulse`) sebagai mock-up kartu Pokémon asli.

### F. Komponen `ErrorState.jsx`
Tampilan ramah bagi user saat koneksi bermasalah atau fetch gagal.
* **Props:**
  * `message` (string): Pesan kesalahan.
  * `onRetry` (function): Fungsi callback untuk memicu pemuatan ulang data.

---

## 5. Manajemen State & Custom Hook (`usePokemon.js`)
Semua logika dibungkus rapi di dalam `usePokemon` hook, mengekspos state berikut kepada komponen pembungkus (`App.jsx`):

* **State Internal:**
  * `pokemonList` (Array): Kumpulan Pokémon detail yang berhasil dimuat.
  * `loading` (Boolean): Status pengambilan awal data.
  * `loadingMore` (Boolean): Status pemuatan data tambahan (pagination).
  * `error` (String | null): Keterangan jika terjadi error.
  * `offset` (Number): Menyimpan index muatan halaman PokéAPI berikutnya (bertambah 20 setiap load more).
  * `searchTerm` (String): String query untuk filtering list.

* **Metode yang Diekspos:**
  * `loadMore()`: Meningkatkan status `offset` sebesar 20 untuk menarik data batch baru.
  * `setSearchTerm(term)`: Memperbarui kata kunci pencarian.
  * `retry()`: Menyetel ulang pagination dan memicu pengambilan data ulang dari awal.
  * `filteredPokemon` (Derived State): Array Pokémon yang telah disaring berdasarkan `searchTerm`.

---

## 6. Estetika Desain & Tailwind CSS System
Sistem desain memprioritaskan warna netral dengan kontras tinggi untuk keterbacaan:

* **Palet Warna Netral Modern:**
  * `Light Mode`: Background utama `bg-slate-50`, kartu `bg-white`, teks `text-slate-800` dan `text-slate-500`.
  * `Dark Mode`: Background utama `bg-slate-900`, kartu `bg-slate-800` dengan border tipis `border-slate-700/50`, teks `text-slate-100` dan `text-slate-400`.
* **Badge Tipe (Badge Pastel Lembut):**
  * `grass`: `bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400`
  * `fire`: `bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400`
  * `water`: `bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400`
  * `bug`: `bg-lime-50 text-lime-600 dark:bg-lime-950/30 dark:text-lime-400`
  * `normal`: `bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400`
  * `electric`: `bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400`
  * `poison`: `bg-purple-50 text-purple-600 dark:bg-purple-950/30 dark:text-purple-400`
  * `ground`: `bg-orange-50 text-orange-600 dark:bg-orange-950/30 dark:text-orange-400`
  * `fairy`: `bg-pink-50 text-pink-600 dark:bg-pink-950/30 dark:text-pink-400`
  * *Lainnya (Default)*: `bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-400`

---

## 7. Rencana Verifikasi & Uji Coba (Verification Plan)
1. **Verifikasi Fungsional Data Fetching:** 
   * Aplikasi pertama kali memuat 20 Pokémon teratas dengan skeleton loading yang mulus.
   * Menekan tombol "Load More" menambah 20 Pokémon berikutnya secara instan di bagian bawah tanpa merusak daftar awal.
2. **Verifikasi Pencarian (Search):**
   * Mengetik nama seperti "pikachu" akan secara instan menyaring daftar Pokémon.
   * Menampilkan pesan "No Pokémon found" jika pencarian tidak membuahkan hasil.
3. **Verifikasi Responsivitas UI:**
   * Grid beralih rapi dari 1 kolom di mobile (layar < 640px) menjadi 2 kolom, 3 kolom, hingga 4 kolom di desktop (layar > 1024px).
4. **Verifikasi Dark Mode Toggle:**
   * Menekan tombol tema mengubah kelas pada tag HTML utama (`<html class="dark">`) dan warna seluruh komponen bertransisi dengan mulus tanpa merusak kontras visual.
