import { ISourceFileErrorLog } from "./ISourceFileErrorLog";
import { ISourceFileErrorLogQc } from "./ISourceFileErrorLogQc";

export interface ISourceFileErrorLogWrapper {
    validationLogLoadDtos: ISourceFileErrorLog[],
    validationLogExtractDtos: ISourceFileErrorLogQc[]
}
