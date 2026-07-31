import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flexBerikut adalah kode untuk file **`app/page.tsx`** dengan tampilan modern dan bersih (menggunakan Tailwind CSS) beserta panduan cara menempelkannya langsung di GitHub.

---

### Kode `app/page.tsx`

Salin seluruh kode di bawah ini:

```tsx
import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-sans bg-gray-950 text-gray-100">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start max-w-xl w-full">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 text-xs font-semibold tracking-wide text-cyan-400 bg-cyan-950/80 border border-cyan-800 rounded-full">
            Next.js App
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Selamat Datang di Proyek Baru
        </h1>

        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Tampilan ini dijalankan menggunakan Next.js App Router. Kamu dapat mengubah teks atau komponen di dalam file ini kapan saja.
        </p>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 w-full text-xs sm:text-sm font-mono text-gray-300">
          <p className="text-gray-500 mb-1">// Lokasi file utama:</p>
          <code className="text-emerald-400">app/page.tsx</code>
        </div>

        <div className="flex gap-4 items-center flex-col sm:flex-row w-full pt-2">
          <a
            className="rounded-lg border border-transparent transition-colors flex items-center justify-center bg-cyan-500 text-gray-950 font-semibold gap-2 hover:bg-cyan-400 text-sm h-11 px-6 w-full sm:w-auto"
            href="[https://nextjs.org/docs](https://nextjs.org/docs)"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dokumentasi
          </a>
          <a
            className="rounded-lg border border-gray-800 transition-colors flex items-center justify-center hover:bg-gray-900 text-gray-300 font-medium text-sm h-11 px-6 w-full sm:w-auto"
            href="[https://nextjs.org/learn](https://nextjs.org/learn)"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pelajari Next.js
          </a>
        </div>
      </main>

      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center text-xs text-gray-500">
        <p>Project Next.js • Tailwind CSS</p>
      </footer>
    </div>
  );
}
