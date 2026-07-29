import fs from "fs";
import path from "path";

const PHOTO_EXTENSIONS = new Set([
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".bmp",
    ".gif",
    ".tif",
    ".tiff",
    ".heic"
]);

const VIDEO_EXTENSIONS = new Set([
    ".mp4",
    ".mov",
    ".avi",
    ".mkv",
    ".mts",
    ".m2ts",
    ".3gp"
]);

function scanRecursive(folder) {

    const photoFiles = [];
    const videoFiles = [];

    let totalSize = 0;

    const items = fs.readdirSync(folder, {
        withFileTypes: true
    });

    for (const item of items) {

        const fullPath = path.join(folder, item.name);

        if (item.isDirectory()) {

            const result = scanRecursive(fullPath);

            photoFiles.push(...result.photoFiles);
            videoFiles.push(...result.videoFiles);

            totalSize += result.totalSize;

            continue;

        }

        let stat;

        try {

            stat = fs.statSync(fullPath);

        } catch {

            continue;

        }

        totalSize += stat.size;

        const ext = path.extname(item.name).toLowerCase();

        if (PHOTO_EXTENSIONS.has(ext)) {

            photoFiles.push(fullPath);

        }
        else if (VIDEO_EXTENSIONS.has(ext)) {

            videoFiles.push(fullPath);

        }

    }

    return {

        photoFiles,

        videoFiles,

        photoCount: photoFiles.length,

        videoCount: videoFiles.length,

        totalFiles: photoFiles.length + videoFiles.length,

        totalSize

    };

}

export function scanSubFolders(folderPath) {

    const items = fs.readdirSync(folderPath, {
        withFileTypes: true
    });

    const folders = [];

    let id = 1;

    for (const item of items) {

        if (!item.isDirectory()) {
            continue;
        }

        const folder = path.join(folderPath, item.name);

        try {

            const result = scanRecursive(folder);

            folders.push({

                id: id++,

                name: item.name,

                path: folder,

                photoFiles: result.photoFiles,

                videoFiles: result.videoFiles,

                allFiles: [

                    ...result.photoFiles,

                    ...result.videoFiles

                ],

                photoCount: result.photoCount,

                videoCount: result.videoCount,

                totalFiles: result.totalFiles,

                totalSize: result.totalSize,

                progress: 0,

                status:
                    result.photoCount > 0
                        ? "Ready"
                        : "Empty"

            });

        } catch (err) {

            folders.push({

                id: id++,

                name: item.name,

                path: folder,

                photoFiles: [],

                videoFiles: [],

                allFiles: [],

                photoCount: 0,

                videoCount: 0,

                totalFiles: 0,

                totalSize: 0,

                progress: 0,

                status: "Error",

                error: err.message

            });

        }

    }

    return folders;

}