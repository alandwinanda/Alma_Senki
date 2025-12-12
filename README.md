# Alma Senki - Web Game Demo

Game web 2D sederhana yang dibuat dengan **Phaser 3** dan **Angular/Ionic**, menampilkan karakter yang dapat bergerak dan melompat.

## 🎮 Fitur Game

- ✅ Kontrol karakter kiri-kanan menggunakan arrow keys
- ✅ Mekanik lompat dengan tombol Spasi atau arrow up
- ✅ Sistem platform dengan collision detection
- ✅ Physics berbasis Arcade (gravity, bounce, dll)
- ✅ Responsive canvas game

## 🎯 Kontrol

| Tombol | Aksi |
|--------|------|
| ← / → | Gerak kiri/kanan |
| Spasi / ↑ | Lompat |

## 🚀 Menjalankan Game

### Prerequisites

- Node.js (tested with v22.x)
- npm

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm start
```

Game akan berjalan di `http://localhost:4200/`

### Build Production

```bash
npm run build:prod
```

Output akan ada di folder `www/`

## 🌐 Deploy Game ke Internet

Ada beberapa cara untuk deploy game supaya bisa dimainkan online:

### Option 1: GitHub Pages (Recommended - GRATIS!)

**Cara Otomatis:**

```bash
# 1. Build production
npm run build:prod

# 2. Deploy ke GitHub Pages
npm run deploy
```

Game akan otomatis di-deploy ke: `https://alandwinanda.github.io/Alma_Senki/`

**Cara Manual:**

```bash
# 1. Build production
npm run build:prod

# 2. Push ke branch gh-pages
cd www
git init
git add .
git commit -m "Deploy to GitHub Pages"
git branch -M gh-pages
git remote add origin https://github.com/alandwinanda/Alma_Senki.git
git push -f origin gh-pages
```

**Aktifkan GitHub Pages:**
1. Buka repository di GitHub: https://github.com/alandwinanda/Alma_Senki
2. Klik **Settings** > **Pages**
3. Di **Source**, pilih branch `gh-pages` dan folder `/ (root)`
4. Klik **Save**
5. Game akan tersedia di: `https://alandwinanda.github.io/Alma_Senki/`

### Option 2: Netlify (GRATIS!)

1. Daftar di https://netlify.com
2. Connect repository GitHub Anda
3. Build command: `npm run build:prod`
4. Publish directory: `www`
5. Deploy!

Game akan dapat URL seperti: `https://alma-senki.netlify.app`

### Option 3: Vercel (GRATIS!)

1. Daftar di https://vercel.com
2. Import repository dari GitHub
3. Framework: Angular
4. Build command: `npm run build:prod`
5. Output directory: `www`
6. Deploy!

Game akan dapat URL seperti: `https://alma-senki.vercel.app`

### Option 4: Surge.sh (Super Cepat - GRATIS!)

```bash
# Install surge
npm install -g surge

# Build production
npm run build:prod

# Deploy
cd www
surge
```

Ikuti instruksi, game akan dapat URL seperti: `https://alma-senki.surge.sh`

## 📁 Struktur Project

```
Alma_Senki/
├── src/
│   ├── app/
│   │   ├── game/               # Game component
│   │   │   ├── scenes/         # Phaser game scenes
│   │   │   │   └── game-scene.ts
│   │   │   ├── game.component.ts
│   │   │   ├── game.component.html
│   │   │   └── game.component.scss
│   │   └── ...
│   ├── assets/
│   │   └── sprites/            # Folder untuk sprite images
│   └── ...
├── package.json
└── README.md
```

## 🎨 Mengganti Sprite

Saat ini game menggunakan **placeholder graphics** (kotak hijau dengan mata).

Untuk menggunakan sprite yang sebenarnya:

1. Save sprite image (misalnya `female-character.png`) ke folder `src/assets/sprites/`

2. Edit file `src/app/game/scenes/game-scene.ts`:
   - Pada method `preload()`, ganti:
   ```typescript
   this.createPlaceholderGraphics();
   ```

   Dengan:
   ```typescript
   this.load.spritesheet('player', 'assets/sprites/female-character.png', {
     frameWidth: 32,  // sesuaikan dengan ukuran frame sprite
     frameHeight: 48
   });
   ```

3. Ubah animasi di method `createPlayer()` sesuai dengan frame sprite yang tersedia

## 🛠️ Teknologi

- **Phaser 3** - HTML5 game framework
- **Angular 7** - Frontend framework
- **Ionic 4** - UI components
- **TypeScript** - Programming language
- **Webpack** - Module bundler

## 📝 TODO / Pengembangan Selanjutnya

- [ ] Integrasi sprite karakter wanita yang sebenarnya
- [ ] Tambah lebih banyak level
- [ ] Sistem scoring
- [ ] Enemies dan obstacles
- [ ] Sound effects dan background music
- [ ] Power-ups dan collectibles
- [ ] Mobile touch controls
- [ ] Save/load game state

## 🐛 Known Issues

- Beberapa deprecation warnings (tidak mempengaruhi fungsionalitas)
- Perlu Node.js legacy OpenSSL provider untuk build (sudah dikonfigurasi di package.json)

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

Created for Alma Senki game project
