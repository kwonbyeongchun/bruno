const { ipcMain } = require('electron');
const os = require('os');
const { BrowserWindow } = require('electron');
const { version } = require('../../package.json');
const aboutBruno = require('./about-bruno');

// Builds the native application menu template. `t` is a translate function bound to the
// language saved in preferences (see menu-i18n.js) — the main process can't use react-i18next.
const buildMenuTemplate = (t) => [
  {
    label: t('COLLECTION'),
    submenu: [
      {
        label: t('OPEN_COLLECTION'),
        click() {
          ipcMain.emit('menu:open-collection');
        }
      },
      {
        label: t('OPEN_RECENT'),
        role: 'recentdocuments',
        visible: os.platform() == 'darwin',
        submenu: [
          {
            label: t('CLEAR_RECENT'),
            role: 'clearrecentdocuments'
          }
        ]
      },
      { type: 'separator' },
      {
        label: t('QUIT'),
        click() {
          ipcMain.emit('main:start-quit-flow');
        }
      },
      {
        label: t('FORCE_QUIT'),
        click() {
          process.exit();
        }
      }
    ]
  },
  {
    label: t('EDIT'),
    submenu: [
      { role: 'undo' },
      { role: 'redo' },
      { type: 'separator' },
      { role: 'cut' },
      { role: 'copy' },
      { role: 'paste' },
      { role: 'selectAll' },
      { type: 'separator' },
      { role: 'hide' },
      { role: 'hideOthers' }
    ]
  },
  {
    label: t('VIEW'),
    submenu: [
      { role: 'toggledevtools' },
      { type: 'separator' },
      {
        label: t('ACTUAL_SIZE'),
        accelerator: 'CommandOrControl+0',
        registerAccelerator: false,
        click() {
          ipcMain.emit('menu:reset-zoom');
        }
      },
      {
        label: t('ZOOM_IN'),
        accelerator: 'CommandOrControl+Plus',
        registerAccelerator: false,
        click() {
          ipcMain.emit('menu:zoom-in');
        }
      },
      {
        label: t('ZOOM_OUT'),
        accelerator: 'CommandOrControl+-',
        registerAccelerator: false,
        click() {
          ipcMain.emit('menu:zoom-out');
        }
      },
      { type: 'separator' },
      { role: 'togglefullscreen' }
    ]
  },
  {
    role: 'window',
    submenu: [{ role: 'minimize' }, { role: 'close', accelerator: 'CommandOrControl+Shift+Q' }]
  },
  {
    role: 'help',
    submenu: [
      {
        label: t('ABOUT_BRUNO'),
        click: () => {
          const aboutWindow = new BrowserWindow({
            width: 350,
            height: 250,
            webPreferences: {
              nodeIntegration: true
            }
          });
          aboutWindow.removeMenu();
          aboutWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(aboutBruno({ version }))}`);
        }
      },
      { label: t('DOCUMENTATION'), click: () => ipcMain.emit('main:open-docs') }
    ]
  }
];

module.exports = buildMenuTemplate;
