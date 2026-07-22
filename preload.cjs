const {
    contextBridge,
    ipcRenderer
} = require("electron");


console.log("PRELOAD AKTIF");


contextBridge.exposeInMainWorld(
    "electronAPI",
    {

        selectFolder: () =>
            ipcRenderer.invoke(
                "select-folder"
            )

    }
);