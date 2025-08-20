const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs/promises');
const puppeteer = require('puppeteer-extra');
const { KnownDevices } = require('puppeteer');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const { DESKTOP_DEVICES, MOBILE_DEVICES, ALL_DEVICES, INDONESIAN_LOCATIONS } = require('./config.js');

puppeteer.use(StealthPlugin());


// --- SELESAI KONFIGURASI ---

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  mainWindow.loadFile('renderer/index.html');
}

app.whenReady().then(createWindow);
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.on('start-simulation', (event, { url, views, workers, duration, device, headless }) => {
  runSimulation(url, views, workers, duration, device, headless, event.sender);
});

async function runWorker(workerId, url, viewsToDo, duration, deviceOption, headless, profilePath, sender) {
  const log = (message) => {
    const formattedMessage = `[Worker ${workerId}] ${message}`;
    console.log(formattedMessage);
    sender.send('log', formattedMessage);
  };

  for (let i = 1; i <= viewsToDo; i++) {
    log(`Memulai view ${i} dari ${viewsToDo}`);
    let browser;
    try {
      // Bersihkan dan buat ulang folder profil untuk sesi yang benar-benar baru
      await fs.rm(profilePath, { recursive: true, force: true });
      await fs.mkdir(profilePath, { recursive: true });

      log(`Meluncurkan (Headless: ${headless})...`);
      browser = await puppeteer.launch({ headless: headless, userDataDir: profilePath });
      
      const page = await browser.newPage();

      // Logika Emulasi Perangkat
      let emulatedDevice;
      const deviceKeys = {
        random_all: Object.keys(ALL_DEVICES),
        random_desktop: Object.keys(DESKTOP_DEVICES),
        random_mobile: Object.keys(MOBILE_DEVICES),
      };

      if (deviceKeys[deviceOption]) {
        const randomKey = deviceKeys[deviceOption][Math.floor(Math.random() * deviceKeys[deviceOption].length)];
        emulatedDevice = ALL_DEVICES[randomKey];
      } else {
        emulatedDevice = ALL_DEVICES[deviceOption];
      }

      // Terapkan emulasi
      if (emulatedDevice) {
        if (emulatedDevice.userAgent) { // Ciri khas device descriptor mobile dari puppeteer
          await page.emulate(emulatedDevice);
          log(`Emulasi: ${emulatedDevice.name}`);
        } else if (emulatedDevice.viewport) { // Ini adalah viewport desktop kustom kita
          await page.setViewport(emulatedDevice.viewport);
          log(`Emulasi: ${emulatedDevice.deviceName}`);
        }
      }

      // Pilih zona waktu secara acak
      const timezones = Object.keys(INDONESIAN_LOCATIONS);
      const randomTimezoneKey = timezones[Math.floor(Math.random() * timezones.length)];
      const locationData = INDONESIAN_LOCATIONS[randomTimezoneKey];

      // Pilih kota secara acak dari dalam zona waktu itu
      const randomCity = locationData.cities[Math.floor(Math.random() * locationData.cities.length)];

      // Terapkan Timezone, Geolocation, dan Bahasa
      await page.emulateTimezone(locationData.timezone);
      await page.setGeolocation({ latitude: randomCity.latitude, longitude: randomCity.longitude });

      // Atur bahasa
      const locale = locationData.locale;
      await page.setExtraHTTPHeaders({
          'Accept-Language': `${locale},en-US;q=0.9,en;q=0.8`
      });
      await page.evaluateOnNewDocument((locale) => {
          Object.defineProperty(navigator, 'language', { get: () => locale });
          Object.defineProperty(navigator, 'languages', { get: () => [locale, 'en-US', 'en'] });
      }, locale);

      log(`Lokasi: ${randomCity.city} | Zona Waktu: ${locationData.timezone} | Bahasa: ${locale}`);

      await page.goto(url, { waitUntil: 'networkidle2' });
      log(`Halaman dimuat. Menonton selama ${duration} detik...`);
      await new Promise(resolve => setTimeout(resolve, duration * 1000));
      
      log(`View ${i} selesai.`);
    } catch (error) {
      log(`Terjadi kesalahan pada view ${i}: ${error.message}`);
    } finally {
      if (browser) {
        await browser.close();
        log('Browser ditutup.');
      }
    }
  }
  log('Semua tugas untuk worker ini selesai.');
}

async function runSimulation(url, totalViews, numWorkers, duration, device, headless, sender) {
  const log = (message) => sender.send('log', message);
  log('================ SIMULASI DIMULAI =================');
  log(`URL: ${url}`)
  log(`Total Views: ${totalViews} | Workers: ${numWorkers} | Durasi: ${duration} detik | Perangkat: ${device} | Headless: ${headless}`);
  log('-----------------------------------------------------');

  const viewsPerWorker = Math.floor(totalViews / numWorkers);
  const extraViews = totalViews % numWorkers;
  const workerPromises = [];

  for (let i = 1; i <= numWorkers; i++) {
    const viewsForThisWorker = viewsPerWorker + (i === numWorkers ? extraViews : 0);
    if (viewsForThisWorker === 0) continue;

    const profilePath = path.join(app.getPath('temp'), `worker-profile-${i}`);
    await fs.mkdir(profilePath, { recursive: true });

    workerPromises.push(runWorker(i, url, viewsForThisWorker, duration, device, headless, profilePath, sender));
  }

  await Promise.all(workerPromises);

  log('-----------------------------------------------------');
  log('================ SIMULASI SELESAI =================');

  log('Membersihkan sisa profile workers...');
  for (let i = 1; i <= numWorkers; i++) {
    const profilePath = path.join(app.getPath('temp'), `worker-profile-${i}`);
    await fs.rm(profilePath, { recursive: true, force: true });
  }
  log('Pembersihan selesai.');
}
