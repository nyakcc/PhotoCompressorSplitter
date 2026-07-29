import {
    app,
    BrowserWindow,
    dialog,
    ipcMain
} from "electron";

import path from "path";
import { fileURLToPath } from "url";

import { scanSubFolders } from "./src/core/scanService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mainWindow = null;

function createWindow() {

    if (mainWindow) {
        return;
    }

    mainWindow = new BrowserWindow({

        width: 900,
        height: 700,

        webPreferences: {

            preload: path.join(__dirname, "preload.cjs"),

            contextIsolation: true,

            nodeIntegration: false

        }

    });

    mainWindow.loadFile(
        path.join(
            __dirname,
            "src",
            "ui",
            "index.html"
        )
    );

    mainWindow.on(
        "closed",
        () => {

            mainWindow = null;

        }
    );

}

export function sendProgress(data) {

    if (!mainWindow) {
        return;
    }

    if (mainWindow.isDestroyed()) {
        return;
    }

    mainWindow.webContents.send(
        "process-progress",
        data
    );

}

ipcMain.handle(
    "select-folder",
    async () => {

        const result =
            await dialog.showOpenDialog(
                mainWindow,
                {

                    properties: [
                        "openDirectory"
                    ]

                }
            );

        if (result.canceled) {
            return null;
        }

        return result.filePaths[0];

    }
);

ipcMain.handle(
    "scan-folder",
    async (_, folderPath) => {

        try {

            return scanSubFolders(folderPath);

        } catch (err) {

            console.error(
                "[SCAN ERROR]",
                err
            );

            return [];

        }

    }
);

app.whenReady().then(() => {

    createWindow();

    app.on(
        "activate",
        () => {

            if (
                BrowserWindow.getAllWindows().length === 0
            ) {

                createWindow();

            }

        }
    );

});

app.on(
    "window-all-closed",
    () => {

        if (process.platform !== "darwin") {

            app.quit();

        }

    }
);