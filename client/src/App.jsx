import { Navigate, Route, Routes } from 'react-router-dom';
import ProductList from './pages/ProductList.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-logo">📦</div>
          <div>
            <div className="brand-heading">
              <span className="brand-title">Manajemen Produk</span>
              <span className="issue-tag">TUGAS 3</span>
            </div>
            <p className="brand-subtitle">
              Kelola daftar produk dan harga dalam satu tempat.
            </p>
          </div>
        </div>
        <div className="header-actions">
          <span className="header-chip">EXPRESS // PRISMA // REACT</span>
        </div>
      </header>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="app-footer">
        PEMWEB // TUGAS 3 — MANAJEMEN PRODUK
      </footer>
    </div>
  );
}
