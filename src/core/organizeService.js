import fs from "fs";
import path from "path";
import { ensureDirectory } from "../utils/fileHelper.js";

export function splitIntoGroups(files, maxPerFolder = 2000) {

    const groups = [];

    for (let i = 0; i < files.length; i += maxPerFolder) {

        groups.push(
            files.slice(i, i + maxPerFolder)
        );

    }

    return groups;

}

export function createOutputFolders(
    outputRoot,
    folderName,
    groups
) {

    const createdFolders = [];

    groups.forEach((group, index) => {

        const outputFolder =
            path.join(
                outputRoot,
                `${folderName}_${String(index + 1).padStart(3, "0")}`
            );

        ensureDirectory(outputFolder);

        createdFolders.push({

            path: outputFolder,

            files: group

        });

    });

    return createdFolders;

}