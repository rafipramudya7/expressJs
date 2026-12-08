import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../api.js';

const formatRupiah = (value) => `Rp${Number(value).toLocaleString('id-ID')}`;

function Modal({ onClose, children }) {
  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center p-5 bg-[rgba(15,15,20,0.72)] animate-[fadeIn_0.14s_ease]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[420px] bg-white border-[2.5px] border-ink rounded-[10px] shadow-brutal-xl overflow-hidden animate-[popIn_0.16s_cubic-bezier(0.2,0.9,0.3,1.1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="icon-btn absolute top-2.5 right-2.5 z-10"
          onClick={onClose}
          aria-label="Tutup"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}

function ProductForm({ title, subtitle, id, name, price, onName, onPrice, onSubmit, onCancel, submitLabel }) {
  return (
    <form onSubmit={onSubmit}>
      <div className="px-5 pt-4 pb-4 pr-14 bg-cream-soft border-b-2 border-ink">
        <h2 className="flex items-center gap-2.5 font-display text-[1.22rem] font-extrabold">
          {title}
          {id != null && (
            <span className="font-mono text-[0.7rem] font-bold px-2 py-0.5 rounded border-[1.5px] border-ink bg-marigold text-ink shadow-brutal-xs">
              ID {id}
            </span>
          )}
        </h2>
        <p className="mt-1 text-[0.85rem] font-semibold text-ink-soft">{subtitle}</p>
      </div>
      <div className="px-6 pt-5 pb-6">
        <label className="flex flex-col gap-1.5 mb-4 text-[0.84rem] font-bold">
          <span>Nama Produk</span>
          <input
            className="input"
            value={name}
            onChange={(e) => onName(e.target.value)}
            placeholder="Contoh: Pulpen"
            required
          />
          <small className="text-[0.74rem] font-semibold text-ink-soft">
            Masukkan nama produk di sini.
          </small>
        </label>
        <label className="flex flex-col gap-1.5 text-[0.84rem] font-bold">
          <span>Harga (Rp)</span>
          <input
            className="input"
            value={price}
            onChange={(e) => onPrice(e.target.value)}
            placeholder="Contoh: 5000"
            type="number"
            min="0"
            required
          />
          <small className="text-[0.74rem] font-semibold text-ink-soft">
            Harga dalam satuan Rupiah.
          </small>
        </label>
        <div className="flex justify-end gap-2.5 mt-6">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Batal
          </button>
          <button type="submit" className="btn btn-primary">
            {submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}

function StatCard({ tone, icon, index, value, label }) {
  const tones = {
    cobalt: 'border-t-cobalt bg-cobalt text-white',
    marigold: 'border-t-marigold bg-marigold text-ink',
    mint: 'border-t-mint bg-mint text-white',
  };
  return (
    <div className="relative px-4 pt-4 pb-4 bg-white border-2 border-ink border-t-[7px] rounded-[10px] shadow-brutal transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-brutal-lg">
      <div className="flex items-center justify-between">
        <span
          className={`grid place-items-center w-9 h-9 rounded-lg border-[1.5px] border-ink shadow-brutal-xs text-base ${tones[tone]}`}
        >
          {icon}
        </span>
        <span className="font-mono text-[0.72rem] font-bold text-ink-soft">{index}</span>
      </div>
      <p className="mt-3 font-display text-2xl font-extrabold tracking-tight leading-none">
        {value}
      </p>
      <p className="mt-0.5 text-[0.8rem] font-bold uppercase tracking-wider text-ink-soft">
        {label}
      </p>
    </div>
  );
}

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  async function load() {
    setLoading(true);
    try {
      setProducts(await getProducts());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function closeModal() {
    setModal(null);
    setName('');
    setPrice('');
  }

  function openAdd() {
    setName('');
    setPrice('');
    setModal({ type: 'add' });
  }

  function openEdit(product) {
    setName(product.name);
    setPrice(String(product.price));
    setModal({ type: 'edit', product });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setNotice('');
    const body = { name, price: Number(price) };
    try {
      if (modal.type === 'edit') {
        await updateProduct(modal.product.id, body);
        setNotice(`Produk "${name}" berhasil diupdate`);
      } else {
        await createProduct(body);
        setNotice(`Produk "${name}" berhasil ditambahkan`);
      }
      closeModal();
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    const product = modal.product;
    setError('');
    setNotice('');
    try {
      await deleteProduct(product.id);
      setNotice(`Produk "${product.name}" berhasil dihapus`);
      closeModal();
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  const query = search.trim().toLowerCase();
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query)
  );
  const totalValue = filtered.reduce((sum, p) => sum + Number(p.price), 0);

  return (
    <section>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-4 mb-5">
        <StatCard tone="cobalt" icon="📋" index="01" value={products.length} label="Total Produk" />
        <StatCard tone="marigold" icon="🔍" index="02" value={filtered.length} label="Hasil Pencarian" />
        <StatCard tone="mint" icon="💰" index="03" value={formatRupiah(totalValue)} label="Total Nilai" />
      </div>

      {notice && (
        <p className="mt-5 px-3.5 py-2.5 border-2 border-ink rounded-lg bg-mint-soft text-mint text-[0.9rem] font-bold shadow-brutal-xs">
          {notice}
        </p>
      )}
      {error && (
        <p className="mt-5 px-3.5 py-2.5 border-2 border-ink rounded-lg bg-vermilion-soft text-vermilion text-[0.9rem] font-bold shadow-brutal-xs">
          {error}
        </p>
      )}

      <div className="panel flex items-center gap-3 flex-wrap p-4 mt-5 mb-5">
        <div className="relative flex items-center flex-1 min-w-[220px]">
          <span className="absolute left-3 pointer-events-none z-1">🔎</span>
          <input
            className="input pl-9 shadow-brutal-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama produk..."
          />
        </div>
        <button className="btn btn-secondary" onClick={openAdd}>
          + Tambah Produk
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center gap-3 text-center px-6 py-10 mt-5 border-2 border-ink rounded-[10px] bg-marigold-soft font-bold shadow-brutal-sm">
          Memuat data produk…
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 text-center px-6 py-10 mt-5 border-2 border-dashed border-ink rounded-[10px] bg-white text-ink-soft shadow-brutal-sm">
          {products.length === 0
            ? 'Belum ada produk. Klik "Tambah Produk" untuk memulai.'
            : 'Produk tidak ditemukan.'}
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="flex flex-col bg-white border-2 border-ink rounded-[10px] p-4 shadow-brutal transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-brutal-lg"
            >
              <div className="flex flex-col gap-2">
                <span className="self-start font-mono text-[0.7rem] font-bold px-2 py-0.5 rounded border-[1.5px] border-ink bg-marigold-soft text-ink-soft shadow-brutal-xs">
                  ID {p.id}
                </span>
                <h3 className="font-display text-lg font-extrabold tracking-tight">{p.name}</h3>
              </div>
              <p className="mt-2.5 font-mono text-[1.15rem] font-bold text-cobalt">
                {formatRupiah(p.price)}
              </p>
              <div className="flex gap-2 mt-4 pt-3 border-t-2 border-dashed border-ink/25">
                <button
                  className="btn btn-ghost btn-small flex-1"
                  onClick={() => openEdit(p)}
                >
                  ✏️ Edit
                </button>
                <button
                  className="btn btn-danger btn-small flex-1"
                  onClick={() => setModal({ type: 'delete', product: p })}
                >
                  🗑️ Hapus
                </button>
              </div>
              <Link
                to={`/products/${p.id}`}
                className="mt-3 text-center font-mono text-[0.72rem] font-bold text-cobalt hover:underline"
              >
                Lihat detail →
              </Link>
            </article>
          ))}
        </div>
      )}

      <p className="mt-4 text-center font-mono text-[0.76rem] font-bold tracking-wide text-ink-soft">
        Menampilkan {filtered.length} dari {products.length} produk
      </p>

      {modal?.type === 'add' && (
        <Modal onClose={closeModal}>
          <ProductForm
            title="Tambah Produk"
            subtitle="Masukkan nama dan harga produk baru."
            name={name}
            price={price}
            onName={setName}
            onPrice={setPrice}
            onSubmit={handleSubmit}
            onCancel={closeModal}
            submitLabel="Simpan Produk"
          />
        </Modal>
      )}

      {modal?.type === 'edit' && (
        <Modal onClose={closeModal}>
          <ProductForm
            title="Edit Produk"
            subtitle="Perbarui informasi produk yang sudah ada."
            id={modal.product.id}
            name={name}
            price={price}
            onName={setName}
            onPrice={setPrice}
            onSubmit={handleSubmit}
            onCancel={closeModal}
            submitLabel="Simpan Perubahan"
          />
        </Modal>
      )}

      {modal?.type === 'delete' && (
        <Modal onClose={closeModal}>
          <div className="px-5 pt-4 pb-4 pr-14 bg-vermilion-soft border-b-2 border-ink">
            <h2 className="font-display text-[1.22rem] font-extrabold">Hapus Produk?</h2>
            <p className="mt-1 text-[0.85rem] font-semibold text-ink-soft">
              Produk tidak dapat dikembalikan.
            </p>
          </div>
          <div className="px-6 pt-5 pb-6">
            <div className="grid place-items-center w-14 h-14 mx-auto text-2xl bg-vermilion-soft border-2 border-ink rounded-lg shadow-brutal-sm">
              🗑️
            </div>
            <div className="text-center mt-4 p-4 bg-cream-soft border-2 border-ink rounded-[10px]">
              <span className="inline-block font-mono text-[0.7rem] font-bold px-2 py-0.5 rounded border-[1.5px] border-ink bg-white text-ink-soft shadow-brutal-xs">
                ID {modal.product.id}
              </span>
              <h4 className="mt-2 font-display text-lg font-extrabold">
                {modal.product.name}
              </h4>
              <p className="mt-1 font-mono text-[1.05rem] font-bold text-cobalt">
                {formatRupiah(modal.product.price)}
              </p>
            </div>
            <div className="flex justify-end gap-2.5 mt-6">
              <button className="btn btn-ghost" onClick={closeModal}>
                Batal
              </button>
              <button className="btn btn-danger-solid" onClick={handleDelete}>
                Hapus Produk
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
