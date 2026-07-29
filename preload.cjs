const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld(
    "electronAPI",
    {

        // ==========================================
        // Folder
        // ==========================================

        selectFolder() {

            return ipcRenderer.invoke(
                "select-folder"
            );

        },

        scanFolder(folderPath) {

            return ipcRenderer.invoke(
                "scan-folder",
                folderPath
            );

        },

        // ==========================================
        // Process
        // ==========================================

        startProcess(job) {

            return ipcRenderer.invoke(
                "start-process",
                job
            );

        },

        cancelProcess() {

            return ipcRenderer.invoke(
                "cancel-process"
            );

        },

        // ==========================================
        // Progress
        // ==========================================

        onProgress(callback) {

            ipcRenderer.removeAllListeners(
                "process-progress"
            );

            ipcRenderer.on(
                "process-progress",
                (_, data) => {

                    callback(data);

                }
            );

        },

        removeProgressListener() {

            ipcRenderer.removeAllListeners(
                "process-progress"
            );

        },

        // ==========================================
        // Dialog
        // ==========================================

        showError(title, message) {

            return ipcRenderer.invoke(
                "show-error",
                {
                    title,
                    message
                }
            );

        },

        showMessage(title, message) {

            return ipcRenderer.invoke(
                "show-message",
                {
                    title,
                    message
                }
            );

        }

    }
);