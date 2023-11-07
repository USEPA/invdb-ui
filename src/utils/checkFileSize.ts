import { ENVVARIABLE } from '@/config';

const maxTotalFileSize = Number(ENVVARIABLE.maxFileSizeMb) * 1024 * 1024;

export const checkFileSize = (files: File[]): string => {
    let totalSize = 0;

    files.forEach((file) => {
        totalSize += file.size;
    });
    if (totalSize > maxTotalFileSize) {
        return `File(s) size exceeds the maximum allowed size of ${ENVVARIABLE.maxFileSizeMb} MB`;
    } else {
        return '';
    }
};
