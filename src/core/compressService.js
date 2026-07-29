import fs from "fs";
import path from "path";
import sharp from "sharp";

import {
    ensureDirectory,
    isPhoto,
    isVideo
} from "../utils/fileHelper.js";

async function compressPhoto(
    source,
    destination,
    quality
) {

    await sharp(source)
        .jpeg({
            quality,
            mozjpeg: true
        })
        .withMetadata()
        .toFile(destination);

}

async function copyVideo(
    source,
    destination
) {

    await fs.promises.copyFile(
        source,
        destination
    );

}

export async function processFolder(
    folder,
    outputFolder,
    options = {}
) {

    const {

        quality = 90,

        copyVideos = true,

        onProgress = () => {}

    } = options;

    ensureDirectory(outputFolder);

    const videoFolder = path.join(
        outputFolder,
        "video"
    );

    if (
        copyVideos &&
        folder.videoFiles.length > 0
    ) {

        ensureDirectory(videoFolder);

    }

    const totalFiles =
        folder.photoFiles.length +
        folder.videoFiles.length;

    let current = 0;
    let success = 0;
    let failed = 0;

    // =============================
    // PHOTO
    // =============================

    for (const file of folder.photoFiles) {

        const destination = path.join(
            outputFolder,
            path.basename(file)
        );

        try {

            if (isPhoto(file)) {

                await compressPhoto(
                    file,
                    destination,
                    quality
                );

            }

            success++;

        }

        catch (err) {

            console.error(err);

            failed++;

        }

        current++;

        onProgress({

            current,

            total: totalFiles,

            success,

            failed

        });

    }

    // =============================
    // VIDEO
    // =============================

    if (copyVideos) {

        for (const file of folder.videoFiles) {

            const destination = path.join(
                videoFolder,
                path.basename(file)
            );

            try {

                if (isVideo(file)) {

                    await copyVideo(
                        file,
                        destination
                    );

                }

                success++;

            }

            catch (err) {

                console.error(err);

                failed++;

            }

            current++;

            onProgress({

                current,

                total: totalFiles,

                success,

                failed

            });

        }

    }

    return {

        success,

        failed,

        total: totalFiles

    };

}