import fs from "fs/promises";
import path from "path";

import {
    PHOTO_EXTENSIONS,
    VIDEO_EXTENSIONS
} from "../constants.js";

export async function scanFolder(folderPath) {

    const entries = await fs.readdir(folderPath, {
        withFileTypes: true
    });

    const photos = [];
    const videos = [];
    const others = [];

    for (const entry of entries) {

        if (!entry.isFile()) continue;

        const ext = path.extname(entry.name).toLowerCase();

        const file = {
            name: entry.name,
            path: path.join(folderPath, entry.name)
        };

        if (PHOTO_EXTENSIONS.includes(ext)) {
            photos.push(file);
        }
        else if (VIDEO_EXTENSIONS.includes(ext)) {
            videos.push(file);
        }
        else {
            others.push(file);
        }

    }

    photos.sort((a, b) => a.name.localeCompare(b.name));
    videos.sort((a, b) => a.name.localeCompare(b.name));

    return {
        photos,
        videos,
        others
    };

}