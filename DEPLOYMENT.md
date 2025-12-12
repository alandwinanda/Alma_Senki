# 🚀 Panduan Deploy Game Alma Senki

Panduan lengkap untuk mempublish game supaya bisa dimainkan oleh siapa saja di internet.

## ✅ Persiapan

Pastikan kamu sudah:
1. ✅ Build production berhasil: `npm run build:prod`
2. ✅ Push semua changes ke GitHub
3. ✅ Punya akun GitHub

## 🎯 Cara Tercepat: GitHub Pages (5 Menit!)

### Langkah 1: Merge Branch ke Main

```bash
# Pastikan semua sudah di-commit dan push
git checkout main
git merge claude/create-pc-game-sprites-01NtXcf6YJykXEp4st79E7iL
git push origin main
```

### Langkah 2: Deploy Otomatis

```bash
# Build production
npm run build:prod

# Deploy ke GitHub Pages
npm run deploy
```

Kalau ada error, lanjut ke **Cara Manual** di bawah.

### Langkah 3: Aktifkan GitHub Pages

1. Buka https://github.com/alandwinanda/Alma_Senki
2. Klik tab **Settings**
3. Scroll ke menu **Pages** (di sidebar kiri)
4. Di bagian **Source**:
   - Branch: pilih `gh-pages`
   - Folder: pilih `/ (root)`
5. Klik **Save**
6. Tunggu 2-3 menit

### Langkah 4: Buka Game!

Game akan tersedia di:
```
https://alandwinanda.github.io/Alma_Senki/
```

---

## 📋 Cara Manual (Kalau Otomatis Gagal)

### 1. Build Production

```bash
npm run build:prod
```

### 2. Buat Temporary Folder & Deploy

```bash
# Buat folder temporary
mkdir temp-deploy
cd temp-deploy

# Copy build results
cp -r ../www/* .

# Init git & push ke gh-pages branch
git init
git add .
git commit -m "Deploy game to GitHub Pages"
git branch -M gh-pages
git remote add origin https://github.com/alandwinanda/Alma_Senki.git
git push -f origin gh-pages

# Cleanup
cd ..
rm -rf temp-deploy
```

### 3. Aktifkan di GitHub Settings

Sama seperti langkah 3 di atas.

---

## 🌟 Alternatif Platform Deploy

### Netlify (Paling Mudah!)

1. Buka https://app.netlify.com/
2. Klik **"Add new site"** > **"Import an existing project"**
3. Connect dengan GitHub
4. Pilih repository `Alma_Senki`
5. Settings:
   - Build command: `npm run build:prod`
   - Publish directory: `www`
6. Klik **Deploy**

Game akan otomatis dapat URL seperti: `alma-senki.netlify.app`

**Bonus**: Setiap kali kamu push ke GitHub, Netlify akan otomatis re-deploy!

### Vercel

1. Buka https://vercel.com/
2. Klik **"Add New"** > **"Project"**
3. Import repository dari GitHub
4. Framework Preset: **Other**
5. Settings:
   - Build command: `npm run build:prod`
   - Output directory: `www`
   - Install command: `npm install`
6. Klik **Deploy**

Game akan dapat URL seperti: `alma-senki.vercel.app`

### Surge.sh (Super Cepat!)

```bash
# Install surge globally
npm install -g surge

# Build
npm run build:prod

# Deploy
cd www
surge
```

Ikuti instruksi di terminal:
- Email: masukkan email kamu
- Password: buat password baru (kalau belum punya akun)
- Domain: bisa pakai yang di-suggest atau custom

Game akan langsung online!

---

## 🔄 Update Game Setelah Deploy

Setelah game sudah online, kalau mau update:

### GitHub Pages:
```bash
npm run build:prod
npm run deploy
```

### Netlify/Vercel:
```bash
git add .
git commit -m "Update game"
git push
```
Otomatis akan re-deploy!

### Surge:
```bash
npm run build:prod
cd www
surge
```

---

## 📊 Monitoring & Statistik

### GitHub Pages
- Lihat visitor stats di: **Settings** > **Pages** > **View analytics**

### Netlify
- Dashboard ada analytics lengkap
- Bisa lihat berapa orang yang main
- Bandwidth usage, dll

### Vercel
- Dashboard juga ada analytics
- Performance monitoring
- Error tracking

---

## 🐛 Troubleshooting

### Game tidak muncul / blank screen
- Check console browser (F12)
- Pastikan base-href sudah benar di `package.json`
- Coba hard refresh: `Ctrl + Shift + R`

### 404 Not Found
- Pastikan GitHub Pages sudah diaktifkan
- Tunggu beberapa menit setelah deploy
- Check apakah branch `gh-pages` ada

### Build gagal
- Pastikan semua dependencies terinstall: `npm install`
- Clear cache: `rm -rf node_modules package-lock.json && npm install`
- Pastikan Node.js version compatible (v14-v18 recommended)

### Deploy gagal
- Check apakah punya write access ke repository
- Pastikan branch `gh-pages` tidak ter-protect
- Coba cara manual

---

## 🎉 Selamat!

Game kamu sekarang sudah online dan bisa dimainkan oleh siapa saja!

Share link-nya ke teman-teman dan social media! 🚀

**Link game:** https://alandwinanda.github.io/Alma_Senki/

---

## 📞 Butuh Bantuan?

Kalau ada masalah, cek:
1. README.md - untuk dokumentasi lengkap
2. GitHub Issues - untuk report bug
3. Check build logs di platform hosting yang kamu pakai
