/**
 * ==========================================
 * ENTRY POINT: main.jsx
 * ==========================================
 * Berkas entry point utama aplikasi React JS.
 * Bertanggung jawab mengikat (mount) seluruh pohon komponen React
 * ke elemen DOM HTML statis ber-ID "root".
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Mengimpor CSS global + direktif Tailwind CSS

// React 18: Menggunakan `ReactDOM.createRoot` untuk mengaktifkan Concurrent Features bawaan React
ReactDOM.createRoot(document.getElementById('root')).render(
  /* 
    React.StrictMode: 
    Sebuah pembungkus utilitas bantu pengembangan (development-only helper) yang berguna untuk:
    1. Mengidentifikasi siklus hidup yang tidak aman.
    2. Memberikan peringatan tentang penggunaan API lama/depresiasi.
    3. Mendeteksi efek samping tersembunyi dengan merender ulang komponen dua kali pada fase pengembangan.
  */
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
