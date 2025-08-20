const urlInput = document.getElementById('url');
const viewsInput = document.getElementById('views');
const workersInput = document.getElementById('workers');
const durationInput = document.getElementById('duration');
const deviceInput = document.getElementById('device');
const headlessInput = document.getElementById('headless');
const startBtn = document.getElementById('start-btn');
const logOutput = document.getElementById('log-output');

// Menambahkan listener ke tombol start
startBtn.addEventListener('click', () => {
  const url = urlInput.value;
  const views = parseInt(viewsInput.value, 10);
  const workers = parseInt(workersInput.value, 10);
  const duration = parseInt(durationInput.value, 10);
  const device = deviceInput.value;
  const headless = headlessInput.checked;

  if (!url || !views || !workers || !duration) {
    logOutput.textContent = 'Semua field harus diisi!';
    return;
  }

  // Menonaktifkan tombol saat simulasi berjalan
  startBtn.disabled = true;
  logOutput.textContent = 'Mempersiapkan simulasi...\n';

  // Mengirim data ke proses utama melalui preload script
  window.electronAPI.startSimulation({ url, views, workers, duration, device, headless });
});

// Menerima log dari proses utama dan menampilkannya
window.electronAPI.onLog((message) => {
  logOutput.textContent += message + '\n';
  logOutput.scrollTop = logOutput.scrollHeight; // Auto-scroll ke bawah

  if (message.includes('SIMULASI SELESAI')) {
    startBtn.disabled = false; // Aktifkan kembali tombol setelah selesai
  }
});