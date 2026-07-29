import { state } from "../core/state.js";
import { formatBytes } from "../utils/formatter.js";

let selectedFolder = "";

const browseBtn = document.getElementById("browseBtn");
const scanBtn = document.getElementById("scanBtn");

const folderPath = document.getElementById("folderPath");
const folderList = document.getElementById("folderList");

browseBtn.addEventListener(
    "click",
    async () => {

        const folder =
            await window.electronAPI.selectFolder();

        if (!folder) return;

        selectedFolder = folder;

        folderPath.textContent = folder;

        folderList.innerHTML =
            "Klik Scan untuk membaca subfolder.";

        state.clearFolders();

    }
);

scanBtn.addEventListener(
    "click",
    async () => {

        if (!selectedFolder) {

            alert("Pilih folder terlebih dahulu.");

            return;

        }

        scanBtn.disabled = true;

        folderList.innerHTML = "Scanning...";

        try {

            const folders =
                await window.electronAPI.scanFolder(
                    selectedFolder
                );

            state.clearFolders();

            folders.forEach(folder => {

                state.addFolder(folder);

            });

            renderFolders();

        } catch (err) {

            console.error(err);

            folderList.innerHTML =
                "Terjadi kesalahan saat scan.";

        }

        scanBtn.disabled = false;

    }
);

function renderFolders() {

    const folders = state.getFolders();

    if (folders.length === 0) {

        folderList.innerHTML =
            "Tidak ada subfolder.";

        return;

    }

    folderList.innerHTML = "";

    folders.forEach(folder => {

        const row =
            document.createElement("div");

        row.className = "folder-row";

        row.innerHTML = `
            <label style="display:flex;align-items:center;gap:10px;width:100%;">
                <input
                    type="checkbox"
                    checked
                >

                <div style="flex:1">

                    <div>
                        <strong>${folder.name}</strong>
                    </div>

                    <div style="font-size:12px;color:#888">

                        📷 ${folder.photoCount}

                        &nbsp;&nbsp;

                        🎥 ${folder.videoCount}

                        &nbsp;&nbsp;

                        💾 ${formatBytes(folder.totalSize)}

                        &nbsp;&nbsp;

                        ✅ ${folder.status}

                    </div>

                </div>

            </label>
        `;

        folderList.appendChild(row);

    });

}