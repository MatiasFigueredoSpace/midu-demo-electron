const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronApi', {
    onUpdateTheme: (callback) => ipcRenderer.on('update-theme', callback)
});