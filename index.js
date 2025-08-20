const puppeteer = require('puppeteer');

// --- KONFIGURASI ---
const FACEBOOK_VIDEO_URL = 'https://www.facebook.com/watch/?v=10159251354396540'; // Ganti dengan URL video Facebook Anda
const NUMBER_OF_VIEWS = 10; // Jumlah tayangan yang ingin disimulasikan
const HEADLESS_MODE = true; // Ganti ke `false` untuk melihat browser bekerja
// --- SELESAI KONFIGURASI ---

/**
 * Fungsi utama untuk menjalankan simulasi
 */
async function runSimulation() {
  console.log('Memulai simulasi tayangan Facebook...');
  console.log(`URL Video: ${FACEBOOK_VIDEO_URL}`);
  console.log(`Target Tayangan: ${NUMBER_OF_VIEWS}`);
  console.log('------------------------------------');

  for (let i = 1; i <= NUMBER_OF_VIEWS; i++) {
    console.log(`[${i}/${NUMBER_OF_VIEWS}] Meluncurkan browser...`);
    let browser;
    try {
      browser = await puppeteer.launch({
        headless: HEADLESS_MODE,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--no-first-run',
          '--no-zygote',
          '--single-process', // See https://crbug.com/755250
          '--disable-gpu',
        ],
      });

      const page = await browser.newPage();
      await page.goto(FACEBOOK_VIDEO_URL, { waitUntil: 'networkidle2' });

      console.log(`[${i}/${NUMBER_OF_VIEWS}] Halaman dimuat. Menunggu beberapa detik untuk simulasi...`);
      
      // Tunggu beberapa detik untuk mensimulasikan waktu tonton
      await new Promise(resolve => setTimeout(resolve, 7000)); // 7 detik

      console.log(`[${i}/${NUMBER_OF_VIEWS}] Selesai. Menutup browser.`);
      
    } catch (error) {
      console.error(`[${i}/${NUMBER_OF_VIEWS}] Terjadi kesalahan:`, error.message);
    } finally {
      if (browser) {
        await browser.close();
      }
    }
    console.log('------------------------------------');
  }

  console.log('Simulasi selesai.');
}

runSimulation();
