import { 
    app, 
    BrowserWindow, 
    dialog, 
    ipcMain 
} from "electron";

console.log("MAIN PROCESS START");

import path from "path";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


let mainWindow;


function createWindow() {

    console.log("CREATE WINDOW");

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
        path.join(__dirname, "src/ui/index.html")
    );

}


ipcMain.handle(
    "select-folder",
    async () => {

        const result = await dialog.showOpenDialog({
            properties: [
                "openDirectory"
            ]
        });


        if (result.canceled) {
            return null;
        }


        return result.filePaths[0];

    }
);



app.whenReady().then(() => {
    createWindow();
});



app.on(
    "window-all-closed",
    () => {

        if (process.platform !== "darwin") {
            app.quit();
        }

    }
);