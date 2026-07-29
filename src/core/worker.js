import { splitIntoGroups, createOutputFolders } from "./organizeService.js";
import { processFolder } from "./compressService.js";
import { state } from "./state.js";
import { config } from "./config.js";

export async function processJob(job) {

    const {

        folder,

        outputRoot,

        onProgress = () => {}

    } = job;

    state.updateFolder(
        folder.path,
        {
            status: "Processing",
            progress: 0
        }
    );

    try {

        const groups = splitIntoGroups(

            folder.photoFiles,

            config.maxFilesPerFolder

        );

        const outputFolders = createOutputFolders(

            outputRoot,

            folder.name,

            groups

        );

        const totalGroups = outputFolders.length;

        let currentGroup = 0;

        for (const output of outputFolders) {

            currentGroup++;

            await processFolder(

                output.files,

                output.path,

                {

                    quality: config.jpegQuality,

                    copyVideo: false,

                    onProgress(progress) {

                        const percent = Math.round(

                            (progress.current / progress.total) * 100

                        );

                        state.updateFolder(

                            folder.path,

                            {

                                progress: percent,

                                status: "Processing"

                            }

                        );

                        onProgress({

                            folderId: folder.id,

                            folderName: folder.name,

                            group: currentGroup,

                            totalGroups,

                            progress: percent,

                            current: progress.current,

                            total: progress.total,

                            success: progress.success,

                            failed: progress.failed

                        });

                    }

                }

            );

        }

        state.updateFolder(

            folder.path,

            {

                progress: 100,

                status: "Completed"

            }

        );

        state.nextFolder();

        onProgress({

            folderId: folder.id,

            folderName: folder.name,

            completed: true

        });

    }

    catch (err) {

        console.error(err);

        state.updateFolder(

            folder.path,

            {

                status: "Failed",

                error: err.message

            }

        );

        onProgress({

            folderId: folder.id,

            folderName: folder.name,

            failed: true,

            error: err.message

        });

    }

}