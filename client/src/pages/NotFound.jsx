import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 text-center px-6 py-14 border-2 border-dashed border-ink rounded-[10px] bg-white shadow-brutal-sm">
      <span className="grid place-items-center w-16 h-16 rounded-lg bg-marigold border-2 border-ink shadow-brutal-sm font-display text-2xl font-extrabold -rotate-3">
        404
      </span>
      <h2 className="font-display text-2xl font-extrabold tracking-tight">
        Halaman nggak ketemu
      </h2>
      <p className="text-ink-soft font-semibold max-w-md">
        Halaman yang kamu cari tidak ada atau alamatnya salah. Periksa kembali
        URL, atau kembali ke daftar produk.
      </p>
      <Link to="/products" className="btn btn-primary">
        &larr; Kembali ke daftar produk
      </Link>
    </div>
  );
}
