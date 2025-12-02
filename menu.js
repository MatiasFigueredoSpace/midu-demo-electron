const { app, Menu } = require('electron');

const setMainMenu = (mainWindow) => {
    const template = [
        {
            label: app.name,
            submenu: [
                { role: 'about'},
                { type: 'separator'},
                { role: 'services'},
                { role: 'hide'},
                { role: 'hideothers'},
                { type: 'separator'},
                { role: 'unhide'},
                { type: 'separator'},
                { role: 'quit'},
                { role: 'close'},
                { role: 'closeAll'},
            ]
        }, 
        {
            label: 'Theme',
            submenu: [
                {
                    label: 'Light',
                    click: () => {
                        mainWindow.webContents.send('update-theme', 'light');
                    }
                },
                {
                    label: 'Dark',
                    click: () => {
                        mainWindow.webContents.send('update-theme', 'dark');
                    }
                }
            ]
        },
        {
            label: 'View',
            submenu: [
              { role: 'reload' },
              { role: 'forceReload' },
              { role: 'toggleDevTools' },
              { type: 'separator' },
              { role: 'resetZoom' },
              { role: 'zoomIn' },
              { role: 'zoomOut' },
              { type: 'separator' },
              { role: 'togglefullscreen' }
            ]
        }
    ];
    Menu.setApplicationMenu(Menu.buildFromTemplate(template));
};

module.exports = { setMainMenu };