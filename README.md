# Products API
## Cara menjalankan

1. Nyalakan database PostgreSQL via Docker:

   ```bash
   docker compose up -d
   ```

2. Jalankan migrasi Prisma

   ```bash
   npx prisma migrate dev
   ```

3. run server:

   ```bash
   node app.js
   ```

   Server: http://localhost:3000

## Endpoint

| Method | Path           | Deskripsi                                         | Status    |
|--------|----------------|---------------------------------------------------|-----------|
| GET    | /hello         | Tes server                                        | 200       |
| GET    | /products      | Menampilkan seluruh data                          | 200       |
| GET    | /products/:id  | Detail produk berdasarkan ID                      | 200 / 404 |
| POST   | /products      | Membuat data baru (body: `name`, `price`)         | 201 / 400 |
| PUT    | /products/:id  | Mengupdate data yang sudah ada (body sama dengan POST + id di URL) | 200 / 400 / 404 |
| DELETE | /products/:id  | Menghapus data yang sudah ada (berdasarkan id)    | 200 / 404 |


![alt text](image-6.png)
![alt text](image-7.png)
![alt text](image-8.png)
![alt text](image-9.png)
![alt text](image-11.png)
![alt text](image-12.png)
![alt text](image-13.png)
![alt text](image-14.png)
![alt text](image-15.png)
![alt text](image-16.png)

## Frontend (React + React Router)

Frontend ada di folder `client/` (Vite + React + React Router) dan memakai API di atas.

### Menjalankan frontend

```bash
cd client
npm install
npm run dev
```

Buka: http://localhost:5173 — pastikan API sudah jalan dulu di port 3000 (CORS sudah diaktifkan di `app.js`).

### Halaman

| Path            | Halaman       | Isi                                 |
|-----------------|---------------|-------------------------------------|
| `/`             | redirect      | Ke `/products`                      |
| `/products`     | ProductList   | Daftar produk + tambah, edit, hapus |
| `/products/:id` | ProductDetail | Detail sesuai ID + link kembali     |
| `*`             | NotFound      | Pesan 404 + link kembali            |
