import { Navigate, Route, Routes } from 'react-router-dom';
import ProductList from './pages/ProductList.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 flex items-center justify-between gap-4 flex-wrap py-4 px-7 bg-white border-b-[2.5px] border-ink">
        <div className="flex items-center gap-3.5">
          <div className="grid place-items-center w-12 h-12 rounded-lg bg-marigold border-[2.5px] border-ink shadow-brutal-sm -rotate-3 text-xl transition-transform hover:rotate-2 hover:scale-105">
            📦
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-display text-[1.38rem] font-extrabold leading-tight tracking-tight">
                Manajemen Produk
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded border-[1.5px] border-ink bg-marigold text-ink font-mono text-[0.68rem] font-bold tracking-wide shadow-brutal-xs">
                TUGAS 4
              </span>
            </div>
            <p className="mt-0.5 text-[0.82rem] font-medium text-ink-soft">
              CRUD + React Router + Tailwind CSS
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center px-3 py-1 rounded-md border-[1.5px] border-ink bg-cream-soft font-mono text-[0.74rem] font-bold tracking-wide shadow-brutal-xs">
            EXPRESS // PRISMA // REACT
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1300px] mx-auto px-7 pt-6 pb-12">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="py-3.5 px-7 border-t-[2.5px] border-ink bg-white text-ink-soft font-mono text-[0.76rem] font-bold text-center tracking-wide">
        PEMWEB // TUGAS 4 — MANAJEMEN PRODUK
      </footer>
    </div>
  );
}
