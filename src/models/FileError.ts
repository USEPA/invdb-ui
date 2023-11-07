export class Error {
    errorLoc: string;
    errorMsg: string;
    constructor(msg: string, loc: string = '') {
        this.errorLoc = loc;
        this.errorMsg = msg;
    }
}
export class FileError {
    fileName: string;
    errors: Error[];
    constructor(fileName: string, errors: Error[] = []) {
        this.fileName = fileName;
        this.errors = errors;
    }
}
