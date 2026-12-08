import { useEffect, useState } from 'react';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../api.js';

const formatRupiah = (value) => `Rp${Number(value).toLocaleString('id-ID')}`;

function Modal({ onClose, variant, children }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={variant ? `modal modal-${variant}` : 'modal'}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Tutup">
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
      <div className="modal-head">
        <div className="modal-head-text">
          <h2>
            {title}
            {id != null && <span className="modal-id-badge">ID {id}</span>}
          </h2>
          <p className="modal-subtitle">{subtitle}</p>
        </div>
      </div>
      <div className="modal-body">
        <label className="field">
          <span>Nama Produk</span>
          <input
            className="input"
            value={name}
            onChange={(e) => onName(e.target.value)}
            placeholder="Contoh: Pulpen"
            required
          />
          <small className="field-hint">Masukkan nama produk di sini.</small>
        </label>
        <label className="field">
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
          <small className="field-hint">Harga dalam satuan Rupiah.</small>
        </label>
        <div className="modal-actions">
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
      <div className="stats-grid">
        <div className="stat-card stat-tone-cobalt">
          <div className="stat-card-top">
            <span className="stat-icon-box">📋</span>
            <span className="stat-index">01</span>
          </div>
          <p className="stat-value">{products.length}</p>
          <p className="stat-label">Total Produk</p>
        </div>
        <div className="stat-card stat-tone-marigold">
          <div className="stat-card-top">
            <span className="stat-icon-box">🔍</span>
            <span className="stat-index">02</span>
          </div>
          <p className="stat-value">{filtered.length}</p>
          <p className="stat-label">Hasil Pencarian</p>
        </div>
        <div className="stat-card stat-tone-mint">
          <div className="stat-card-top">
            <span className="stat-icon-box">💰</span>
            <span className="stat-index">03</span>
          </div>
          <p className="stat-value">{formatRupiah(totalValue)}</p>
          <p className="stat-label">Total Nilai</p>
        </div>
      </div>

      {notice && <p className="notice">{notice}</p>}
      {error && <p className="error">{error}</p>}

      <div className="panel toolbar-panel">
        <div className="search-field">
          <span className="search-icon">🔎</span>
          <input
            className="input search-input"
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
        <div className="state-panel loading">Memuat data produk…</div>
      ) : filtered.length === 0 ? (
        <div className="state-panel">
          {products.length === 0
            ? 'Belum ada produk. Klik "Tambah Produk" untuk memulai.'
            : 'Produk tidak ditemukan.'}
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map((p) => (
            <article key={p.id} className="product-card">
              <div className="product-card-head">
                <span className="product-id">ID {p.id}</span>
                <h3>{p.name}</h3>
              </div>
              <p className="product-price">{formatRupiah(p.price)}</p>
              <div className="product-card-foot">
                <button className="btn btn-ghost btn-small" onClick={() => openEdit(p)}>
                  ✏️ Edit
                </button>
                <button
                  className="btn btn-danger btn-small"
                  onClick={() => setModal({ type: 'delete', product: p })}
                >
                  🗑️ Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <p className="grid-foot">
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
        <Modal onClose={closeModal} variant="danger">
          <div className="modal-head">
            <div className="modal-head-text">
              <h2>Hapus Produk?</h2>
              <p className="modal-subtitle">Produk tidak dapat dikembalikan.</p>
            </div>
          </div>
          <div className="modal-body">
            <div className="delete-icon">🗑️</div>
            <div className="delete-info panel-soft">
              <span className="product-id">ID {modal.product.id}</span>
              <h4>{modal.product.name}</h4>
              <p className="product-price">{formatRupiah(modal.product.price)}</p>
            </div>
            <div className="modal-actions">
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
