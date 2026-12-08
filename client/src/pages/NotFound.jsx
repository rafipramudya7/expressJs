import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section>
      <h2>404 — Halaman nggak ketemu</h2>
      <p>Halaman yang kamu cari tidak ada atau alamatnya salah.</p>
      <Link to="/products" className="back">
        &larr; Kembali ke daftar produk
      </Link>
    </section>
  );
}
