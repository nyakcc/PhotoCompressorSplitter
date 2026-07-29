import fs from "fs";
import path from "path";

export const PHOTO_EXTENSIONS = new Set([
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

export const VIDEO_EXTENSIONS = new Set([
    ".mp4",
    ".mov",
    ".avi",
    ".mkv",
    ".mts",
    ".m2ts",
    ".3gp"
]);

export function getExtension(fileName) {

    return path.extname(fileName).toLowerCase();

}

export function isPhoto(filePath) {

    return PHOTO_EXTENSIONS.has(
        getExtension(filePath)
    );

}

export function isVideo(filePath) {

    return VIDEO_EXTENSIONS.has(
        getExtension(filePath)
    );

}

export function safeReadDir(folderPath) {

    try {

        return fs.readdirSync(folderPath, {
            withFileTypes: true
        });

    } catch (err) {

        console.error(
            "[ReadDir]",
            err.message
        );

        return [];

    }

}

export function safeStat(filePath) {

    try {

        return fs.statSync(filePath);

    } catch (err) {

        console.error(
            "[Stat]",
            err.message
        );

        return null;

    }

}

export function ensureDirectory(folderPath) {

    if (!fs.existsSync(folderPath)) {

        fs.mkdirSync(folderPath, {
            recursive: true
        });

    }

}

export function fileExists(filePath) {

    return fs.existsSync(filePath);

}

export function joinPath(...paths) {

    return path.join(...paths);

}

export function getFileName(filePath) {

    return path.basename(filePath);

}

export function getFolderName(folderPath) {

    return path.basename(folderPath);

}

export function getRelativePath(root, target) {

    return path.relative(root, target);

}

export function normalizePath(filePath) {

    return path.normalize(filePath);

}