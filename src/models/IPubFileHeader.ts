export interface IPubFileHeader {
    rowPrefix: string;
    rowSuffixPrepare: string;
    rowSuffixRefine?: string;
    headers: { name: string; column: string }[];
}
