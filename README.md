# Facebook Views Simulator

Simulator tayangan **Facebook Video** berbasis **Electron + Puppeteer** dengan GUI yang user-friendly.  
Fokus: **simulasi tayangan video Facebook** dengan **emulasi perangkat multi-platform**, **lokasi Indonesia**, dan **multi-worker** untuk performa optimal.

> ⚠️ **Disclaimer**: Tool ini dibuat untuk tujuan edukasi dan testing. Gunakan secara etis & tanggung sendiri risikonya.

---

## ✨ Fitur

- ✅ **GUI Electron** yang mudah digunakan dengan form input lengkap
- ✅ **Multi-worker** untuk menjalankan simulasi secara paralel
- ✅ **Emulasi perangkat** lengkap: Desktop (Windows/Mac/Linux) + Mobile (iPhone/Android)
- ✅ **Lokasi Indonesia** dengan 3 zona waktu (WIB/WITA/WIT) + 50+ kota
- ✅ **Stealth mode** dengan puppeteer-extra untuk menghindari deteksi
- ✅ **Profile isolation** - setiap worker menggunakan profil browser terpisah
- ✅ **Headless mode** opsional untuk performa maksimal
- ✅ **Log real-time** dengan update progress simulasi

---

## 📦 Prasyarat

- **Node.js 16+** (direkomendasikan 18+)
- **npm** atau **yarn**
- OS: Windows / macOS / Linux
- Koneksi internet stabil
- **Facebook account** (untuk akses video)

---

## 🚀 Instalasi

1) **Clone/Download project**
```bash
cd facebook-views
```

2) **Install dependencies**
```bash
npm install
```

3) **Jalankan aplikasi**
```bash
npm start
```

---

## 🎯 Cara Penggunaan

### 1. **Input Konfigurasi**

- **Facebook Video URL**: Paste URL video Facebook yang ingin disimulasikan
- **Total Views**: Jumlah total tayangan yang diinginkan
- **Jumlah Worker**: Berapa browser yang berjalan paralel (default: 2)
- **Durasi Tonton**: Berapa detik setiap "view" menonton (default: 15s)
- **Emulasi Perangkat**: Pilih device atau random (desktop/mobile)
- **Headless Mode**: Centang untuk jalankan tanpa GUI browser

### 2. **Contoh Konfigurasi**

```
URL: https://www.facebook.com/watch/?v=10159251354396540
Total Views: 50
Workers: 5
Durasi: 20 detik
Device: random_mobile
Headless: ✓
```

**Hasil**: 5 browser akan berjalan paralel, masing-masing handle 10 views, setiap view menonton 20 detik.

---

## 🔧 Konfigurasi Lanjutan

### **Device Emulation**

#### **Desktop Devices**
- Windows Chrome 1920x1080
- Windows Firefox 1366x768  
- Mac Safari 1536x864
- Linux Chrome 2560x1440
- Windows Edge 1280x720

#### **Mobile Devices**
- **iPhone**: 14 Pro Max, 14 Pro, 14 Plus, 14, 13 series, 12 series, SE, X
- **Samsung**: Galaxy S22 Ultra, S22, S21 Ultra, S21, Note 20 series, S9+
- **Google**: Pixel 7 Pro, 7, 6 Pro, 6, 5
- **Android**: OnePlus 10 Pro, Xiaomi 12 Pro

#### **Random Options**
- `random_all`: Acak dari semua device
- `random_desktop`: Acak dari device desktop saja
- `random_mobile`: Acak dari device mobile saja

### **Lokasi Indonesia**

#### **WIB (Asia/Jakarta)**
Jakarta, Surabaya, Bandung, Medan, Bekasi, Depok, Tangerang, Palembang, Semarang, Batam, Pekanbaru, Bogor, Bandar Lampung, Padang, Malang, Yogyakarta, Tasikmalaya, Pontianak, Serang, Jambi, Surakarta, Cimahi, Cilegon, Bengkulu, Sukabumi, Cirebon, Pekalongan, Kediri, Madiun, Tegal, Binjai, Pematangsiantar, Banda Aceh, Pangkalpinang, Tanjungpinang

#### **WITA (Asia/Makassar)**
Makassar, Denpasar, Banjarmasin, Samarinda, Balikpapan, Manado, Kupang, Mataram, Palu, Kendari, Gorontalo, Palangkaraya, Tarakan

#### **WIT (Asia/Jayapura)**
Jayapura, Ambon

---

## 🏗️ Arsitektur

```
facebook-views/
├── main.js              # Main process Electron
├── preload.js           # Bridge antara main & renderer
├── config.js            # Konfigurasi device & lokasi
├── renderer/            # Frontend GUI
│   ├── index.html       # Interface utama
│   ├── renderer.js      # Logic frontend
│   └── style.css        # Styling
└── package.json         # Dependencies & scripts
```

### **Flow Kerja**

1. **User input** konfigurasi di GUI
2. **Main process** menerima data via IPC
3. **Worker system** membuat browser instances paralel
4. **Profile isolation** - setiap worker punya profil terpisah
5. **Device emulation** - random device + lokasi Indonesia
6. **Stealth mode** - puppeteer-extra untuk anti-deteksi
7. **Real-time logging** - update progress ke GUI

---

## ⚙️ Konfigurasi Lanjutan

### **Custom Device**

Tambahkan device baru di `config.js`:

```javascript
const CUSTOM_DEVICE = {
  'My Custom Device': {
    deviceName: 'Custom Device Name',
    userAgent: 'Mozilla/5.0 (Custom UA String)',
    viewport: { width: 1920, height: 1080 }
  }
};
```

### **Custom Location**

Tambahkan kota baru di `INDONESIAN_LOCATIONS`:

```javascript
'Asia/Jakarta': {
  timezone: 'Asia/Jakarta',
  locale: 'id-ID',
  cities: [
    // ... existing cities
    { city: 'Kota Baru', latitude: -6.1234, longitude: 106.5678 }
  ]
}
```

---

## 💡 Tips & Best Practice

### **Optimasi Performa**
- Gunakan **headless mode** untuk simulasi besar
- **Worker count** = CPU cores (2-4 optimal)
- **Durasi tonton** minimal 10-15 detik untuk natural

### **Anti-Deteksi**
- **Random device** untuk variasi fingerprint
- **Random location** untuk geolocation yang berbeda
- **Profile isolation** mencegah sharing cookies/session

### **Stability**
- **Network idle** wait untuk loading sempurna
- **Error handling** dengan retry mechanism
- **Cleanup profile** setelah setiap session

---

## ❓ Troubleshooting

### **1) Electron tidak bisa start**
```bash
# Hapus node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install
```

### **2) Puppeteer error "No usable sandbox"**
```bash
# Linux: jalankan dengan --no-sandbox
# Windows: pastikan antivirus tidak block
# Mac: pastikan permission folder
```

### **3) Facebook block/rate limit**
- Kurangi jumlah worker (1-2)
- Tambah delay antar request
- Gunakan proxy/VPN rotation
- Variasi device emulation

### **4) Memory leak/performance drop**
- Restart aplikasi setelah simulasi besar
- Monitor memory usage
- Kurangi worker count
- Cleanup profile secara berkala

---

## 🔒 Keamanan & Privasi

- **Profile isolation** - setiap worker punya profil terpisah
- **No data persistence** - profil dihapus setelah selesai
- **Local only** - tidak ada data yang dikirim ke server eksternal
- **Stealth mode** - mengurangi fingerprint browser

---

## 🧪 Testing & Development

### **Development Mode**
```bash
# Install dependencies development
npm install --save-dev electron-reload

# Hot reload untuk development
npm run dev
```

### **Build Production**
```bash
# Build untuk distribusi
npm run build

# Package dengan electron-builder
npm run package
```

---

## 📊 Monitoring & Logs

### **Real-time Logs**
- Progress setiap worker
- Device yang digunakan
- Lokasi yang dipilih
- Error handling
- Completion status

### **Performance Metrics**
- Total waktu simulasi
- Views per worker
- Success rate
- Memory usage

---

## 🚨 Batasan & Keterbatasan

- **Facebook ToS**: Gunakan sesuai Terms of Service
- **Rate limiting**: Facebook bisa block IP jika terlalu agresif
- **Device detection**: Facebook bisa detect automation
- **Account risk**: Gunakan account testing, bukan utama

---

## 📜 Lisensi

Gunakan secara internal/pribadi. Jika hendak dipublikasikan ulang, sertakan atribusi pembuat skrip.

---

## 🤝 Kontribusi

Untuk fitur baru atau bug fix:
1. Fork repository
2. Buat feature branch
3. Commit changes
4. Push ke branch
5. Buat Pull Request

---

## 📞 Support

Jika ada masalah atau pertanyaan:
- Buat issue di repository
- Deskripsikan error dengan detail
- Sertakan log error dan konfigurasi
- Screenshot jika diperlukan
