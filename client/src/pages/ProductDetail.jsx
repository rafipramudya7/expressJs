import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProduct } from '../api.js';

const formatRupiah = (value) => `Rp${Number(value).toLocaleString('id-ID')}`;

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getProduct(id)
      .then(setProduct)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 text-center px-6 py-10 border-2 border-ink rounded-[10px] bg-marigold-soft font-bold shadow-brutal-sm">
        Memuat detail produk…
      </div>
    );
  }

  if (error) {
    return (
      <section>
        <div className="px-3.5 py-2.5 border-2 border-ink rounded-lg bg-vermilion-soft text-vermilion font-bold shadow-brutal-xs">
          {error}
        </div>
        <Link to="/products" className="btn btn-ghost mt-4">
          &larr; Kembali ke daftar produk
        </Link>
      </section>
    );
  }

  return (
    <section>
      <nav className="mb-4">
        <Link
          to="/products"
          className="font-mono text-[0.78rem] font-bold text-cobalt hover:underline"
        >
          &larr; Kembali ke daftar produk
        </Link>
      </nav>
      <div className="bg-white border-2 border-ink border-t-[7px] border-t-cobalt rounded-[10px] p-5 shadow-brutal">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="inline-block font-mono text-[0.7rem] font-bold px-2 py-0.5 rounded border-[1.5px] border-ink bg-marigold-soft text-ink-soft shadow-brutal-xs">
            ID {product.id}
          </span>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">
            {product.name}
          </h2>
        </div>
        <p className="mt-3 font-mono text-2xl font-bold text-cobalt">
          {formatRupiah(product.price)}
        </p>
        <div className="flex gap-2.5 mt-6 pt-4 border-t-2 border-dashed border-ink/25">
          <Link to="/products" className="btn btn-ghost btn-small">
            &larr; Kembali
          </Link>
        </div>
      </div>
    </section>
  );
}
