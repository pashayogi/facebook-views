const { contextBridge, ipcRenderer } = require('electron');

// Exposos (membuka) fungsi yang aman ke renderer process (GUI)
contextBridge.exposeInMainWorld('electronAPI', {
  // Fungsi untuk mengirim data dari GUI ke proses utama
  startSimulation: (data) => ipcRenderer.send('start-simulation', data),
  
  // Fungsi untuk menerima log dari proses utama dan menampilkannya di GUI
  onLog: (callback) => ipcRenderer.on('log', (event, ...args) => callback(...args)),
});
