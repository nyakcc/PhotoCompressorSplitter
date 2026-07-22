console.log("APP JS AKTIF");


const button = document.getElementById("browseBtn");

const pathText = document.getElementById("folderPath");


console.log("API:", window.electronAPI);


button.addEventListener(
    "click",
    async () => {

        console.log("BUTTON CLICK");

        const folder =
            await window.electronAPI.selectFolder();


        console.log("HASIL:", folder);


        if (folder) {

            pathText.textContent = folder;

        }

    }
);