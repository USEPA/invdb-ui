export class FileError {
    fileName: string;
    errors: string[];
    constructor(fileName: string, errors: string[] = []) {
        this.fileName = fileName;
        this.errors = errors;
    }
}
