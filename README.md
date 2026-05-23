# ⚡ PokéDex — Modern Minimalist Pokémon List

Website PokéDex responsif, minimalis, dan modern yang dirancang khusus sebagai bahan pembelajaran terstruktur bagi developer frontend pemula yang ingin menguasai React JS, Fetch API bawaan, React Hooks, dan Tailwind CSS.

---

## 🗺️ Alur Kerja Fetch API (Data-Fetching Workflow)

Salah satu tantangan terbesar saat belajar API adalah memahami bagaimana data diambil secara efisien. PokéAPI memisahkan informasi menjadi dua tahap:
1. **Daftar Dasar:** Mengembalikan nama Pokémon dan tautan detailnya.
2. **Detail Individu:** Mengembalikan gambar, tipe, berat, tinggi, dll.

Berikut adalah diagram alur bagaimana aplikasi kita mengambil data dari server PokéAPI secara efisien:

```mermaid
graph TD
    A[Aplikasi Dimuat / Tombol Load More Ditekan] -->|Memicu useEffect / Event Handler| B(Tahap 1: Fetch Daftar Pokémon dasar)
    B -->|URL: api/v2/pokemon?limit=20&offset=X| C{Apakah Response OK?}
    C -- Tidak --> D[Set State error dengan pesan kesalahan]
    C -- Ya --> E[Response.json - Dapatkan list data Pokémon]
    E --> F(Tahap 2: Mapping URL Detail & Fetch Paralel via Promise.all)
    F -->|Mengirim request bersamaan untuk 20 detail Pokémon| G{Apakah Semua Detail OK?}
    G -- Tidak --> D
    G -- Ya --> H[Destrukturisasi Data: id, name, sprites, types]
    H --> I[Update State pokemonList: Gabungkan data baru dengan sebelumnya]
    I --> J[Matikan Loading State]
    
    style B fill:#e0f2fe,stroke:#0284c7,stroke-width:2px
    style F fill:#f0fdf4,stroke:#16a34a,stroke-width:2px
    style I fill:#faf5ff,stroke:#7e22ce,stroke-width:2px
```

### 🧐 Penjelasan Teknis Alur Fetching:
1.  **Pagination (Offset & Limit):**
    Kita membatasi pengambilan hanya 20 Pokémon sekali jalan menggunakan query parameter `limit=20`. Parameter `offset` menentukan dari indeks mana data akan dimulai. Setiap kali tombol "Load More" diklik, nilai `offset` bertambah 20, yang memicu `useEffect` untuk memuat batch Pokémon berikutnya.
2.  **Promise.all() untuk Fetching Paralel:**
    Jika kita me-fetch detail 20 Pokémon satu per satu secara berurutan (serial), browser akan menunggu satu fetch selesai sebelum memulai fetch berikutnya. Ini disebut *Waterfall Request* dan sangat lambat! 
    Dengan `Promise.all(promises)`, kita menembak ke-20 detail API secara bersamaan di latar belakang. Browser akan menyelesaikan semua permintaan tersebut secara paralel, yang menghasilkan pemuatan data yang berkali-kali lipat lebih cepat.
3.  **Derived State untuk Pencarian Instan (Client-Side Filtering):**
    Daripada menembak API pencarian baru ke server PokéAPI setiap kali pengguna mengetik satu huruf (yang lambat dan membebani server), kita menyaring daftar Pokémon yang sudah dimuat langsung di browser menggunakan metode bawaan `.filter()`. Ini memberikan pengalaman pengguna yang sangat responsif (pencarian instan 0 milidetik).

---

## 📂 Struktur Direktori Proyek

```text
api-pokedex/
├── public/
│   └── favicon.svg           # Ikon tab browser (Emoji petir ⚡)
├── src/
│   ├── components/           # Kumpulan visual UI Component murni (tanpa logika internal)
│   │   ├── Navbar.jsx        # Header responsif dan pengatur Dark Mode
│   │   ├── SearchBox.jsx     # Input pencarian elegan dengan pembersih teks
│   │   ├── PokemonCard.jsx   # Kartu representasi visual individual Pokémon
│   │   ├── PokemonGrid.jsx   # Pengatur grid layout responsif
│   │   ├── LoadingSkeleton.jsx # Placeholder denyut (pulse shimmer) saat loading
│   │   └── ErrorState.jsx    # Umpan balik jika sambungan internet/API down
│   ├── hooks/
│   │   └── usePokemon.js     # Custom React Hook yang menampung logic data & state
│   ├── utils/
│   │   └── pokemonUtils.js   # Helper pemformat nomor ID dan pemeta warna tipe
│   ├── App.jsx               # Komposer utama penyusun tata letak halaman
│   ├── index.css             # Entry point CSS Tailwind + kustomisasi style
│   └── main.jsx              # Entry point React DOM render
├── index.html                # HTML statis utama
├── package.json              # Daftar dependensi modul npm
├── tailwind.config.js        # Konfigurasi class-based dark mode & font kustom
└── vite.config.js            # Konfigurasi bundler kilat Vite
```

---

## 🧠 Konsep Dasar React yang Dipelajari di Proyek Ini

### 1. **React State (`useState`)**
State adalah memori lokal suatu komponen. Di proyek ini kita mempelajari bagaimana mendefinisikan memori untuk:
*   Menyimpan data Pokémon (`pokemonList`).
*   Mengetahui apakah data sedang dimuat (`loading` dan `loadingMore`).
*   Menangani pesan kesalahan (`error`).
*   Melacak kata kunci pencarian (`searchTerm`).

### 2. **React Side-Effect (`useEffect`)**
Digunakan untuk sinkronisasi aplikasi dengan sistem luar (API atau LocalStorage). Kita menggunakannya untuk:
*   Memicu penarikan data Pokémon otomatis ketika nilai `offset` berubah.
*   Menambahkan/menghapus kelas `dark` pada tag HTML utama saat tombol tema diklik, serta menyimpannya ke `localStorage`.

### 3. **React Callback (`useCallback`)**
Mencegah pembuatan ulang fungsi `fetch` saat komponen dirender ulang, sehingga meningkatkan efisiensi memori dan menghindari loop rendering tak terbatas pada dependensi `useEffect`.

### 4. **Custom Hooks (`usePokemon`)**
Sebuah pola profesional untuk memisahkan seluruh kode logika data dari kode presentasi visual. `App.jsx` menjadi sangat bersih karena ia tinggal memanggil fungsi dari custom hook ini tanpa perlu tahu detail bagaimana Fetch API bekerja di belakang layar.

### 5. **One-Way Data Binding (Props)**
Data mengalir satu arah dari atas ke bawah. Komponen seperti `PokemonCard` hanya menerima objek `pokemon` melalui properti (`props`) lalu menampilkannya secara pasif. Hal ini membuat komponen tersebut sangat mudah digunakan kembali (*reusable*).

---

## 🛠️ Langkah Menjalankan Proyek di Komputer Lokal

1.  **Pastikan Node.js Terinstal:** Unduh dan instal Node.js di komputer Anda.
2.  **Buka Terminal di Folder Proyek:**
    ```bash
    cd "d:/DANDYSKIE ALL PROJECT/Learn Implementasi Api/api-pokedex"
    ```
3.  **Instal Paket Dependensi:**
    ```bash
    npm install
    ```
4.  **Jalankan Server Lokal:**
    ```bash
    npm run dev
    ```
5.  **Akses Browser:** Buka browser pada alamat `http://localhost:3000`

---

## 🌟 Fitur Pelengkap yang Bisa Anda Kembangkan Selanjutnya
Untuk meningkatkan portofolio proyek ini, Anda dapat mencoba menambahkan fitur-fitur berikut secara mandiri:
*   **Fitur Detail Modal:** Ketika kartu Pokémon diklik, muncul modal dialog pop-up yang menampilkan statistik detail seperti stats HP, Attack, Defense, dan Speed.
*   **Filter Berdasarkan Tipe:** Tambahkan dropdown filter untuk memfilter Pokémon berdasarkan tipenya (misal: hanya menampilkan tipe *Grass*).
*   **Sound Effect:** Tambahkan tombol play untuk memutar klip suara (*cries*) asli dari Pokémon saat detailnya dibuka.
