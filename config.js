const { KnownDevices } = require('puppeteer');

const DESKTOP_DEVICES = {
  'Windows_Chrome_1920x1080': { deviceName: 'Windows Chrome 1920x1080', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36', viewport: { width: 1920, height: 1080 } },
  'Windows_Firefox_1366x768': { deviceName: 'Windows Firefox 1366x768', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:107.0) Gecko/20100101 Firefox/107.0', viewport: { width: 1366, height: 768 } },
  'Mac_Safari_1536x864': { deviceName: 'Mac Safari 1536x864', userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.1 Safari/605.1.15', viewport: { width: 1536, height: 864 } },
  'Linux_Chrome_2560x1440': { deviceName: 'Linux Chrome 2560x1440', userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36', viewport: { width: 2560, height: 1440 } },
  'Windows_Edge_1280x720': { deviceName: 'Windows Edge 1280x720', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36 Edg/108.0.1462.46', viewport: { width: 1280, height: 720 } },
};

const MOBILE_DEVICES = {
  'iPhone 14 Pro Max': KnownDevices['iPhone 14 Pro Max'],
  'iPhone 14 Pro': KnownDevices['iPhone 14 Pro'],
  'iPhone 14 Plus': KnownDevices['iPhone 14 Plus'],
  'iPhone 14': KnownDevices['iPhone 14'],
  'iPhone 13 Pro Max': KnownDevices['iPhone 13 Pro Max'],
  'iPhone 13 Pro': KnownDevices['iPhone 13 Pro'],
  'iPhone 13': KnownDevices['iPhone 13'],
  'iPhone 13 Mini': KnownDevices['iPhone 13 mini'],
  'iPhone 12 Pro Max': KnownDevices['iPhone 12 Pro Max'],
  'iPhone 12 Pro': KnownDevices['iPhone 12 Pro'],
  'iPhone 12': KnownDevices['iPhone 12'],
  'iPhone SE (3rd gen)': KnownDevices['iPhone SE (3rd generation)'],
  'iPhone X': KnownDevices['iPhone X'],
  'Galaxy S22 Ultra': KnownDevices['Galaxy S22 Ultra'],
  'Galaxy S22': KnownDevices['Galaxy S22'],
  'Galaxy S21 Ultra': KnownDevices['Galaxy S21 Ultra'],
  'Galaxy S21': KnownDevices['Galaxy S21'],
  'Galaxy Note 20 Ultra': KnownDevices['Galaxy Note 20 Ultra'],
  'Galaxy Note 20': KnownDevices['Galaxy Note 20'],
  'Galaxy S9+': KnownDevices['Galaxy S9+'],
  'Pixel 7 Pro': KnownDevices['Pixel 7 Pro'],
  'Pixel 7': KnownDevices['Pixel 7'],
  'Pixel 6 Pro': KnownDevices['Pixel 6 Pro'],
  'Pixel 6': KnownDevices['Pixel 6'],
  'Pixel 5': KnownDevices['Pixel 5'],
  'OnePlus 10 Pro': { name: 'OnePlus 10 Pro', userAgent: 'Mozilla/5.0 (Linux; Android 12; NE2211) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Mobile Safari/537.36', viewport: { width: 412, height: 915, deviceScaleFactor: 3.5, isMobile: true, hasTouch: true, isLandscape: false } },
  'Xiaomi 12 Pro': { name: 'Xiaomi 12 Pro', userAgent: 'Mozilla/5.0 (Linux; Android 12; 2201122C) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Mobile Safari/537.36', viewport: { width: 412, height: 915, deviceScaleFactor: 3.5, isMobile: true, hasTouch: true, isLandscape: false } },
};

const ALL_DEVICES = { ...DESKTOP_DEVICES, ...MOBILE_DEVICES };

const INDONESIAN_LOCATIONS = {
  'Asia/Jakarta': { // WIB
    timezone: 'Asia/Jakarta',
    locale: 'id-ID',
    cities: [
      { city: 'Jakarta', latitude: -6.2088, longitude: 106.8456 },
      { city: 'Surabaya', latitude: -7.2575, longitude: 112.7521 },
      { city: 'Bandung', latitude: -6.9175, longitude: 107.6191 },
      { city: 'Medan', latitude: 3.5952, longitude: 98.6722 },
      { city: 'Bekasi', latitude: -6.2383, longitude: 106.9756 },
      { city: 'Depok', latitude: -6.4025, longitude: 106.7942 },
      { city: 'Tangerang', latitude: -6.1783, longitude: 106.6319 },
      { city: 'Palembang', latitude: -2.9761, longitude: 104.7754 },
      { city: 'Semarang', latitude: -6.9667, longitude: 110.4381 },
      { city: 'Batam', latitude: 1.0456, longitude: 104.0305 },
      { city: 'Pekanbaru', latitude: 0.5071, longitude: 101.4478 },
      { city: 'Bogor', latitude: -6.5950, longitude: 106.8063 },
      { city: 'Bandar Lampung', latitude: -5.4500, longitude: 105.2667 },
      { city: 'Padang', latitude: -0.9492, longitude: 100.3543 },
      { city: 'Malang', latitude: -7.9666, longitude: 112.6326 },
      { city: 'Yogyakarta', latitude: -7.7956, longitude: 110.3695 },
      { city: 'Tasikmalaya', latitude: -7.3279, longitude: 108.2203 },
      { city: 'Pontianak', latitude: -0.0272, longitude: 109.3405 },
      { city: 'Serang', latitude: -6.1194, longitude: 106.1508 },
      { city: 'Jambi', latitude: -1.5897, longitude: 103.6131 },
      { city: 'Surakarta', latitude: -7.5667, longitude: 110.8167 },
      { city: 'Cimahi', latitude: -6.8919, longitude: 107.5444 },
      { city: 'Cilegon', latitude: -6.0181, longitude: 106.0539 },
      { city: 'Bengkulu', latitude: -3.7928, longitude: 102.2606 },
      { city: 'Sukabumi', latitude: -6.9233, longitude: 106.9256 },
      { city: 'Cirebon', latitude: -6.7063, longitude: 108.5572 },
      { city: 'Pekalongan', latitude: -6.8881, longitude: 109.6753 },
      { city: 'Kediri', latitude: -7.8167, longitude: 112.0167 },
      { city: 'Madiun', latitude: -7.6300, longitude: 111.5200 },
      { city: 'Tegal', latitude: -6.8694, longitude: 109.1403 },
      { city: 'Binjai', latitude: 3.6000, longitude: 98.4833 },
      { city: 'Pematangsiantar', latitude: 2.9667, longitude: 99.0667 },
      { city: 'Banda Aceh', latitude: 5.5500, longitude: 95.3167 },
      { city: 'Pangkalpinang', latitude: -2.1333, longitude: 106.1333 },
      { city: 'Tanjungpinang', latitude: 0.9167, longitude: 104.4500 },
    ]
  },
  'Asia/Makassar': { // WITA
    timezone: 'Asia/Makassar',
    locale: 'id-ID',
    cities: [
      { city: 'Makassar', latitude: -5.1477, longitude: 119.4327 },
      { city: 'Denpasar', latitude: -8.6500, longitude: 115.2167 },
      { city: 'Banjarmasin', latitude: -3.3167, longitude: 114.5900 },
      { city: 'Samarinda', latitude: -0.5021, longitude: 117.1536 },
      { city: 'Balikpapan', latitude: -1.2692, longitude: 116.8254 },
      { city: 'Manado', latitude: 1.4748, longitude: 124.8421 },
      { city: 'Kupang', latitude: -10.1771, longitude: 123.5981 },
      { city: 'Mataram', latitude: -8.5833, longitude: 116.1167 },
      { city: 'Palu', latitude: -0.8987, longitude: 119.8707 },
      { city: 'Kendari', latitude: -3.9959, longitude: 122.5149 },
      { city: 'Gorontalo', latitude: 0.5408, longitude: 123.0628 },
      { city: 'Palangkaraya', latitude: -2.2167, longitude: 113.9167 },
      { city: 'Tarakan', latitude: 3.3000, longitude: 117.6333 },
    ]
  },
  'Asia/Jayapura': { // WIT
    timezone: 'Asia/Jayapura',
    locale: 'id-ID',
    cities: [
      { city: 'Jayapura', latitude: -2.5333, longitude: 140.7167 },
      { city: 'Ambon', latitude: -3.6553, longitude: 128.1906 },
    ]
  }
};

module.exports = {
  DESKTOP_DEVICES,
  MOBILE_DEVICES,
  ALL_DEVICES,
  INDONESIAN_LOCATIONS,
};
