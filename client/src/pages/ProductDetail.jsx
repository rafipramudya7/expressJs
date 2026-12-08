import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProduct } from '../api.js';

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

  if (loading) return <p>Memuat…</p>;

  if (error) {
    return (
      <section>
        <p className="error">{error}</p>
        <Link to="/products" className="back">
          &larr; Kembali ke daftar produk
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Detail Produk</h2>
      <dl className="detail">
        <dt>ID</dt>
        <dd>{product.id}</dd>
        <dt>Nama</dt>
        <dd>{product.name}</dd>
        <dt>Harga</dt>
        <dd>{product.price}</dd>
      </dl>
      <Link to="/products" className="back">
        &larr; Kembali ke daftar produk
      </Link>
    </section>
  );
}
